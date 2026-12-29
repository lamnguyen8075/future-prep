import {randomUUID} from 'node:crypto';
import {CONSENT_VERSION,METRIC_DEFINITION_VERSION,TRACKING_CONFIG_VERSION} from './config.js';
import {summarizeWorkspace} from './metrics.js';
import {validateEvent} from './store.mjs';

const MAX_EVENTS=8000;

export async function createMongoStore(db){
 const workspaces=db.collection('analytics_workspaces');
 const events=db.collection('analytics_events');
 const profiles=db.collection('profiles');
 const blank=workspace_id=>({workspace_id,consent:false,consent_version:CONSENT_VERSION,events:[],clocks:{},rejected:0,duplicates:0,config_version:TRACKING_CONFIG_VERSION});
 const load=async workspace_id=>{
  const row=await workspaces.findOne({workspace_id});
  return row||blank(workspace_id);
 };
 const save=async ws=>{
  const {_id,...doc}=ws;
  await workspaces.updateOne({workspace_id:ws.workspace_id},{$set:doc},{upsert:true});
 };
 const snapshot=async ws=>{
  const summary=summarizeWorkspace(ws,{period:'7'});
  await profiles.updateOne(
   {workspace_id:ws.workspace_id},
   {$set:{consent:!!ws.consent,metrics:summary.family||null,coverage:summary.coverage||null,updated_at:new Date().toISOString()}}
  );
  return summary;
 };
 return {
  async registerClock({workspace_id,visit_id}){
   const ws=await load(workspace_id);
   if(!ws.consent)return {error:'consent_off'};
   const clock_id=randomUUID();
   const token=randomUUID();
   ws.clocks=ws.clocks||{};
   ws.clocks[clock_id]={token,visit_id,utc_anchor:new Date().toISOString(),created_at:Date.now()};
   await save(ws);
   return {clock_id,token,utc_anchor:ws.clocks[clock_id].utc_anchor,tracking_config_version:TRACKING_CONFIG_VERSION};
  },
  async setConsent({workspace_id,granted}){
   const ws=await load(workspace_id);
   ws.consent=!!granted;
   ws.consent_updated_at=new Date().toISOString();
   ws.consent_version=CONSENT_VERSION;
   if(!granted){
    ws.events=[];
    await events.deleteMany({workspace_id});
   }
   await save(ws);
   await snapshot(ws);
   return {consent:ws.consent,consent_version:ws.consent_version};
  },
  async ingest({workspace_id,clock_id,token,events:batch}){
   const ws=await load(workspace_id);
   const accepted=[],duplicate=[],rejected=[];
   if(!ws.consent){
    await save(ws);
    return {accepted,duplicate,rejected:(batch||[]).map(e=>({event_id:e.event_id,reason:'consent_off'}))};
   }
   const clock=ws.clocks?.[clock_id];
   if(!clock||clock.token!==token){
    return {accepted,duplicate,rejected:(batch||[]).map(e=>({event_id:e.event_id,reason:'clock'}))};
   }
   const seen=new Set((ws.events||[]).map(e=>e.event_id));
   for(const raw of batch||[]){
    const checked=validateEvent(raw);
    if(!checked.ok){rejected.push({event_id:raw?.event_id,reason:checked.reason});ws.rejected=(ws.rejected||0)+1;continue}
    if(seen.has(raw.event_id)){duplicate.push(raw.event_id);ws.duplicates=(ws.duplicates||0)+1;continue}
    const event={...checked.event,received_at:new Date().toISOString(),workspace_id};
    ws.events.push(event);
    seen.add(event.event_id);
    accepted.push(event.event_id);
    try{await events.insertOne(event)}catch{}
   }
   if(ws.events.length>MAX_EVENTS)ws.events=ws.events.slice(-MAX_EVENTS);
   await save(ws);
   await snapshot(ws);
   return {accepted,duplicate,rejected};
  },
  async summary({workspace_id,period}){
   const ws=workspace_id?await load(workspace_id):{consent:false,events:[]};
   const summary=summarizeWorkspace(ws.workspace_id?ws:{consent:false,events:[]},{period:period||'7'});
   if(ws.workspace_id)await snapshot(ws);
   return summary;
  },
  async portfolio({period}={}){
   const rows=await workspaces.find({}).toArray();
   const summaries=rows.map(ws=>summarizeWorkspace(ws,{period:period||'7'}));
   const consented=rows.filter(ws=>ws.consent);
   const withOutcome=summaries.filter(s=>s.coverage.consent==='granted'&&(s.family.progress_outcomes||0)>0);
   return {
    metric_definition_version:METRIC_DEFINITION_VERSION,
    calculated_at:new Date().toISOString(),
    enrolled:rows.length,
    consented:consented.length,
    observed:summaries.filter(s=>s.coverage.status==='observed').length,
    fmwp:withOutcome.length,
    fmwp_rate:consented.length?Math.round(1000*withOutcome.length/consented.length)/10:null,
    workspaces:summaries.map((s,i)=>({workspace_id:rows[i].workspace_id,consent:rows[i].consent,summary:s}))
   };
  }
 };
}
