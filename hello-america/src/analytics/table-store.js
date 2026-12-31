import {CONSENT_VERSION,METRIC_DEFINITION_VERSION,TRACKING_CONFIG_VERSION} from './config.js';
import {localDate,summarizeWorkspace} from './metrics.js';
import {blankWorkspace,ingestOn,registerClockOn,setConsentOn} from './log.js';
import {listFamilyUsers,rest} from '../accounts/supabase.js';
import {quizCountsByUser} from '../quiz/table-store.js';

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

export async function registerClock({workspace_id,visit_id}){
 const ws=await load(workspace_id);
 const clock=registerClockOn(ws,{visit_id});
 if(clock.error)return clock;
 await save(ws);
 return clock;
}

export async function setConsent({workspace_id,granted}){
 const ws=await load(workspace_id);
 const result=setConsentOn(ws,granted);
 if(result.cleared)await deleteEventLog(workspace_id);
 await save(ws);
 await snapshot(ws);
 return {consent:result.consent,consent_version:result.consent_version};
}

export async function ingest({workspace_id,clock_id,token,events}){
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
 return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
}

export async function summary({workspace_id,period}){
 const ws=workspace_id?await load(workspace_id):{consent:false,events:[]};
 const out=summarizeWorkspace(ws.workspace_id?ws:{consent:false,events:[]},{period:period||'7'});
 if(ws.workspace_id)await snapshot(ws);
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
 const accountRows=families.map(user=>{
  const ws=byId.get(user.workspace_id)||blankWorkspace(user.workspace_id);
  const summary=summarizeWorkspace(ws,{period:period||'7'});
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
