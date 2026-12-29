import {MongoClient} from 'mongodb';

let client;
let db;
let ready;

export function mongoConfigured(){
 const uri=String(process.env.MONGODB_URI||'').trim();
 if(!uri.startsWith('mongodb'))return false;
 if(uri.includes('<db_password>')||uri.includes('YOUR_PASSWORD'))return false;
 return true;
}

export function mongoDbName(){
 return String(process.env.MONGODB_DB||'hello_america').trim()||'hello_america';
}

export async function getDb(){
 const uri=String(process.env.MONGODB_URI||'').trim();
 if(!uri||!mongoConfigured())throw new Error('Set MONGODB_URI before using MongoDB.');
 if(!client)client=new MongoClient(uri);
 await client.connect();
 db=client.db(mongoDbName());
 if(!ready){
  ready=ensureHelloAmerica(db).catch(error=>{
   ready=undefined;
   throw error;
  });
 }
 await ready;
 return db;
}

export async function closeDb(){
 if(client)await client.close();
 client=undefined;
 db=undefined;
 ready=undefined;
}

async function ensureCollection(database,name,validator){
 const exists=await database.listCollections({name}).hasNext();
 if(!exists){
  await database.createCollection(name,{validator,validationLevel:'moderate'});
  return;
 }
 await database.command({collMod:name,validator,validationLevel:'moderate'});
}

export async function ensureHelloAmerica(database){
 await ensureCollection(database,'users',{
  $jsonSchema:{
   bsonType:'object',
   required:['id','email','name','role','workspace_id','password','created_at'],
   properties:{
    id:{bsonType:'string'},
    email:{bsonType:'string'},
    name:{bsonType:'string'},
    role:{enum:['family','mentor','admin']},
    workspace_id:{bsonType:'string'},
    password:{bsonType:'string'},
    created_at:{bsonType:'string'}
   }
  }
 });
 await ensureCollection(database,'sessions',{
  $jsonSchema:{
   bsonType:'object',
   required:['token','user_id','expires_at'],
   properties:{
    token:{bsonType:'string'},
    user_id:{bsonType:'string'},
    expires_at:{bsonType:'string'}
   }
  }
 });
 await ensureCollection(database,'profiles',{
  $jsonSchema:{
   bsonType:'object',
   required:['user_id','workspace_id','role','updated_at'],
   properties:{
    user_id:{bsonType:'string'},
    workspace_id:{bsonType:'string'},
    name:{bsonType:'string'},
    email:{bsonType:'string'},
    role:{enum:['family','mentor','admin']},
    consent:{bsonType:'bool'},
    metrics:{bsonType:['object','null']},
    quiz_count:{bsonType:['int','long','double']},
    updated_at:{bsonType:'string'}
   }
  }
 });
 await ensureCollection(database,'analytics_workspaces',{
  $jsonSchema:{
   bsonType:'object',
   required:['workspace_id'],
   properties:{
    workspace_id:{bsonType:'string'},
    consent:{bsonType:'bool'},
    events:{bsonType:'array'},
    clocks:{bsonType:'object'}
   }
  }
 });
 await ensureCollection(database,'analytics_events',{
  $jsonSchema:{
   bsonType:'object',
   required:['event_id','event_name','workspace_id'],
   properties:{
    event_id:{bsonType:'string'},
    event_name:{bsonType:'string'},
    workspace_id:{bsonType:'string'},
    occurred_at:{bsonType:'string'}
   }
  }
 });
 await ensureCollection(database,'quiz_questions',{
  $jsonSchema:{
   bsonType:'object',
   required:['id','user_id','workspace_id','prompt','options','created_at'],
   properties:{
    id:{bsonType:'string'},
    user_id:{bsonType:'string'},
    workspace_id:{bsonType:'string'},
    prompt:{bsonType:'string'},
    options:{bsonType:'array'},
    topic:{bsonType:'string'},
    source:{bsonType:'string'},
    created_at:{bsonType:'string'}
   }
  }
 });
 await ensureCollection(database,'quiz_answers',{
  $jsonSchema:{
   bsonType:'object',
   required:['id','question_id','user_id','workspace_id','choice_index','choice_label','created_at'],
   properties:{
    id:{bsonType:'string'},
    question_id:{bsonType:'string'},
    user_id:{bsonType:'string'},
    workspace_id:{bsonType:'string'},
    choice_index:{bsonType:['int','long','double']},
    choice_label:{bsonType:'string'},
    created_at:{bsonType:'string'}
   }
  }
 });
 await database.collection('users').createIndex({email:1},{unique:true});
 await database.collection('users').createIndex({id:1},{unique:true});
 await database.collection('users').createIndex({workspace_id:1});
 await database.collection('sessions').createIndex({token:1},{unique:true});
 await database.collection('sessions').createIndex({user_id:1});
 await database.collection('profiles').createIndex({user_id:1},{unique:true});
 await database.collection('profiles').createIndex({workspace_id:1});
 await database.collection('analytics_workspaces').createIndex({workspace_id:1},{unique:true});
 await database.collection('analytics_events').createIndex({event_id:1},{unique:true});
 await database.collection('analytics_events').createIndex({workspace_id:1,occurred_at:-1});
 await database.collection('quiz_questions').createIndex({id:1},{unique:true});
 await database.collection('quiz_questions').createIndex({user_id:1,created_at:-1});
 await database.collection('quiz_answers').createIndex({id:1},{unique:true});
 await database.collection('quiz_answers').createIndex({question_id:1},{unique:true});
 await database.collection('quiz_answers').createIndex({user_id:1,created_at:-1});
}
