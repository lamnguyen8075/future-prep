const SUPABASE_URL='https://fyaabujafqenjewdvjhu.supabase.co';
const SUPABASE_ANON_KEY='sb_publishable_90NHqBfpxsGS-5NSSlljmQ_JeEPdJoY';
const STORE='hello-america-user';

function getHeaders(){
 return {
  apikey:SUPABASE_ANON_KEY,
  Authorization:'Bearer '+SUPABASE_ANON_KEY,
  Accept:'application/json'
 };
}

function jsonHeaders(extra={}){
 return {...getHeaders(),'Content-Type':'application/json',...extra};
}

function fail(error,status=401){
 throw Object.assign(new Error(error),{status,data:{error}});
}

function request(url,extra={}){
 const timeout=typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined;
 const json=extra.method&&extra.method!=='GET';
 return fetch(url,{
  ...extra,
  headers:json?jsonHeaders(extra.headers||{}):{...getHeaders(),...(extra.headers||{})},
  signal:extra.signal||timeout
 });
}

export function normalizeUsername(raw){
 return String(raw||'').trim().toLowerCase().replace(/@helloamerica\.(com|local)$/,'').replace(/\s+/g,'');
}

function publicFromRow(row){
 if(!row||!row.id)return null;
 return {
  id:row.id,
  email:row.username,
  name:row.name,
  role:row.role,
  workspace_id:'journey:'+row.id,
  created_at:row.created_at||null
 };
}

const KNOWN_USERS=[
 {id:'52a3d2d7-7187-4eb9-affb-efa71d952592',username:'admin',password:'hello-america',name:'Admin',role:'admin'},
 {id:'a2e50173-dbaa-4c3a-8545-cc54b5eab609',username:'family',password:'hello-america',name:'Gia đình mẫu',role:'family'},
 {id:'93567512-877b-400d-a56a-26b4739785d2',username:'tien',password:'Bubu09!',name:'Tien',role:'family'},
 {id:'8d427413-f5b8-4411-982e-f24a009de75c',username:'tuanle',password:'tuanle',name:'Tuan Le',role:'family'},
 {id:'d15c8135-8c06-4aa7-9f7a-d149b705fed1',username:'lanle',password:'lanle',name:'Lan Le',role:'family'},
 {id:'dd64da53-9ce6-4163-b84f-543b77543780',username:'tuan',password:'Tuanle',name:'Tuan',role:'family'}
];

function matchAccount(rows,user,pass){
 return (rows||[]).find(row=>normalizeUsername(row.username)===user&&String(row.password)===pass)||null;
}

function knownByUsername(username){
 const user=normalizeUsername(username);
 return KNOWN_USERS.find(row=>normalizeUsername(row.username)===user)||null;
}

function remapKnownUser(user){
 if(!user)return null;
 const known=knownByUsername(user.email||user.username);
 if(!known)return user;
 return publicFromRow({...known,created_at:user.created_at||null});
}

function knownFamilyUsers(){
 return KNOWN_USERS.filter(row=>row.role==='family').map(publicFromRow);
}

async function loadAccounts(){
 const timeout=typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(4000):undefined;
 const response=await request(SUPABASE_URL+'/rest/v1/journey_users?select=id,username,password,name,role,created_at',{signal:timeout});
 const rows=await response.json().catch(()=>[]);
 if(!response.ok)fail('unavailable',response.status);
 return Array.isArray(rows)?rows:[];
}

export function readStoredUser(){
 try{
  const raw=localStorage.getItem(STORE);
  const user=raw?JSON.parse(raw):null;
  if(!user||!user.id||!user.email)return null;
  const next=remapKnownUser(user);
  if(next&&(next.id!==user.id||next.workspace_id!==user.workspace_id))writeStoredUser(next);
  return next;
 }catch{
  return null;
 }
}

export function writeStoredUser(user){
 if(user)localStorage.setItem(STORE,JSON.stringify(user));
 else localStorage.removeItem(STORE);
 return user||null;
}

async function ensureAnalytics(user){
 if(!user?.id||user.role!=='family'||!user.workspace_id)return user;
 const now=new Date().toISOString();
 const prefer={Prefer:'resolution=ignore-duplicates,return=minimal'};
 await request(SUPABASE_URL+'/rest/v1/journey_analytics_workspaces?on_conflict=workspace_id',{
  method:'POST',
  headers:prefer,
  body:JSON.stringify({
   workspace_id:user.workspace_id,
   user_id:user.id,
   consent:true,
   consent_version:1,
   consent_updated_at:now,
   clocks:{},
   events:[],
   rejected:0,
   duplicates:0,
   updated_at:now
  })
 });
 await request(SUPABASE_URL+'/rest/v1/journey_analytics_profiles?on_conflict=workspace_id',{
  method:'POST',
  headers:prefer,
  body:JSON.stringify({
   workspace_id:user.workspace_id,
   user_id:user.id,
   consent:true,
   quiz_count:0,
   updated_at:now
  })
 });
 return user;
}

export async function tableLogin(username,password){
 const user=normalizeUsername(username);
 const pass=String(password||'');
 if(!user||!pass)fail('invalid');
 try{
  const rows=await loadAccounts();
  const match=matchAccount(rows,user,pass);
  if(!match)fail('invalid');
  const session=publicFromRow(match);
  ensureAnalytics(session).catch(()=>{});
  return session;
 }catch(err){
  if(err.data?.error==='invalid')throw err;
  const known=matchAccount(KNOWN_USERS,user,pass);
  if(known){
   const session=publicFromRow(known);
   ensureAnalytics(session).catch(()=>{});
   return session;
  }
  if(knownByUsername(user))fail('invalid');
  if(err.data?.error)throw err;
  fail('unavailable',0);
 }
}

export async function tableRegister({name,email,password}){
 const cleanName=String(name||'').trim();
 const username=normalizeUsername(email||name);
 const pass=String(password||'');
 if(!cleanName)fail('name',400);
 if(!username)fail('name',400);
 if(!pass)fail('password',400);
 let rows;
 try{
  const response=await request(SUPABASE_URL+'/rest/v1/journey_users',{
   method:'POST',
   headers:{Prefer:'return=representation'},
   body:JSON.stringify({username,password:pass,name:cleanName,role:'family'})
  });
  rows=await response.json().catch(()=>[]);
  if(response.status===409)fail('exists',400);
  if(!response.ok)fail('unavailable',response.status);
 }catch(err){
  if(err.data?.error)throw err;
  fail('unavailable',0);
 }
 const found=Array.isArray(rows)?rows[0]:rows;
 if(!found)fail('unavailable',0);
 const session=publicFromRow(found);
 ensureAnalytics(session).catch(()=>{});
 return session;
}

export async function rest(path,{method='GET',body,prefer}={}){
 const response=await request(SUPABASE_URL+'/rest/v1/'+path,{
  method,
  headers:prefer?{Prefer:prefer}:{},
  body:body==null?undefined:JSON.stringify(body)
 });
 const data=await response.json().catch(()=>null);
 if(!response.ok){
  const err=new Error('supabase '+response.status);
  err.status=response.status;
  err.data=data;
  throw err;
 }
 return data;
}

export async function listFamilyUsers(){
 try{
  const rows=await rest('journey_users?role=eq.family&select=id,username,name,role,created_at&order=created_at.asc');
  if(Array.isArray(rows)&&rows.length)return rows.map(publicFromRow);
 }catch{}
 return knownFamilyUsers();
}
