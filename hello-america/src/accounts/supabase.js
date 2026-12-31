const SUPABASE_URL='https://fyaabujafqenjewdvjhu.supabase.co';
const SUPABASE_ANON_KEY='sb_publishable_90NHqBfpxsGS-5NSSlljmQ_JeEPdJoY';
const STORE='hello-america-user';

function headers(extra={}){
 return {
  apikey:SUPABASE_ANON_KEY,
  Authorization:'Bearer '+SUPABASE_ANON_KEY,
  Accept:'application/json',
  'Content-Type':'application/json',
  ...extra
 };
}

function fail(error,status=401){
 throw Object.assign(new Error(error),{status,data:{error}});
}

function request(url,extra={}){
 return fetch(url,{...extra,headers:headers(extra.headers||{}),signal:extra.signal||AbortSignal.timeout(20000)});
}

async function lookupUser(name,pass){
 const query=new URLSearchParams({
  username:'eq.'+name,
  password:'eq.'+pass,
  select:'id,username,name,role,created_at',
  limit:'1'
 });
 const response=await request(SUPABASE_URL+'/rest/v1/journey_users?'+query);
 const rows=await response.json().catch(()=>[]);
 if(!response.ok)fail('unavailable',response.status);
 return Array.isArray(rows)?rows[0]:null;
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

export async function tableLogin(username,password){
 const typed=String(username||'').trim().toLowerCase();
 const user=normalizeUsername(username);
 const pass=String(password||'');
 if(!user||!pass)fail('invalid');
 const names=[...new Set([typed,user,user+'@helloamerica.com',user+'@helloamerica.local'].filter(Boolean))];
 try{
  for(const name of names){
   const found=await lookupUser(name,pass);
   if(found)return publicFromRow(found);
  }
 }catch(err){
  if(err.data?.error)throw err;
  fail('unavailable',0);
 }
 fail('invalid');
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
 return publicFromRow(found);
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
