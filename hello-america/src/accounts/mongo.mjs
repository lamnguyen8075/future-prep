import {randomBytes,randomUUID} from 'node:crypto';
import {hashPassword,normalizeEmail,publicUser,verifyPassword} from './store.mjs';

const SESSION_MS=14*24*60*60*1000;

export async function createMongoAccounts(db,{adminEmail,adminPassword}={}){
 const users=db.collection('users');
 const sessions=db.collection('sessions');
 const profiles=db.collection('profiles');
 const touchProfile=async(user,extra={})=>{
  if(!user)return;
  await profiles.updateOne(
   {user_id:user.id},
   {$set:{user_id:user.id,workspace_id:user.workspace_id,name:user.name,email:user.email,role:user.role,updated_at:new Date().toISOString(),...extra}},
   {upsert:true}
  );
 };
 const seedAdmin=async()=>{
  const email=String(adminEmail||'admin@helloamerica.com').trim().toLowerCase();
  const password=String(adminPassword||'hello-america');
  const locals=await users.find({email:{$regex:'@helloamerica\\.local$'}}).toArray();
  for(const local of locals){
   const next=local.email.replace(/@helloamerica\.local$/,'@helloamerica.com');
   await users.updateOne({id:local.id},{$set:{email:next}});
   await touchProfile({...local,email:next});
  }
  const mentors=await users.find({role:'mentor'}).toArray();
  for(const mentor of mentors){
   await users.updateOne({id:mentor.id},{$set:{role:'admin',name:mentor.name==='Mentor'?'Admin':mentor.name}});
   await touchProfile({...mentor,role:'admin',name:mentor.name==='Mentor'?'Admin':mentor.name},{consent:false,metrics:null,quiz_count:0});
  }
  if(await users.findOne({email})){
   await users.updateOne({email},{$set:{role:'admin',name:'Admin'}});
   const existing=await users.findOne({email});
   await touchProfile(existing,{consent:false,metrics:null,quiz_count:0});
   return;
  }
  const id=randomUUID();
  const user={id,email,name:'Admin',role:'admin',workspace_id:'admin:'+id,password:hashPassword(password),created_at:new Date().toISOString()};
  await users.insertOne(user);
  await touchProfile(user,{consent:false,metrics:null,quiz_count:0});
 };
 const seedFamily=async()=>{
  const email='family@helloamerica.com';
  if(await users.findOne({email}))return;
  const id=randomUUID();
  const user={id,email,name:'Gia đình mẫu',role:'family',workspace_id:randomUUID(),password:hashPassword('hello-america'),created_at:new Date().toISOString()};
  await users.insertOne(user);
  await touchProfile(user,{consent:false,metrics:null,quiz_count:0});
 };
 await seedAdmin();
 await seedFamily();
 const issue=async(user_id)=>{
  const token=randomBytes(24).toString('hex');
  const expires_at=new Date(Date.now()+SESSION_MS).toISOString();
  await sessions.insertOne({token,user_id,expires_at});
  return {token,expires_at};
 };
 return {
  async register({name,email,password}){
   const cleanEmail=normalizeEmail(email);
   const cleanName=String(name||'').trim();
   if(!cleanName||cleanName.length>80)return {error:'name'};
   if(!cleanEmail)return {error:'email'};
   if(String(password||'').length<8)return {error:'password'};
   if(await users.findOne({email:cleanEmail}))return {error:'exists'};
   const id=randomUUID();
   const user={id,email:cleanEmail,name:cleanName,role:'family',workspace_id:randomUUID(),password:hashPassword(password),created_at:new Date().toISOString()};
   await users.insertOne(user);
   await touchProfile(user,{consent:false,metrics:null,quiz_count:0});
   const session=await issue(user.id);
   return {user:publicUser(user),token:session.token,expires_at:session.expires_at};
  },
  async login({email,password}){
   const user=await users.findOne({email:normalizeEmail(email)});
   if(!user||!verifyPassword(password,user.password))return {error:'invalid'};
   const session=await issue(user.id);
   return {user:publicUser(user),token:session.token,expires_at:session.expires_at};
  },
  async logout(token){
   if(token)await sessions.deleteOne({token});
   return {ok:true};
  },
  async session(token){
   if(!token)return null;
   const session=await sessions.findOne({token});
   if(!session||Date.parse(session.expires_at)<Date.now()){
    if(session)await sessions.deleteOne({token});
    return null;
   }
   return publicUser(await users.findOne({id:session.user_id}));
  },
  async list(){
   const rows=await users.find({}).sort({created_at:1}).toArray();
   return rows.map(publicUser);
  },
  async families(){
   return (await this.list()).filter(u=>u.role==='family');
  },
  async byWorkspace(workspace_id){
   return publicUser(await users.findOne({workspace_id}));
  },
  async profile(user_id){
   return profiles.findOne({user_id},{projection:{_id:0}});
  },
  async saveProfile(user_id,patch){
   await profiles.updateOne({user_id},{$set:{...patch,updated_at:new Date().toISOString()}},{upsert:true});
   return profiles.findOne({user_id},{projection:{_id:0}});
  }
 };
}
