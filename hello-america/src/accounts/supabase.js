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
 const user=String(username||'').trim().toLowerCase();
 const pass=String(password||'');
 if(!user||!pass)fail('invalid');
 const query=new URLSearchParams({
  username:'eq.'+user,
  password:'eq.'+pass,
  select:'id,username,name,role,created_at'
 });
 let rows;
 try{
  const response=await fetch(SUPABASE_URL+'/rest/v1/journey_users?'+query,{headers:headers()});
  rows=await response.json().catch(()=>[]);
  if(!response.ok)fail('unavailable',response.status);
 }catch(err){
  if(err.data?.error)throw err;
  fail('unavailable',0);
 }
 const found=Array.isArray(rows)?rows[0]:null;
 if(!found)fail('invalid');
 return publicFromRow(found);
}

export async function tableRegister({name,email,password}){
 const username=String(email||'').trim().toLowerCase();
 const cleanName=String(name||'').trim();
 const pass=String(password||'');
 if(!cleanName)fail('name',400);
 if(!username.includes('@'))fail('email',400);
 if(!pass)fail('password',400);
 let rows;
 try{
  const response=await fetch(SUPABASE_URL+'/rest/v1/journey_users',{
   method:'POST',
   headers:headers({'Prefer':'return=representation'}),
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
 const response=await fetch(SUPABASE_URL+'/rest/v1/'+path,{
  method,
  headers:headers(prefer?{Prefer:prefer}:{}),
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
