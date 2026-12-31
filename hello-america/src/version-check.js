(()=>{
 const KEY='mit-du-ky-app-version';
 const src=document.currentScript&&document.currentScript.src;
 const marker='/src/version-check.js';
 const root=src&&src.includes(marker)?src.slice(0,src.indexOf(marker)+1):(location.pathname.replace(/\/[^/]*$/,'/')||'/');
 let refreshing=false;

 function hardRefresh(version){
  if(refreshing)return;
  refreshing=true;
  const url=new URL(location.href);
  url.searchParams.set('v',version);
  url.searchParams.set('_',String(Date.now()));
  location.replace(url.toString());
 }

 async function check(){
  try{
   const response=await fetch(root+'version.json?_='+Date.now(),{cache:'no-store'});
   if(!response.ok)return;
   const data=await response.json();
   const next=String(data&&data.version||'');
   if(!next||next==='local')return;
   const prev=localStorage.getItem(KEY);
   localStorage.setItem(KEY,next);
   if(prev&&prev!==next)hardRefresh(next);
  }catch{}
 }

 check();
 setInterval(check,20000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 window.addEventListener('focus',check);
})();
