import {readStoredUser,tableLogin,tableRegister,writeStoredUser} from './supabase.js';

let current=readStoredUser();

export function currentUser(){
 return current;
}

export function setCurrentUser(user){
 current=user||null;
 return current;
}

function keep(user){
 writeStoredUser(user);
 return setCurrentUser(user);
}

export async function loadSession(){
 return setCurrentUser(readStoredUser());
}

export async function login(email,password){
 return keep(await tableLogin(email,password));
}

export async function register(name,email,password){
 return keep(await tableRegister({name,email,password}));
}

export async function logout(){
 writeStoredUser(null);
 return setCurrentUser(null);
}

export async function fetchAccounts(){
 const response=await fetch('/api/accounts',{credentials:'same-origin'});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw Object.assign(new Error(data.error||'auth'),{status:response.status,data});
 return data;
}
