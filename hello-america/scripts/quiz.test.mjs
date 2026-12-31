import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createServer} from './server.mjs';
import {fallbackQuestion,generateQuestion,parseQuestion,QUIZ_SYSTEM_PROMPT} from '../src/quiz/minimax.mjs';
import {quizShouldAsk} from '../src/quiz/pace.mjs';
import {mongoConfigured} from '../src/db/mongo.mjs';

function cookieHeader(res){
 const list=typeof res.headers.getSetCookie==='function'?res.headers.getSetCookie():[res.headers.get('set-cookie')].filter(Boolean);
 return list.map(v=>String(v).split(';')[0]).join('; ');
}

test('fallback quiz questions stay reflective and multiple choice',()=>{
 const question=fallbackQuestion([]);
 assert.ok(question.prompt.length>12);
 assert.equal(question.options.length,4);
 assert.equal(new Set(question.options).size,4);
 assert.equal(question.source,'fallback');
 assert.ok(question.prompt.split(/\s+/).length<=18);
 assert.ok(question.options.every(option=>option.split(/\s+/).length<=7));
 assert.match(QUIZ_SYSTEM_PROMPT,/Bạn là Mít/);
 assert.match(QUIZ_SYSTEM_PROMPT,/PREPARATION/);
 assert.match(QUIZ_SYSTEM_PROMPT,/"question"/);
});

test('MiniMax JSON uses the Mít question and option objects',()=>{
 const parsed=parseQuestion(JSON.stringify({
  type:'preparation',
  dimension:'next_step',
  question:'Bước tiếp theo bạn muốn tìm hiểu là gì?',
  options:[
   {id:'A',text:'Nhà ở lúc mới đến'},
   {id:'B',text:'Việc làm gần nhà'},
   {id:'C',text:'Lớp tiếng Anh'},
   {id:'D',text:'Chưa quyết định'}
  ]
 }));
 assert.equal(parsed.prompt,'Bước tiếp theo bạn muốn tìm hiểu là gì?');
 assert.deepEqual(parsed.options,['Nhà ở lúc mới đến','Việc làm gần nhà','Lớp tiếng Anh','Chưa quyết định']);
 assert.equal(parsed.type,'preparation');
 assert.equal(parsed.dimension,'next_step');
});

test('Mít asks after a content page, including topic changes',()=>{
 assert.equal(quizShouldAsk({learner:true,fromRoute:'section',dest:'section:TX:Houston:english',pagesSinceAsk:1}),true);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'city',dest:'section:TX:Houston:living',pagesSinceAsk:1}),true);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'section',dest:'city:TX:Houston',pagesSinceAsk:0}),false);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'section',dest:'city:TX:Houston',pagesSinceAsk:1}),true);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'section',dest:'quiz',pagesSinceAsk:4}),false);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'city',dest:'home',pagesSinceAsk:1,askedOnce:true,lastAskAt:Date.now()-1000}),false);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'city',dest:'home',pagesSinceAsk:1,askedOnce:true,lastAskAt:Date.now()-9000}),true);
 assert.equal(quizShouldAsk({learner:true,fromRoute:'section',dest:'section:TX:Houston:english',pagesSinceAsk:1,askedOnce:true,lastAskAt:Date.now()-9000}),true);
});

test('missing MiniMax key uses a fallback question',async()=>{
 const question=await generateQuestion({apiKey:'',context:{previous:[]}});
 assert.equal(question.source,'fallback');
 assert.equal(question.options.length,4);
});

test('mongo stays off until a real URI is set',()=>{
 const previous=process.env.MONGODB_URI;
 process.env.MONGODB_URI='';
 assert.equal(mongoConfigured(),false);
 process.env.MONGODB_URI='mongodb+srv://user:<db_password>@example.mongodb.net';
 assert.equal(mongoConfigured(),false);
 if(previous==null)delete process.env.MONGODB_URI;
 else process.env.MONGODB_URI=previous;
});

test('family quiz questions and answers persist for the signed-in account',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ha-quiz-'));
 const previousKey=process.env.MINIMAX_API_KEY;
 process.env.MINIMAX_API_KEY='';
 const server=createServer(undefined,{dataDir:dir,useMongo:false});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
  const login=await fetch(origin+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'family@helloamerica.com',password:'hello-america'})});
  assert.equal(login.status,200);
  const cookie=cookieHeader(login);
  const family=await login.json();
  const created=await fetch(origin+'/api/quiz/next',{method:'POST',headers:{'Content-Type':'application/json',cookie},body:JSON.stringify({city:'Houston',state:'TX',learned:['arrive:TX:Houston']})});
  assert.equal(created.status,200);
  const payload=await created.json();
  assert.ok(payload.question.id);
  assert.equal(payload.question.options.length,4);
  const reused=await fetch(origin+'/api/quiz/next',{method:'POST',headers:{'Content-Type':'application/json',cookie},body:JSON.stringify({city:'Houston',state:'TX'})});
  assert.equal(reused.status,200);
  assert.equal((await reused.json()).question.id,payload.question.id);
  const answered=await fetch(origin+'/api/quiz/answer',{method:'POST',headers:{'Content-Type':'application/json',cookie},body:JSON.stringify({question_id:payload.question.id,choice_index:1})});
  assert.equal(answered.status,200);
  const history=await (await fetch(origin+'/api/quiz/history',{headers:{cookie}})).json();
  assert.equal(history.items[0].id,payload.question.id);
  assert.equal(history.items[0].answer.choice_index,1);
  const admin=await fetch(origin+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'admin@helloamerica.com',password:'hello-america'})});
  const adminCookie=cookieHeader(admin);
  const memberHistory=await (await fetch(origin+'/api/quiz/history?user_id='+encodeURIComponent(family.user.id),{headers:{cookie:adminCookie}})).json();
  assert.ok(memberHistory.items.some(item=>item.id===payload.question.id&&item.answer));
  const familyPeek=await (await fetch(origin+'/api/quiz/history?user_id=someone-else',{headers:{cookie}})).json();
  assert.equal(familyPeek.items[0].id,payload.question.id);
  const db=await (await fetch(origin+'/api/db/status')).json();
  assert.equal(db.backend,'json');
 }finally{
  await new Promise(r=>server.close(r));
  await rm(dir,{recursive:true,force:true});
  if(previousKey==null)delete process.env.MINIMAX_API_KEY;
  else process.env.MINIMAX_API_KEY=previousKey;
 }
});
