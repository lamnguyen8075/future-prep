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

const SEED_USERS=[
 {id:'aaaaaaaa-0000-4000-8000-000000000001',username:'admin',password:'hello-america',name:'Admin',role:'admin'},
 {id:'aaaaaaaa-0000-4000-8000-000000000002',username:'family',password:'hello-america',name:'Gia đình mẫu',role:'family'},
 {id:'aaaaaaaa-0000-4000-8000-000000000003',username:'tien',password:'Bubu09!',name:'Tien',role:'family'},
 {id:'aaaaaaaa-0000-4000-8000-000000000004',username:'tuanle',password:'Lanle',name:'Tuan Le',role:'family'},
 {id:'aaaaaaaa-0000-4000-8000-000000000005',username:'lanle',password:'Tuanle',name:'Lan Le',role:'family'},
 {id:'aaaaaaaa-0000-4000-8000-000000000006',username:'tuan',password:'Tuanle',name:'Tuan',role:'family'}
];

function matchAccount(rows,user,pass){
 return (rows||[]).find(row=>normalizeUsername(row.username)===user&&String(row.password)===pass)||null;
}

async function loadAccounts(){
 const response=await request(SUPABASE_URL+'/rest/v1/journey_users?select=id,username,password,name,role,created_at');
 const rows=await response.json().catch(()=>[]);
 if(!response.ok)fail('unavailable',response.status);
 return Array.isArray(rows)?rows:[];
}

export function readStoredUser(){
 try{
  const raw=localStorage.getItem(STORE);
  const user=raw?JSON.parse(raw):null;
  return user&&user.id&&user.email?user:null;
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
 const seeded=SEED_USERS.find(row=>normalizeUsername(row.username)===user);
 if(seeded){
  if(String(seeded.password)!==pass)fail('invalid');
  const session=publicFromRow(seeded);
  ensureAnalytics(session).catch(()=>{});
  return session;
 }
 let rows;
 try{
  rows=await loadAccounts();
 }catch(err){
  if(err.data?.error)throw err;
  fail('unavailable',0);
 }
 const match=matchAccount(rows,user,pass);
 if(!match)fail('invalid');
 const session=publicFromRow(match);
 ensureAnalytics(session).catch(()=>{});
 return session;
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
 const rows=await rest('journey_users?role=eq.family&select=id,username,name,role,created_at&order=created_at.asc');
 return (Array.isArray(rows)?rows:[]).map(publicFromRow);
}
