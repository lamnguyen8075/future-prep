import {CONSENT_VERSION,METRIC_DEFINITION_VERSION,TRACKING_CONFIG_VERSION} from './config.js';
import {localDate,mergeSessionRows,summarizeWorkspace} from './metrics.js';
import {blankWorkspace,ingestOn,registerClockOn,setConsentOn} from './log.js';
import {listFamilyUsers,rest} from '../accounts/supabase.js';
import {quizCountsByUser} from '../quiz/table-store.js';
import {summarizeSessions} from './metrics.js';

function userIdFromWorkspace(workspace_id){
 const value=String(workspace_id||'');
 return value.startsWith('journey:')?value.slice(8):null;
}

function fromRow(row,workspace_id){
 if(!row)return blankWorkspace(workspace_id);
 return {
  workspace_id:row.workspace_id||workspace_id,
  consent:!!row.consent,
  consent_version:row.consent_version||CONSENT_VERSION,
  consent_updated_at:row.consent_updated_at||null,
  events:Array.isArray(row.events)?row.events:[],
  clocks:row.clocks&&typeof row.clocks==='object'?row.clocks:{},
  rejected:row.rejected||0,
  duplicates:row.duplicates||0,
  config_version:row.config_version||TRACKING_CONFIG_VERSION
 };
}

function toRow(ws){
 return {
  workspace_id:ws.workspace_id,
  user_id:userIdFromWorkspace(ws.workspace_id),
  consent:!!ws.consent,
  consent_version:ws.consent_version||CONSENT_VERSION,
  consent_updated_at:ws.consent_updated_at||null,
  clocks:ws.clocks||{},
  events:ws.events||[],
  rejected:ws.rejected||0,
  duplicates:ws.duplicates||0,
  config_version:ws.config_version||TRACKING_CONFIG_VERSION,
  updated_at:new Date().toISOString()
 };
}

async function load(workspace_id){
 if(!workspace_id)return blankWorkspace('');
 const query=new URLSearchParams({workspace_id:'eq.'+workspace_id,select:'*'});
 const rows=await rest('journey_analytics_workspaces?'+query);
 return fromRow(Array.isArray(rows)?rows[0]:null,workspace_id);
}

async function save(ws){
 await rest('journey_analytics_workspaces?on_conflict=workspace_id',{
  method:'POST',
  prefer:'resolution=merge-duplicates,return=minimal',
  body:toRow(ws)
 });
}

async function snapshot(ws){
 const summary=summarizeWorkspace(ws,{period:'7'});
 await rest('journey_analytics_profiles?on_conflict=workspace_id',{
  method:'POST',
  prefer:'resolution=merge-duplicates,return=minimal',
  body:{
   workspace_id:ws.workspace_id,
   user_id:userIdFromWorkspace(ws.workspace_id),
   consent:!!ws.consent,
   metrics:summary.family||null,
   coverage:summary.coverage||null,
   quiz_count:0,
   updated_at:new Date().toISOString()
  }
 });
 return summary;
}

async function writeEventLog(inserted){
 if(!inserted.length)return;
 await rest('journey_analytics_events?on_conflict=event_id',{
  method:'POST',
  prefer:'resolution=ignore-duplicates,return=minimal',
  body:inserted.map(event=>({
   event_id:event.event_id,
   event_name:event.event_name,
   workspace_id:event.workspace_id,
   occurred_at:event.occurred_at||event.client_occurred_at||null,
   received_at:event.received_at||null,
   visit_id:event.visit_id||'',
   view_id:event.view_id||'',
   clock_id:event.clock_id||'',
   seq:event.seq||0,
   payload:event
  }))
 });
}

async function deleteEventLog(workspace_id){
 const query=new URLSearchParams({workspace_id:'eq.'+workspace_id});
 await rest('journey_analytics_events?'+query,{method:'DELETE',prefer:'return=minimal'});
}

const ingestChains=new Map();

function queueWorkspace(workspace_id,work){
 const prev=ingestChains.get(workspace_id)||Promise.resolve();
 let release;
 const next=new Promise(resolve=>{release=resolve});
 ingestChains.set(workspace_id,prev.then(()=>next,()=>next));
 return prev.then(work,work).finally(()=>release());
}

export async function registerClock({workspace_id,visit_id}){
 return queueWorkspace(workspace_id,async()=>{
  const ws=await load(workspace_id);
  const clock=registerClockOn(ws,{visit_id});
  if(clock.error)return clock;
  await save(ws);
  return clock;
 });
}

export async function setConsent({workspace_id,granted}){
 return queueWorkspace(workspace_id,async()=>{
  const ws=await load(workspace_id);
  const result=setConsentOn(ws,granted);
  if(result.cleared)await deleteEventLog(workspace_id);
  await save(ws);
  await snapshot(ws);
  return {consent:result.consent,consent_version:result.consent_version};
 });
}

export async function ingest(args){
 return queueWorkspace(args.workspace_id,()=>ingestNow(args));
}

async function ingestNow({workspace_id,clock_id,token,events}){
 const ws=await load(workspace_id);
 const result=ingestOn(ws,{clock_id,token,events});
 if(!ws.consent){
  await save(ws);
  return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
 }
 if(result.rejected.some(row=>row.reason==='clock')&&!result.accepted.length){
  return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
 }
 if(result.inserted?.length)await writeEventLog(result.inserted);
 await save(ws);
 await snapshot(ws);
 await saveSessionsFromEvents(ws,result.inserted).catch(()=>{});
 return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
}

function eventFromRow(row){
 if(row?.payload&&typeof row.payload==='object')return row.payload;
 return {
  event_name:row?.event_name||'',
  visit_id:row?.visit_id||'',
  occurred_at:row?.occurred_at||null,
  received_at:row?.received_at||null,
  properties:{}
 };
}

async function loadSessionStarted(workspace_id){
 try{
  const query=new URLSearchParams({event_name:'eq.session_started',select:'workspace_id,visit_id,occurred_at,received_at,payload'});
  if(workspace_id)query.set('workspace_id','eq.'+workspace_id);
  const rows=await rest('journey_analytics_events?'+query);
  return Array.isArray(rows)?rows:[];
 }catch{
  return [];
 }
}

function withSessionMarkers(ws,rows){
 const events=Array.isArray(ws?.events)?ws.events:[];
 const have=new Set(events.filter(event=>event.event_name==='session_started').map(event=>event.visit_id).filter(Boolean));
 const extra=(rows||[]).filter(row=>!ws.workspace_id||row.workspace_id===ws.workspace_id).map(eventFromRow).filter(event=>event.visit_id&&!have.has(event.visit_id));
 if(!extra.length)return ws;
 return {...ws,events:events.concat(extra)};
}

function userIdFromSession(workspace_id){
 return userIdFromWorkspace(workspace_id);
}

let sessionsTableMissing=false;

export async function saveSession(row){
 if(sessionsTableMissing||!row?.session_id||!row.workspace_id)return;
 try{
  await rest('journey_analytics_sessions?on_conflict=session_id',{
   method:'POST',
   prefer:'resolution=merge-duplicates,return=minimal',
   body:{
    session_id:row.session_id,
    workspace_id:row.workspace_id,
    user_id:row.user_id||userIdFromSession(row.workspace_id),
    login_at:row.login_at||null,
    started_at:row.started_at||null,
    last_seen_at:row.last_seen_at||row.ended_at||null,
    ip:row.ip||'',
    city:row.city||'',
    region:row.region||'',
    country:row.country||'',
    location:row.location||'',
    screen_time_ms:Math.max(0,Math.round(Number(row.screen_time_ms)||0)),
    active_time_ms:Math.max(0,Math.round(Number(row.active_time_ms)||0)),
    updated_at:new Date().toISOString()
   }
  });
 }catch(err){
  if(err.status===404||err.status===400){sessionsTableMissing=true;return}
  throw err;
 }
}

async function saveSessionsFromEvents(ws,inserted){
 const ids=new Set((inserted||[]).map(event=>event.visit_id).filter(Boolean));
 if(!ids.size)return;
 const sessions=summarizeSessions(ws.events||[]).filter(session=>ids.has(session.session_id));
 for(const session of sessions){
  await saveSession({
   ...session,
   workspace_id:ws.workspace_id,
   last_seen_at:session.ended_at,
   screen_time_ms:Math.round((Number(session.screen_minutes)||0)*60000),
   active_time_ms:Math.round((Number(session.active_minutes)||0)*60000)
  });
 }
}

export async function listSessions(workspace_id){
 if(!workspace_id||sessionsTableMissing)return [];
 try{
  const query=new URLSearchParams({workspace_id:'eq.'+workspace_id,select:'*',order:'started_at.desc'});
  const rows=await rest('journey_analytics_sessions?'+query);
  return Array.isArray(rows)?rows:[];
 }catch(err){
  if(err.status===404||err.status===400){sessionsTableMissing=true;return []}
  throw err;
 }
}

export async function summary({workspace_id,period}){
 const loaded=workspace_id?await load(workspace_id):{consent:false,events:[]};
 const ws=loaded.workspace_id?withSessionMarkers(loaded,await loadSessionStarted(loaded.workspace_id)):loaded;
 const out=summarizeWorkspace(ws.workspace_id?ws:{consent:false,events:[]},{period:period||'7'});
 if(ws.workspace_id){
  await snapshot(ws);
  out.sessions=mergeSessionRows(out.sessions,await listSessions(ws.workspace_id),out.window);
 }
 return out;
}

export async function loadConsent(workspace_id){
 if(!workspace_id)return null;
 const ws=await load(workspace_id);
 if(!ws.consent&&!ws.consent_updated_at&&!(ws.events||[]).length&&!Object.keys(ws.clocks||{}).length)return null;
 return !!ws.consent;
}

export async function portfolio({period}={}){
 const families=await listFamilyUsers();
 let rows=[];
 let quizCounts=new Map();
 let analyticsUnavailable=false;
 try{
  rows=await rest('journey_analytics_workspaces?select=*',{timeoutMs:2500});
 }catch{
  analyticsUnavailable=true;
  rows=[];
 }
 try{
  quizCounts=await quizCountsByUser();
 }catch{
  quizCounts=new Map();
 }
 const byId=new Map((Array.isArray(rows)?rows:[]).map(row=>[row.workspace_id,fromRow(row,row.workspace_id)]));
 let sessionRows=[];
 if(!sessionsTableMissing){
  try{sessionRows=await rest('journey_analytics_sessions?select=*');}catch(err){
   if(err.status===404||err.status===400)sessionsTableMissing=true;
   sessionRows=[];
  }
 }
 if(!Array.isArray(sessionRows))sessionRows=[];
 const startedRows=await loadSessionStarted();
 const accountRows=families.map(user=>{
  const ws=withSessionMarkers(byId.get(user.workspace_id)||blankWorkspace(user.workspace_id),startedRows);
  const summary=summarizeWorkspace(ws,{period:period||'7'});
  if(ws.consent)summary.sessions=mergeSessionRows(summary.sessions,sessionRows.filter(row=>row.workspace_id===user.workspace_id),summary.window);
  return {id:user.id,name:user.name,email:user.email,role:user.role,workspace_id:user.workspace_id,consent:!!ws.consent,summary,quiz_count:quizCounts.get(user.id)||0};
 });
 const consented=accountRows.filter(row=>row.consent);
 const withOutcome=accountRows.filter(row=>row.summary?.coverage?.consent==='granted'&&(row.summary?.family?.progress_outcomes||0)>0);
 return {
  metric_definition_version:METRIC_DEFINITION_VERSION,
  calculated_at:new Date().toISOString(),
  enrolled:families.length,
  consented:consented.length,
  observed:accountRows.filter(row=>row.summary?.coverage?.status==='observed').length,
  fmwp:withOutcome.length,
  fmwp_rate:consented.length?Math.round(1000*withOutcome.length/consented.length)/10:null,
  analytics_unavailable:analyticsUnavailable,
  accounts:accountRows
 };
}

function dailyRow(ws,date,summary){
 const family=summary.family||{};
 const coverage=summary.coverage||{};
 return {
  workspace_id:ws.workspace_id,
  user_id:userIdFromWorkspace(ws.workspace_id),
  date,
  consent:!!ws.consent,
  coverage,
  family,
  funnel:summary.funnel||null,
  visible_minutes:family.visible_minutes,
  active_minutes:family.active_minutes,
  active_proportion:family.active_proportion,
  active_days:family.active_days,
  engaged_sessions:family.engaged_sessions,
  meaningful_resources:family.meaningful_resources,
  topics_explored:family.topics_explored,
  cities_explored:family.cities_explored,
  cities_compared:family.cities_compared,
  saved_resources:family.saved_resources,
  progress_outcomes:family.progress_outcomes,
  search_count:family.search_count,
  search_empty_rate:family.search_empty_rate,
  events:coverage.events||0,
  gaps:coverage.gaps||0,
  rejected:coverage.rejected||0,
  duplicates:coverage.duplicates||0,
  calculated_at:summary.calculated_at||new Date().toISOString()
 };
}

export async function daily({workspace_id}){
 if(!workspace_id)return [];
 try{
  const query=new URLSearchParams({workspace_id:'eq.'+workspace_id,select:'*',order:'date.asc'});
  const rows=await rest('journey_analytics_daily?'+query);
  return Array.isArray(rows)?rows:[];
 }catch(err){
  if(err.status===404||err.status===400)return [];
  throw err;
 }
}

export async function refreshSnapshots(){
 const families=await listFamilyUsers();
 const today=localDate(new Date().toISOString());
 const accounts=[];
 for(const user of families){
  const ws=await load(user.workspace_id);
  await snapshot(ws);
  const dates=new Set((ws.events||[]).map(event=>localDate(event.occurred_at||event.received_at||'')).filter(Boolean));
  dates.add(today);
  const rows=[...dates].sort().map(date=>dailyRow(ws,date,summarizeWorkspace(ws,{day:date})));
  if(rows.length){
   await rest('journey_analytics_daily?on_conflict=workspace_id,date',{
    method:'POST',
    prefer:'resolution=merge-duplicates,return=minimal',
    body:rows
   });
  }
  accounts.push({
   id:user.id,
   name:user.name,
   workspace_id:ws.workspace_id,
   consent:!!ws.consent,
   days:rows.length,
   events:(ws.events||[]).length
  });
 }
 return {calculated_at:new Date().toISOString(),timezone:'America/Chicago',accounts};
}
