import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createServer} from './server.mjs';
import {createAccounts} from '../src/accounts/store.mjs';

function cookieHeader(res){
 const list=typeof res.headers.getSetCookie==='function'?res.headers.getSetCookie():[res.headers.get('set-cookie')].filter(Boolean);
 return list.map(v=>String(v).split(';')[0]).join('; ');
}

test('account store hashes passwords and keeps family workspaces',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ha-accounts-'));
 try{
  const accounts=createAccounts(dir);
  const created=accounts.register({name:'Nhà Nguyễn',email:'nguyen@example.com',password:'family-pass'});
  assert.equal(created.user.role,'family');
  assert.ok(created.user.workspace_id);
  assert.equal(accounts.login({email:'nguyen@example.com',password:'wrong-pass'}).error,'invalid');
  const session=accounts.login({email:'nguyen@example.com',password:'family-pass'});
  assert.equal(accounts.session(session.token).email,'nguyen@example.com');
  assert.ok(accounts.families().some(u=>u.email==='family@helloamerica.local'));
  assert.ok(accounts.list().some(u=>u.role==='admin'&&u.email==='admin@helloamerica.local'));
  assert.equal(accounts.list().some(u=>u.role==='mentor'),false);
 }finally{await rm(dir,{recursive:true,force:true})}
});

test('signed-in family metrics bind to the account workspace',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ha-accounts-http-'));
 const server=createServer(undefined,{dataDir:dir,useMongo:false});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
  const registered=await fetch(origin+'/api/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Nhà Trần',email:'tran@example.com',password:'family-pass'})});
  assert.equal(registered.status,200);
  const familyCookie=cookieHeader(registered);
  const family=await registered.json();
  assert.equal(family.user.email,'tran@example.com');
  assert.equal((await fetch(origin+'/api/privacy/analytics-consent',{method:'PUT',headers:{'Content-Type':'application/json',cookie:familyCookie},body:JSON.stringify({workspace_id:'other-ws',granted:true})})).status,200);
  const clock=await (await fetch(origin+'/api/analytics/v1/clock',{method:'POST',headers:{'Content-Type':'application/json',cookie:familyCookie},body:JSON.stringify({workspace_id:'other-ws',visit_id:'v'})})).json();
  const ingest=await (await fetch(origin+'/api/analytics/v1/events',{method:'POST',headers:{'Content-Type':'application/json',cookie:familyCookie},body:JSON.stringify({
   workspace_id:'other-ws',clock_id:clock.clock_id,token:clock.token,events:[{
    event_id:'route-family',event_name:'route_viewed',client_occurred_at:new Date().toISOString(),visit_id:'v',view_id:'view',
    context:{route_id:'home',surface_type:'owned_navigation',topic_id:'discovery'},properties:{route_id:'home'}
   }]
  })})).json();
  assert.deepEqual(ingest.accepted,['route-family']);
  assert.equal((await fetch(origin+'/api/accounts',{headers:{cookie:familyCookie}})).status,401);
  const admin=await fetch(origin+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'admin@helloamerica.local',password:'hello-america'})});
  assert.equal(admin.status,200);
  const adminUser=await admin.json();
  assert.equal(adminUser.user.role,'admin');
  const adminCookie=cookieHeader(admin);
  const portfolio=await (await fetch(origin+'/api/analytics/v1/portfolio?period=7',{headers:{cookie:adminCookie}})).json();
  const row=portfolio.accounts.find(a=>a.email==='tran@example.com');
  assert.ok(row);
  assert.equal(row.workspace_id,family.user.workspace_id);
  assert.equal(row.consent,true);
  assert.equal(row.summary.coverage.consent,'granted');
  const leaked=await (await fetch(origin+'/api/analytics/v1/summary?workspace_id=other-ws&period=7')).json();
  assert.equal(leaked.coverage.consent,'off');
  const status=await (await fetch(origin+'/api/ai/status')).json();
  assert.equal(typeof status.configured,'boolean');
  assert.deepEqual(Object.keys(status),['configured']);
  const key=String(process.env.MINIMAX_API_KEY||'');
  if(key)assert.equal(JSON.stringify(status).includes(key),false);
 }finally{
  await new Promise(r=>server.close(r));
  await rm(dir,{recursive:true,force:true});
 }
});
