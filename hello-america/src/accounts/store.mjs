import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {randomBytes,randomUUID,scryptSync,timingSafeEqual} from 'node:crypto';

const SESSION_MS=14*24*60*60*1000;

export function createAccounts(dir,{adminEmail,adminPassword}={}){
 mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'accounts.json');
 const load=()=>{
  if(!existsSync(file))return {users:{},sessions:{}};
  try{return JSON.parse(readFileSync(file,'utf8'))}catch{return {users:{},sessions:{}}}
 };
 const save=(data)=>writeFileSync(file,JSON.stringify(data));
 const publicUser=(user)=>user?{id:user.id,email:user.email,name:user.name,role:user.role,workspace_id:user.workspace_id,created_at:user.created_at}:null;
 const seed=()=>{
  const data=load();
  const email=String(adminEmail||'admin@helloamerica.com').trim().toLowerCase();
  const password=String(adminPassword||'hello-america');
  let changed=false;
  for(const user of Object.values(data.users)){
   if(user.role==='mentor'){
    user.role='admin';
    if(user.name==='Mentor')user.name='Admin';
    changed=true;
   }
  }
  for(const user of Object.values(data.users)){
   if(String(user.email||'').endsWith('@helloamerica.local')){
    user.email=user.email.replace(/@helloamerica\.local$/,'@helloamerica.com');
    changed=true;
   }
  }
  const existing=Object.values(data.users).find(u=>u.email===email);
  if(existing){
   if(existing.role!=='admin'||existing.name!=='Admin'){existing.role='admin';existing.name='Admin';changed=true}
  }else{
   const id=randomUUID();
   data.users[id]={id,email,name:'Admin',role:'admin',workspace_id:'admin:'+id,password:hashPassword(password),created_at:new Date().toISOString()};
   changed=true;
  }
  if(changed)save(data);
 };
  const seedFamily=()=>{
   const data=load();
   const email='family@helloamerica.com';
   if(!Object.values(data.users).some(u=>u.email===email)){
    const id=randomUUID();
    data.users[id]={id,email,name:'Gia đình mẫu',role:'family',workspace_id:randomUUID(),password:hashPassword('hello-america'),created_at:new Date().toISOString()};
    save(data);
   }
  };
  seed();
  seedFamily();
 return {
  file,
  register({name,email,password}){
   const data=load();
   const cleanEmail=normalizeEmail(email);
   const cleanName=String(name||'').trim();
   if(!cleanName||cleanName.length>80)return {error:'name'};
   if(!cleanEmail)return {error:'email'};
   if(String(password||'').length<8)return {error:'password'};
   if(Object.values(data.users).some(u=>u.email===cleanEmail))return {error:'exists'};
   const id=randomUUID();
   const user={id,email:cleanEmail,name:cleanName,role:'family',workspace_id:randomUUID(),password:hashPassword(password),created_at:new Date().toISOString()};
   data.users[id]=user;
   const session=issue(data,user.id);
   save(data);
   return {user:publicUser(user),token:session.token,expires_at:session.expires_at};
  },
  login({email,password}){
   const data=load();
   const user=Object.values(data.users).find(u=>u.email===normalizeEmail(email));
   if(!user||!verifyPassword(password,user.password))return {error:'invalid'};
   const session=issue(data,user.id);
   save(data);
   return {user:publicUser(user),token:session.token,expires_at:session.expires_at};
  },
  logout(token){
   const data=load();
   if(token&&data.sessions[token])delete data.sessions[token];
   save(data);
   return {ok:true};
  },
  session(token){
   if(!token)return null;
   const data=load();
   const session=data.sessions[token];
   if(!session||Date.parse(session.expires_at)<Date.now()){
    if(session){delete data.sessions[token];save(data)}
    return null;
   }
   return publicUser(data.users[session.user_id]||null);
  },
  list(){
   return Object.values(load().users).map(publicUser).sort((a,b)=>a.created_at.localeCompare(b.created_at));
  },
  families(){
   return this.list().filter(u=>u.role==='family');
  },
  byWorkspace(workspace_id){
   return this.list().find(u=>u.workspace_id===workspace_id)||null;
  }
 };
}

function issue(data,user_id){
 const token=randomBytes(24).toString('hex');
 const expires_at=new Date(Date.now()+SESSION_MS).toISOString();
 data.sessions[token]={token,user_id,expires_at};
 return data.sessions[token];
}

export function normalizeEmail(email){
 const value=String(email||'').trim().toLowerCase();
 return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?value:'';
}

export function hashPassword(password){
 const salt=randomBytes(16).toString('hex');
 return salt+':'+scryptSync(String(password),salt,64).toString('hex');
}

export function verifyPassword(password,stored){
 const [salt,hash]=String(stored||'').split(':');
 if(!salt||!hash)return false;
 const next=scryptSync(String(password||''),salt,64);
 const prev=Buffer.from(hash,'hex');
 return prev.length===next.length&&timingSafeEqual(prev,next);
}

export function publicUser(user){
 return user?{id:user.id,email:user.email,name:user.name,role:user.role,workspace_id:user.workspace_id,created_at:user.created_at}:null;
}

export const SESSION_MS_EXPORT=SESSION_MS;
