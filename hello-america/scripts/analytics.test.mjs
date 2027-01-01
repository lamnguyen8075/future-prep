import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createServer} from './server.mjs';
import {createStore} from '../src/analytics/store.mjs';
import {mergeSessionRows,summarizeSessions,summarizeWorkspace,unionMs} from '../src/analytics/metrics.js';
import {validateEvent} from '../src/analytics/validate.js';
import {routeContext} from '../src/analytics/context.js';

test('interval union does not double-count overlapping tabs',()=>{
 assert.equal(unionMs([{start:0,end:10000},{start:5000,end:15000}]),15000);
 assert.equal(unionMs([{start:0,end:5000},{start:5000,end:8000}]),8000);
 assert.equal(unionMs([]),0);
});

test('consent off returns unavailable metrics rather than zero effort',()=>{
 const summary=summarizeWorkspace({consent:false,events:[]},{period:'7',now:Date.parse('2026-12-27T18:00:00Z')});
 assert.equal(summary.coverage.status,'consent_off');
 assert.equal(summary.family.active_minutes,null);
 assert.equal(summary.family.visible_minutes,null);
 assert.equal(summary.portfolio.fmwp_rate,null);
 assert.equal(summary.enough,false);
});

test('external viewer slices count as exploration time',()=>{
 const ws={consent:true,events:[
  {event_name:'route_viewed',occurred_at:'2026-12-28T18:00:00.000Z',view_id:'v1',context:{route_id:'section',topic_id:'jobs',resource_id:'section:TX:Houston:career'}},
  {event_name:'external_link_opened',occurred_at:'2026-12-28T18:00:10.000Z',view_id:'v1',properties:{href_host:'www.bls.gov',viewer:'in_app'}},
  {event_name:'time_slice',occurred_at:'2026-12-28T18:00:25.000Z',started_at:'2026-12-28T18:00:10.000Z',ended_at:'2026-12-28T18:00:25.000Z',view_id:'v2',properties:{kind:'external_viewer_visible',start_offset_ms:0,end_offset_ms:15000},context:{resource_id:'web:www.bls.gov',topic_id:'jobs',surface_type:'external_wrapper'}}
 ]};
 const summary=summarizeWorkspace(ws,{period:'all',now:Date.parse('2026-12-28T18:01:00.000Z')});
 assert.equal(summary.family.external_opens,1);
 assert.equal(summary.family.external_hosts,1);
 assert.ok(summary.family.external_minutes>0);
 assert.equal(summary.days.find(d=>d.date==='2026-12-28')?.external_minutes>0,true);
});

test('calendar day grain keeps Chicago date bounds',()=>{
 const ws={consent:true,events:[
  {event_name:'route_viewed',occurred_at:'2026-12-28T06:10:00.000Z'},
  {event_name:'route_viewed',occurred_at:'2026-12-29T06:10:00.000Z'}
 ]};
 const day=summarizeWorkspace(ws,{day:'2026-12-28',now:Date.parse('2026-12-29T18:00:00Z')});
 assert.equal(day.period,'2026-12-28');
 assert.equal(day.coverage.events,1);
 assert.equal(day.window.fromKey,'2026-12-28');
 assert.equal(day.funnel.visited,1);
});

test('each visit keeps login time, IP, location, and screen time',()=>{
 const events=[
  {event_name:'session_started',visit_id:'s1',occurred_at:'2026-12-28T18:00:00.000Z',properties:{login_at:'2026-12-28T17:58:00.000Z',ip:'203.0.113.10',city:'Charlotte',region:'North Carolina',country:'United States',location:'Charlotte, North Carolina, United States'}},
  {event_name:'workspace_entered',visit_id:'s1',occurred_at:'2026-12-28T18:00:01.000Z'},
  {event_name:'time_slice',visit_id:'s1',occurred_at:'2026-12-28T18:00:20.000Z',started_at:'2026-12-28T18:00:05.000Z',ended_at:'2026-12-28T18:00:20.000Z',properties:{kind:'active_estimate'}},
  {event_name:'time_slice',visit_id:'s1',occurred_at:'2026-12-28T18:00:30.000Z',started_at:'2026-12-28T18:00:20.000Z',ended_at:'2026-12-28T18:00:30.000Z',properties:{kind:'visible_quiet'}},
  {event_name:'route_viewed',visit_id:'s2',occurred_at:'2026-12-28T19:00:00.000Z',context:{route_id:'home'}}
 ];
 const rows=summarizeSessions(events);
 assert.equal(rows.length,2);
 assert.equal(rows[1].session_id,'s1');
 assert.equal(rows[1].login_at,'2026-12-28T17:58:00.000Z');
 assert.equal(rows[1].ip,'203.0.113.10');
 assert.equal(rows[1].location,'Charlotte, North Carolina, United States');
 assert.ok(rows[1].screen_minutes>0);
 assert.ok(rows[1].active_minutes>0);
 const summary=summarizeWorkspace({consent:true,events},{period:'all',now:Date.parse('2026-12-28T20:00:00.000Z')});
 assert.equal(summary.sessions[1].ip,'203.0.113.10');
 const merged=mergeSessionRows(rows,[{session_id:'s1',workspace_id:'journey:1',ip:'203.0.113.10',screen_time_ms:30000,active_time_ms:15000,started_at:'2026-12-28T18:00:00.000Z'}]);
 assert.equal(merged.find(row=>row.session_id==='s1').screen_minutes>=0.4,true);
});

test('session_started events keep place fields and reject query text',()=>{
 const ok=validateEvent({
  event_id:'sess-1',event_name:'session_started',client_occurred_at:'2026-12-28T18:00:00.000Z',visit_id:'s1',view_id:'v1',
  properties:{login_at:'2026-12-28T17:58:00.000Z',ip:'203.0.113.10',city:'Charlotte',region:'North Carolina',country:'United States',location:'Charlotte, North Carolina, United States'}
 });
 assert.equal(ok.ok,true);
 assert.equal(ok.event.properties.ip,'203.0.113.10');
 const bad=validateEvent({event_id:'sess-2',event_name:'session_started',properties:{query:'password'}});
 assert.equal(bad.ok,false);
});

test('mentor and monitor routes stay out of family study context',()=>{
 assert.equal(routeContext({route:'monitor'}).excluded,true);
 assert.equal(routeContext({route:'mentor'}).excluded,true);
 assert.equal(routeContext({route:'admin'}).excluded,true);
 assert.equal(routeContext({route:'login'}).excluded,true);
 assert.equal(routeContext({route:'account'}).excluded,true);
 assert.equal(routeContext({route:'city',selectedState:'TX',selectedCity:'Houston',cityChosen:true}).excluded,false);
 assert.equal(routeContext({route:'section',section:'living',selectedState:'NC',selectedCity:'Charlotte',cityChosen:true}).topic_id,'housing');
});

test('collector rejects duplicates, sensitive fields, and events without consent',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ha-analytics-'));
 try{
  const store=createStore(dir);
  const workspace_id='ws-1';
  assert.equal(store.registerClock({workspace_id,visit_id:'v1'}).error,'consent_off');
  store.setConsent({workspace_id,granted:true});
  const clock=store.registerClock({workspace_id,visit_id:'v1'});
  const slice={
   schema_version:1,event_id:'e1',event_name:'time_slice',client_occurred_at:'2026-12-27T18:00:15.000Z',
   visit_id:'v1',view_id:'view-1',clock_id:clock.clock_id,seq:1,tracking_config_version:1,
   context:{route_id:'resource',surface_type:'owned_content',topic_id:'jobs',resource_id:'article:jobs'},
   properties:{checkpoint_id:'c1',start_offset_ms:0,end_offset_ms:15000,kind:'active_estimate',last_intent_offset_ms:0}
  };
  const first=store.ingest({workspace_id,clock_id:clock.clock_id,token:clock.token,events:[slice]});
  assert.deepEqual(first.accepted,['e1']);
  const second=store.ingest({workspace_id,clock_id:clock.clock_id,token:clock.token,events:[slice]});
  assert.deepEqual(second.duplicate,['e1']);
  const sensitive=store.ingest({workspace_id,clock_id:clock.clock_id,token:clock.token,events:[{...slice,event_id:'e2',event_name:'search_performed',properties:{query:'houston jobs',result_bucket:'1-3'}}]});
  assert.equal(sensitive.rejected[0].reason,'sensitive');
  const summary=store.summary({workspace_id,period:'all'});
  assert.equal(summary.coverage.consent,'granted');
  assert.ok(summary.family.active_minutes>0);
  assert.ok(Array.isArray(summary.days));
  assert.ok(summary.days.some(day=>day.active_minutes>0));
  store.setConsent({workspace_id,granted:false});
  const off=store.ingest({workspace_id,clock_id:clock.clock_id,token:clock.token,events:[{...slice,event_id:'e3'}]});
  assert.equal(off.rejected[0].reason,'consent_off');
  assert.equal(store.summary({workspace_id,period:'7'}).family.active_minutes,null);
 }finally{await rm(dir,{recursive:true,force:true})}
});

test('analytics HTTP routes accept consented batches and keep POST / forbidden',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'ha-analytics-http-'));
 const server=createServer(undefined,{dataDir:dir,useMongo:false});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
  assert.equal((await fetch(origin+'/',{method:'POST'})).status,405);
  const denied=await fetch(origin+'/api/analytics/v1/clock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({workspace_id:'http-ws',visit_id:'v'})});
  assert.equal(denied.status,403);
  assert.equal((await fetch(origin+'/api/privacy/analytics-consent',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({workspace_id:'http-ws',granted:true})})).status,200);
  const clock=await (await fetch(origin+'/api/analytics/v1/clock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({workspace_id:'http-ws',visit_id:'v'})})).json();
  assert.ok(clock.clock_id&&clock.token);
  const ingest=await (await fetch(origin+'/api/analytics/v1/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
   workspace_id:'http-ws',clock_id:clock.clock_id,token:clock.token,events:[{
    event_id:'route-1',event_name:'route_viewed',client_occurred_at:new Date().toISOString(),visit_id:'v',view_id:'view',
    context:{route_id:'home',surface_type:'owned_navigation',topic_id:'discovery'},properties:{route_id:'home'}
   }]
  })})).json();
  assert.deepEqual(ingest.accepted,['route-1']);
  const summary=await (await fetch(origin+'/api/analytics/v1/summary?workspace_id=http-ws&period=7')).json();
  assert.equal(summary.coverage.consent,'granted');
  assert.equal(summary.family.active_minutes==null||summary.family.active_minutes>=0,true);
  assert.equal((await fetch(origin+'/api/analytics/v1/portfolio?period=7')).status,401);
  const admin=await fetch(origin+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'admin@helloamerica.com',password:'hello-america'})});
  assert.equal(admin.status,200);
  const cookie=(admin.headers.getSetCookie?.()||[admin.headers.get('set-cookie')]).filter(Boolean).map(v=>v.split(';')[0]).join('; ');
  const portfolio=await (await fetch(origin+'/api/analytics/v1/portfolio?period=7',{headers:{cookie}})).json();
  assert.equal(portfolio.enrolled>=1,true);
  assert.ok(Array.isArray(portfolio.accounts));
 }finally{
  await new Promise(r=>server.close(r));
  await rm(dir,{recursive:true,force:true});
 }
});
