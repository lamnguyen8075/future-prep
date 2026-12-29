let current=null;

export function currentUser(){
 return current;
}

export function setCurrentUser(user){
 current=user||null;
 return current;
}

async function api(path,options={}){
 const response=await fetch(path,{credentials:'same-origin',...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw Object.assign(new Error(data.error||'auth'),{status:response.status,data});
 return data;
}

export async function loadSession(){
 try{
  const data=await api('/api/auth/me');
  if(!data||typeof data!=='object'||Array.isArray(data))return setCurrentUser(null);
  return setCurrentUser(data.user||null);
 }catch{
  return setCurrentUser(null);
 }
}

export async function login(email,password){
 const data=await api('/api/auth/login',{method:'POST',body:JSON.stringify({email,password})});
 return setCurrentUser(data.user);
}

export async function register(name,email,password){
 const data=await api('/api/auth/register',{method:'POST',body:JSON.stringify({name,email,password})});
 return setCurrentUser(data.user);
}

export async function logout(){
 try{await api('/api/auth/logout',{method:'POST',body:'{}'})}catch{}
 return setCurrentUser(null);
}

export async function fetchAccounts(){
 return api('/api/accounts');
}
