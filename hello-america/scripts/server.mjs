import http from 'node:http';
import { createReadStream, statSync, existsSync, watch, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore } from '../src/analytics/store.mjs';
import { createMongoStore } from '../src/analytics/mongo.mjs';
import { createAccounts } from '../src/accounts/store.mjs';
import { createMongoAccounts } from '../src/accounts/mongo.mjs';
import { closeDb, getDb, mongoConfigured } from '../src/db/mongo.mjs';
import { migrateJsonStores } from '../src/db/migrate.mjs';
import { createQuizStore, createMongoQuiz, newQuestion, newAnswer } from '../src/quiz/store.mjs';
import { generateQuestion } from '../src/quiz/minimax.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port=Number(process.env.PORT || '3000');
const host=process.env.HOST || '127.0.0.1';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8','.woff2':'font/woff2'};
const allow=(p)=>p.startsWith('/src/')||p.startsWith('/assets/')||p==='/index.html'||p==='/';
const COOKIE='ha_session';
const SESSION_MAX_AGE=14*24*60*60;
const liveClient=`(()=>{
 const bump=()=>{
  const stamp=Date.now();
  const refresh=link=>{
   const url=new URL(link.href,location.origin);
   url.searchParams.set('t',stamp);
   link.href=url.pathname+url.search;
  };
  document.querySelectorAll('link[rel="stylesheet"]').forEach(refresh);
  document.querySelectorAll('*').forEach(el=>el.shadowRoot?.querySelectorAll('link[rel="stylesheet"]').forEach(refresh));
 };
 let opened=false;
 const connect=()=>{
  const es=new EventSource('/__reload');
  es.onopen=()=>{if(opened)location.reload();opened=true};
  es.onmessage=event=>{
   let msg={type:'reload'};
   try{msg=JSON.parse(event.data)}catch{}
   if(msg.type==='css'){bump();return}
   location.reload();
  };
 };
 connect();
})();`;

function loadEnv(file){
 if(!existsSync(file))return;
 for(const line of readFileSync(file,'utf8').split(/\n/)){
  const trimmed=line.trim();
  if(!trimmed||trimmed.startsWith('#')||!trimmed.includes('='))continue;
  const i=trimmed.indexOf('=');
  const key=trimmed.slice(0,i).trim();
  let value=trimmed.slice(i+1).trim();
  if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1);
  if(key&&process.env[key]==null)process.env[key]=value;
 }
}

function send(res,status,headers,body,method){
 res.writeHead(status,headers);
 if(method==='HEAD'||body==null)return res.end();
 res.end(body);
}

function sendJson(res,status,payload,method='GET',extra={}){
 const body=JSON.stringify(payload);
 send(res,status,{'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(body),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra},body,method);
}

function readBody(req,limit=65536){
 return new Promise((resolve,reject)=>{
  const chunks=[];let size=0;
  req.on('data',chunk=>{
   size+=chunk.length;
   if(size>limit){reject(new Error('too large'));req.destroy();return}
   chunks.push(chunk);
  });
  req.on('end',()=>resolve(Buffer.concat(chunks).toString('utf8')));
  req.on('error',reject);
 });
}

function parseCookies(req){
 const out={};
 for(const part of String(req.headers.cookie||'').split(';')){
  const i=part.indexOf('=');
  if(i<0)continue;
  const key=part.slice(0,i).trim();
  if(!key)continue;
  try{out[key]=decodeURIComponent(part.slice(i+1).trim())}catch{out[key]=part.slice(i+1).trim()}
 }
 return out;
}

function sessionCookie(token,maxAge=SESSION_MAX_AGE){
 return COOKIE+'='+encodeURIComponent(token)+'; HttpOnly; Path=/; SameSite=Lax; Max-Age='+maxAge;
}

function startLiveReload(base,server){
 const clients=new Set();
 const recent=new Map();
 let timer=null;
 let pending=null;
 const broadcast=payload=>{
  const chunk='data: '+JSON.stringify(payload)+'\n\n';
  for(const client of clients)client.write(chunk);
 };
 const queue=(file)=>{
  const name=String(file||'').replaceAll('\\','/');
  if(!name||name.endsWith('.DS_Store')||name.includes('/.'))return;
  const now=Date.now();
  if(now-(recent.get(name)||0)<40)return;
  recent.set(name,now);
  const type=name.endsWith('.css')?'css':'reload';
  pending=pending&&pending.type!==type?{type:'reload',file:name}:{type,file:name};
  clearTimeout(timer);
  timer=setTimeout(()=>{broadcast(pending);pending=null},60);
 };
 const watchers=[];
 const watchPath=(target,options,onChange)=>{
  try{watchers.push(watch(target,options,onChange))}catch{}
 };
 for(const rel of ['src','public/assets']){
  const dir=path.join(base,rel);
  if(!existsSync(dir))continue;
  watchPath(dir,{recursive:true},(_event,filename)=>queue(filename?path.join(rel,filename.toString()):rel));
 }
 const html=path.join(base,'index.html');
 if(existsSync(html))watchPath(html,()=>queue('index.html'));
 const ping=setInterval(()=>{for(const client of clients)client.write(': ping\n\n')},15000);
 server.on('close',()=>{
  clearTimeout(timer);
  clearInterval(ping);
  for(const watcher of watchers)watcher.close();
  for(const client of clients)client.end();
  clients.clear();
 });
 server.closeLiveReload=()=>{
  for(const client of clients)client.end();
  clients.clear();
 };
 return {clients,broadcast};
}

export function createServer(base=root,{liveReload=false,dataDir=path.join(base,'.data'),useMongo}={}){
 loadEnv(path.join(base,'.env'));
 const defaultData=path.join(base,'.data');
 const mongoOn=useMongo??(dataDir===defaultData&&mongoConfigured());
 let store,accounts,quiz,dbStatus={configured:mongoConfigured(),connected:false,backend:'json'};
 const ready=(async()=>{
  if(mongoOn){
   try{
    const db=await getDb();
    await migrateJsonStores(db,dataDir);
    store=await createMongoStore(db);
    accounts=await createMongoAccounts(db,{adminEmail:process.env.ADMIN_EMAIL,adminPassword:process.env.ADMIN_PASSWORD});
    quiz=await createMongoQuiz(db);
    dbStatus={configured:true,connected:true,backend:'mongo'};
    return;
   }catch(error){
    console.error('MongoDB unavailable, using local JSON stores');
   }
  }
  store=createStore(dataDir);
  accounts=createAccounts(dataDir,{adminEmail:process.env.ADMIN_EMAIL,adminPassword:process.env.ADMIN_PASSWORD});
  quiz=createQuizStore(dataDir);
 })();
 const currentUser=async(req)=>accounts.session(parseCookies(req)[COOKIE]);
 const resolveWorkspace=async(req,fallback)=>{
  const user=await currentUser(req);
  if(user?.role==='family'&&user.workspace_id)return user.workspace_id;
  return fallback;
 };
 const isAdminRole=role=>role==='admin'||role==='mentor';
 const requireMentor=async(req,res,method='GET')=>{
  const user=await currentUser(req);
  if(!user||!isAdminRole(user.role)){sendJson(res,401,{error:'auth'},method);return null}
  return user;
 };
 const requireFamily=async(req,res,method='GET')=>{
  const user=await currentUser(req);
  if(!user||(user.role!=='family'&&!isAdminRole(user.role))){sendJson(res,401,{error:'auth'},method);return null}
  return user;
 };
 const portfolioPayload=async(period)=>{
  const basePortfolio=await store.portfolio({period});
  const families=await accounts.families();
  const byWorkspace=new Map(basePortfolio.workspaces.map(row=>[row.workspace_id,row]));
  const accountRows=[];
  for(const user of families){
   const row=byWorkspace.get(user.workspace_id);
   const summary=row?.summary||await store.summary({workspace_id:user.workspace_id,period});
   const profile=accounts.profile?await accounts.profile(user.id):null;
   accountRows.push({id:user.id,name:user.name,email:user.email,role:user.role,workspace_id:user.workspace_id,consent:!!row?.consent,summary,quiz_count:profile?.quiz_count||0});
  }
  const consented=accountRows.filter(row=>row.consent);
  const withOutcome=accountRows.filter(row=>row.summary?.coverage?.consent==='granted'&&(row.summary?.family?.progress_outcomes||0)>0);
  return {
   ...basePortfolio,
   enrolled:families.length,
   consented:consented.length,
   observed:accountRows.filter(row=>row.summary?.coverage?.status==='observed').length,
   fmwp:withOutcome.length,
   fmwp_rate:consented.length?Math.round(1000*withOutcome.length/consented.length)/10:null,
   accounts:accountRows
  };
 };
 const server=http.createServer(async (req,res)=>{
  try{
   await ready;
   const url=new URL(req.url,'http://localhost');
   let pathname=decodeURIComponent(url.pathname);
   if(pathname.startsWith('/api/')){
    if(req.method==='POST'&&pathname==='/api/auth/register'){
     const body=JSON.parse(await readBody(req)||'{}');
     const result=await accounts.register(body);
     if(result.error)return sendJson(res,400,{error:result.error});
     return sendJson(res,200,{user:result.user},'POST',{'Set-Cookie':sessionCookie(result.token)});
    }
    if(req.method==='POST'&&pathname==='/api/auth/login'){
     const body=JSON.parse(await readBody(req)||'{}');
     const result=await accounts.login(body);
     if(result.error)return sendJson(res,401,{error:result.error});
     return sendJson(res,200,{user:result.user},'POST',{'Set-Cookie':sessionCookie(result.token)});
    }
    if(req.method==='POST'&&pathname==='/api/auth/logout'){
     await accounts.logout(parseCookies(req)[COOKIE]);
     return sendJson(res,200,{ok:true},'POST',{'Set-Cookie':sessionCookie('',0)});
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/auth/me'){
     return sendJson(res,200,{user:await currentUser(req)},req.method);
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/accounts'){
     if(!await requireMentor(req,res,req.method))return;
     return sendJson(res,200,{accounts:await accounts.list()},req.method);
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/ai/status'){
     return sendJson(res,200,{configured:!!String(process.env.MINIMAX_API_KEY||'').trim()},req.method);
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/db/status'){
     return sendJson(res,200,{configured:dbStatus.configured,connected:dbStatus.connected,backend:dbStatus.backend},req.method);
    }
    if(req.method==='POST'&&pathname==='/api/quiz/next'){
     const user=await requireFamily(req,res,'POST');
     if(!user)return;
     const body=JSON.parse(await readBody(req)||'{}');
     const history=await quiz.history({user_id:user.id,limit:20});
     const pending=history.find(row=>!row.answer);
     if(pending)return sendJson(res,200,{question:{id:pending.id,prompt:pending.prompt,options:pending.options,topic:pending.topic,source:pending.source}});
     const previous=history.map(row=>({prompt:row.prompt,answer:row.answer?.choice_label||''}));
     const generated=await generateQuestion({apiKey:process.env.MINIMAX_API_KEY,context:{city:body.city,state:body.state,route:body.route,section:body.section,learned:body.learned,document:String(body.document||'').slice(0,6000),previous}});
     const question=newQuestion({user,generated,context:body});
     await quiz.saveQuestion(question);
     return sendJson(res,200,{question:{id:question.id,prompt:question.prompt,options:question.options,topic:question.topic,source:question.source}});
    }
    if(req.method==='POST'&&pathname==='/api/quiz/answer'){
     const user=await requireFamily(req,res,'POST');
     if(!user)return;
     const body=JSON.parse(await readBody(req)||'{}');
     const question=await quiz.getQuestion(body.question_id);
     if(!question||question.user_id!==user.id)return sendJson(res,404,{error:'question'});
     const answer=newAnswer({user,question,choice_index:body.choice_index});
     if(answer.error)return sendJson(res,400,answer);
     const saved=await quiz.saveAnswer(answer);
     if(saved.error)return sendJson(res,409,saved);
     return sendJson(res,200,{answer:{question_id:saved.question_id,choice_index:saved.choice_index,choice_label:saved.choice_label}});
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/quiz/history'){
     const user=await currentUser(req);
     if(!user)return sendJson(res,401,{error:'auth'},req.method);
     if(isAdminRole(user.role)){
      const user_id=url.searchParams.get('user_id')||'';
      return sendJson(res,200,{items:await quiz.history({user_id:user_id||undefined,limit:40})},req.method);
     }
     return sendJson(res,200,{items:await quiz.history({user_id:user.id,limit:40})},req.method);
    }
    if(req.method==='POST'&&pathname==='/api/analytics/v1/clock'){
     const body=JSON.parse(await readBody(req)||'{}');
     const workspace_id=await resolveWorkspace(req,body.workspace_id);
     if(!workspace_id)return sendJson(res,400,{error:'workspace_id'});
     const clock=await store.registerClock({...body,workspace_id});
     return sendJson(res,clock.error?403:200,clock);
    }
    if(req.method==='POST'&&pathname==='/api/analytics/v1/events'){
     const body=JSON.parse(await readBody(req)||'{}');
     const workspace_id=await resolveWorkspace(req,body.workspace_id);
     if(!workspace_id||!Array.isArray(body.events)||body.events.length>100)return sendJson(res,400,{error:'batch'});
     return sendJson(res,200,await store.ingest({...body,workspace_id}));
    }
    if(req.method==='PUT'&&pathname==='/api/privacy/analytics-consent'){
     const body=JSON.parse(await readBody(req)||'{}');
     const workspace_id=await resolveWorkspace(req,body.workspace_id);
     if(!workspace_id)return sendJson(res,400,{error:'workspace_id'});
     return sendJson(res,200,await store.setConsent({...body,workspace_id}));
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/analytics/v1/summary'){
     const workspace_id=await resolveWorkspace(req,url.searchParams.get('workspace_id'));
     return sendJson(res,200,await store.summary({workspace_id,period:url.searchParams.get('period')||'7'}),req.method);
    }
    if((req.method==='GET'||req.method==='HEAD')&&pathname==='/api/analytics/v1/portfolio'){
     if(!await requireMentor(req,res,req.method))return;
     return sendJson(res,200,await portfolioPayload(url.searchParams.get('period')||'7'),req.method);
    }
    return sendJson(res,404,{error:'not_found'});
   }
   if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
   if(liveReload&&pathname==='/__reload.js'){
    return send(res,200,{'Content-Type':'text/javascript; charset=utf-8','Content-Length':Buffer.byteLength(liveClient),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'},liveClient,req.method);
   }
   if(liveReload&&pathname==='/__reload'){
    res.writeHead(200,{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-store','Connection':'keep-alive','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD')return res.end();
    res.write('retry: 500\n\n');
    server.liveReload.clients.add(res);
    req.on('close',()=>server.liveReload.clients.delete(res));
    return;
   }
   if(pathname==='/')pathname='/index.html';
   if(pathname==='/version.json'){
    const body=JSON.stringify({version:process.env.APP_VERSION||'local'});
    return send(res,200,{'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(body),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'},body,req.method);
   }
   if(!allow(pathname)||pathname.includes('\0')||pathname.includes('..')){res.writeHead(404);return res.end('Not found');}
   const candidate=path.resolve(base,pathname.startsWith('/assets/')?'public'+pathname:'.'+pathname);
   if(!candidate.startsWith(base+path.sep)||!existsSync(candidate)||!statSync(candidate).isFile()){res.writeHead(404);return res.end('Not found');}
   const cache=liveReload?'no-store':'no-cache';
   if(liveReload&&pathname==='/index.html'){
    let html=readFileSync(candidate,'utf8');
    if(!html.includes('/__reload.js'))html=html.replace('</body>','<script src="/__reload.js"></script>\n</body>');
    return send(res,200,{'Content-Type':mime['.html'],'Content-Length':Buffer.byteLength(html),'X-Content-Type-Options':'nosniff','Cache-Control':cache},html,req.method);
   }
   res.writeHead(200,{'Content-Type':mime[path.extname(candidate)]||'application/octet-stream','Content-Length':statSync(candidate).size,'X-Content-Type-Options':'nosniff','Cache-Control':cache});
   if(req.method==='HEAD')return res.end();
   createReadStream(candidate).pipe(res);
  }catch{res.writeHead(404);res.end('Not found');}
 });
 if(liveReload)server.liveReload=startLiveReload(base,server);
 server.on('close',()=>{if(dbStatus.connected)closeDb().catch(()=>{})});
 return server;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 loadEnv(path.join(root,'.env'));
 createServer(root,{liveReload:true}).listen(port,host,()=>console.log('Mít du ký running at http://'+host+':'+port));
}
