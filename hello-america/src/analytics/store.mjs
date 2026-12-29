import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {CONSENT_VERSION,EVENT_NAMES,METRIC_DEFINITION_VERSION,SLICE_KINDS,TRACKING,TRACKING_CONFIG_VERSION} from './config.js';
import {summarizeWorkspace} from './metrics.js';

const MAX_EVENTS=8000;

export function createStore(dir){
 mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'analytics.json');
 const load=()=>{
  if(!existsSync(file))return {workspaces:{}};
  try{return JSON.parse(readFileSync(file,'utf8'))}catch{return {workspaces:{}}}
 };
 const save=(data)=>writeFileSync(file,JSON.stringify(data));
 const workspace=(data,id)=>{
  if(!data.workspaces[id])data.workspaces[id]={workspace_id:id,consent:false,consent_version:CONSENT_VERSION,events:[],clocks:{},rejected:0,duplicates:0,config_version:TRACKING_CONFIG_VERSION};
  return data.workspaces[id];
 };
 return {
  file,
  registerClock({workspace_id,visit_id}){
   const data=load();
   const ws=workspace(data,workspace_id);
   if(!ws.consent)return {error:'consent_off'};
   const clock_id=randomUUID();
   const token=randomUUID();
   ws.clocks[clock_id]={token,visit_id,utc_anchor:new Date().toISOString(),created_at:Date.now()};
   save(data);
   return {clock_id,token,utc_anchor:ws.clocks[clock_id].utc_anchor,tracking_config_version:TRACKING_CONFIG_VERSION};
  },
  setConsent({workspace_id,granted}){
   const data=load();
   const ws=workspace(data,workspace_id);
   ws.consent=!!granted;
   ws.consent_updated_at=new Date().toISOString();
   ws.consent_version=CONSENT_VERSION;
   if(!granted)ws.events=[];
   save(data);
   return {consent:ws.consent,consent_version:ws.consent_version};
  },
  ingest({workspace_id,clock_id,token,events}){
   const data=load();
   const ws=workspace(data,workspace_id);
   const accepted=[],duplicate=[],rejected=[];
   if(!ws.consent){
    save(data);
    return {accepted,duplicate,rejected:(events||[]).map(e=>({event_id:e.event_id,reason:'consent_off'}))};
   }
   const clock=ws.clocks[clock_id];
   if(!clock||clock.token!==token){
    return {accepted,duplicate,rejected:(events||[]).map(e=>({event_id:e.event_id,reason:'clock'}))};
   }
   const seen=new Set(ws.events.map(e=>e.event_id));
   for(const raw of events||[]){
    const checked=validateEvent(raw);
    if(!checked.ok){rejected.push({event_id:raw?.event_id,reason:checked.reason});ws.rejected++;continue}
    if(seen.has(raw.event_id)){duplicate.push(raw.event_id);ws.duplicates++;continue}
    const event={...checked.event,received_at:new Date().toISOString(),workspace_id};
    ws.events.push(event);
    seen.add(event.event_id);
    accepted.push(event.event_id);
   }
   if(ws.events.length>MAX_EVENTS)ws.events=ws.events.slice(-MAX_EVENTS);
   save(data);
   return {accepted,duplicate,rejected};
  },
  summary({workspace_id,period}){
   const data=load();
   const ws=workspace_id&&data.workspaces[workspace_id]?data.workspaces[workspace_id]:{consent:false,events:[]};
   return summarizeWorkspace(ws,{period:period||'7'});
  },
  portfolio({period}={}){
   const data=load();
   const workspaces=Object.values(data.workspaces);
   const summaries=workspaces.map(ws=>summarizeWorkspace(ws,{period:period||'7'}));
   const consented=workspaces.filter(ws=>ws.consent);
   const withOutcome=summaries.filter(s=>s.coverage.consent==='granted'&&(s.family.progress_outcomes||0)>0);
   return {
    metric_definition_version:METRIC_DEFINITION_VERSION,
    calculated_at:new Date().toISOString(),
    enrolled:workspaces.length,
    consented:consented.length,
    observed:summaries.filter(s=>s.coverage.status==='observed').length,
    fmwp:withOutcome.length,
    fmwp_rate:consented.length?Math.round(1000*withOutcome.length/consented.length)/10:null,
    workspaces:summaries.map((s,i)=>({workspace_id:workspaces[i].workspace_id,consent:workspaces[i].consent,summary:s}))
   };
  }
 };
}

export function validateEvent(raw){
 if(!raw||typeof raw!=='object')return {ok:false,reason:'shape'};
 if(!raw.event_id||!EVENT_NAMES.has(raw.event_name))return {ok:false,reason:'event'};
 if(raw.properties&&('query' in raw.properties||'text' in raw.properties||'answer' in raw.properties))return {ok:false,reason:'sensitive'};
 if(raw.event_name==='time_slice'){
  const p=raw.properties||{};
  if(!SLICE_KINDS.has(p.kind))return {ok:false,reason:'kind'};
  const start=Number(p.start_offset_ms),end=Number(p.end_offset_ms);
  if(!(end>start)||end-start>TRACKING.maxGapMs)return {ok:false,reason:'duration'};
 }
 const occurred=raw.client_occurred_at||new Date().toISOString();
 const event={
  schema_version:1,
  event_id:String(raw.event_id),
  event_name:raw.event_name,
  client_occurred_at:occurred,
  occurred_at:occurred,
  visit_id:raw.visit_id||'',
  view_id:raw.view_id||'',
  clock_id:raw.clock_id||'',
  seq:Number(raw.seq)||0,
  tracking_config_version:TRACKING_CONFIG_VERSION,
  context:sanitize(raw.context),
  properties:sanitize(raw.properties)
 };
 if(raw.event_name==='time_slice'){
  const start=Number(raw.properties.start_offset_ms);
  const end=Number(raw.properties.end_offset_ms);
  const anchor=Date.parse(occurred)-end;
  event.started_at=new Date(anchor+start).toISOString();
  event.ended_at=new Date(anchor+end).toISOString();
 }
 return {ok:true,event};
}

function sanitize(value){
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 const out={};
 for(const [key,item] of Object.entries(value)){
  if(['query','text','answer','note','email','phone'].includes(key))continue;
  if(typeof item==='string'||typeof item==='number'||typeof item==='boolean'||item==null)out[key]=item;
  else if(Array.isArray(item))out[key]=item.filter(x=>typeof x==='string'||typeof x==='number').slice(0,12);
 }
 return out;
}
