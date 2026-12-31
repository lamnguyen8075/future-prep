import {rest} from '../accounts/supabase.js';
import {fallbackQuestion} from './minimax.mjs';

function makeQuestion(user,generated,context={}){
 return {
  id:crypto.randomUUID(),
  user_id:user?.id||null,
  workspace_id:user?.workspace_id||'',
  prompt:generated.prompt,
  options:generated.options,
  topic:generated.topic||'chung',
  type:generated.type||'reflection',
  dimension:generated.dimension||'concern',
  source:generated.source||'fallback',
  context:{city:context.city||'',state:context.state||'',learned:(context.learned||[]).slice(0,12)},
  created_at:new Date().toISOString()
 };
}

function makeAnswer(user,question,choice_index){
 const index=Number(choice_index);
 if(!Number.isInteger(index)||index<0||index>=(question.options||[]).length)return {error:'choice'};
 return {
  id:crypto.randomUUID(),
  question_id:question.id,
  user_id:user?.id||null,
  workspace_id:user?.workspace_id||'',
  choice_index:index,
  choice_label:question.options[index],
  created_at:new Date().toISOString()
 };
}

export async function nextLocalQuestion({user,context={},history=[]}={}){
 const generated=fallbackQuestion(history);
 const question=makeQuestion(user,generated,context);
 try{
  await rest('journey_quiz_questions',{method:'POST',prefer:'return=minimal',body:question});
 }catch{}
 return question;
}

export async function saveLocalAnswer({user,question,choice_index}){
 const answer=makeAnswer(user,question,choice_index);
 if(answer.error)return answer;
 try{
  await rest('journey_quiz_answers?on_conflict=question_id',{
   method:'POST',
   prefer:'resolution=ignore-duplicates,return=minimal',
   body:answer
  });
 }catch{}
 return answer;
}

export async function localHistory({user_id,limit=40}={}){
 if(!user_id)return [];
 try{
  const query=new URLSearchParams({user_id:'eq.'+user_id,select:'*',order:'created_at.desc',limit:String(limit)});
  const questions=await rest('journey_quiz_questions?'+query);
  const rows=Array.isArray(questions)?questions:[];
  const ids=rows.map(row=>row.id).filter(Boolean);
  let answers=[];
  if(ids.length){
   const found=await rest('journey_quiz_answers?question_id=in.('+ids.join(',')+')');
   answers=Array.isArray(found)?found:[];
  }
  const byId=new Map(answers.map(row=>[row.question_id,row]));
  return rows.map(question=>({...question,answer:byId.get(question.id)||null}));
 }catch{
  return [];
 }
}

export async function quizCountsByUser(){
 try{
  const rows=await rest('journey_quiz_answers?select=user_id',{timeoutMs:2500});
  const map=new Map();
  for(const row of Array.isArray(rows)?rows:[]){
   if(!row?.user_id)continue;
   map.set(row.user_id,(map.get(row.user_id)||0)+1);
  }
  return map;
 }catch{
  return new Map();
 }
}
