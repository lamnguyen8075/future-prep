import {existsSync,readFileSync} from 'node:fs';
import path from 'node:path';

export async function migrateJsonStores(db,dataDir){
 await migrateAccounts(db,dataDir);
 await migrateAnalytics(db,dataDir);
 await migrateQuiz(db,dataDir);
}

async function migrateAccounts(db,dataDir){
 const file=path.join(dataDir,'accounts.json');
 if(!existsSync(file))return;
 let data;
 try{data=JSON.parse(readFileSync(file,'utf8'))}catch{return}
 const users=db.collection('users');
 const sessions=db.collection('sessions');
 const profiles=db.collection('profiles');
 if(await users.countDocuments())return;
 for(const user of Object.values(data.users||{})){
  await users.updateOne({id:user.id},{$set:user},{upsert:true});
  await profiles.updateOne(
   {user_id:user.id},
   {$set:{user_id:user.id,workspace_id:user.workspace_id,name:user.name,email:user.email,role:user.role,consent:false,metrics:null,quiz_count:0,updated_at:new Date().toISOString()}},
   {upsert:true}
  );
 }
 for(const session of Object.values(data.sessions||{})){
  await sessions.updateOne({token:session.token},{$set:session},{upsert:true});
 }
}

async function migrateAnalytics(db,dataDir){
 const file=path.join(dataDir,'analytics.json');
 if(!existsSync(file))return;
 let data;
 try{data=JSON.parse(readFileSync(file,'utf8'))}catch{return}
 const workspaces=db.collection('analytics_workspaces');
 const events=db.collection('analytics_events');
 if(await workspaces.countDocuments())return;
 for(const ws of Object.values(data.workspaces||{})){
  await workspaces.updateOne({workspace_id:ws.workspace_id},{$set:ws},{upsert:true});
  for(const event of ws.events||[]){
   try{await events.updateOne({event_id:event.event_id},{$set:{...event,workspace_id:ws.workspace_id}},{upsert:true})}catch{}
  }
 }
}

async function migrateQuiz(db,dataDir){
 const file=path.join(dataDir,'quiz.json');
 if(!existsSync(file))return;
 let data;
 try{data=JSON.parse(readFileSync(file,'utf8'))}catch{return}
 const questions=db.collection('quiz_questions');
 if(await questions.countDocuments())return;
 for(const question of data.questions||[])await questions.updateOne({id:question.id},{$set:question},{upsert:true});
 for(const answer of data.answers||[])await db.collection('quiz_answers').updateOne({id:answer.id},{$set:answer},{upsert:true});
}
