import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';

export function createQuizStore(dir){
 mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'quiz.json');
 const load=()=>{
  if(!existsSync(file))return {questions:[],answers:[]};
  try{return JSON.parse(readFileSync(file,'utf8'))}catch{return {questions:[],answers:[]}}
 };
 const save=data=>writeFileSync(file,JSON.stringify(data));
 return {
  async saveQuestion(question){
   const data=load();
   data.questions.push(question);
   save(data);
   return question;
  },
  async getQuestion(id){
   return load().questions.find(row=>row.id===id)||null;
  },
  async saveAnswer(answer){
   const data=load();
   if(data.answers.some(row=>row.question_id===answer.question_id))return {error:'answered'};
   data.answers.push(answer);
   save(data);
   return answer;
  },
  async history({user_id,limit=20}={}){
   const data=load();
   const questions=data.questions.filter(row=>!user_id||row.user_id===user_id).slice(-limit).reverse();
   return questions.map(question=>({
    ...question,
    answer:data.answers.find(row=>row.question_id===question.id)||null
   }));
  },
  async familyHistory(){
   return this.history({limit:80});
  }
 };
}

export async function createMongoQuiz(db){
 const questions=db.collection('quiz_questions');
 const answers=db.collection('quiz_answers');
 const profiles=db.collection('profiles');
 return {
  async saveQuestion(question){
   await questions.insertOne(question);
   return question;
  },
  async getQuestion(id){
   return questions.findOne({id},{projection:{_id:0}});
  },
  async saveAnswer(answer){
   if(await answers.findOne({question_id:answer.question_id}))return {error:'answered'};
   await answers.insertOne(answer);
   const count=await answers.countDocuments({user_id:answer.user_id});
   await profiles.updateOne({user_id:answer.user_id},{$set:{quiz_count:count,updated_at:new Date().toISOString()}});
   return answer;
  },
  async history({user_id,limit=20}={}){
   const rows=await questions.find(user_id?{user_id}:{}).sort({created_at:-1}).limit(limit).toArray();
   const ids=rows.map(row=>row.id);
   const found=await answers.find({question_id:{$in:ids}}).toArray();
   const byId=new Map(found.map(row=>[row.question_id,row]));
   return rows.map(({_id,...question})=>({...question,answer:byId.get(question.id)?strip(byId.get(question.id)):null}));
  },
  async familyHistory(){
   return this.history({limit:80});
  }
 };
}

function strip(row){
 if(!row)return null;
 const {_id,...rest}=row;
 return rest;
}

export function newQuestion({user,generated,context}){
 return {
  id:randomUUID(),
  user_id:user.id,
  workspace_id:user.workspace_id,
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

export function newAnswer({user,question,choice_index}){
 const index=Number(choice_index);
 if(!Number.isInteger(index)||index<0||index>=question.options.length)return {error:'choice'};
 return {
  id:randomUUID(),
  question_id:question.id,
  user_id:user.id,
  workspace_id:user.workspace_id,
  choice_index:index,
  choice_label:question.options[index],
  created_at:new Date().toISOString()
 };
}
