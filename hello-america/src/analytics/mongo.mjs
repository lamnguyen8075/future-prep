import {CONSENT_VERSION,METRIC_DEFINITION_VERSION,TRACKING_CONFIG_VERSION} from './config.js';
import {summarizeWorkspace} from './metrics.js';
import {blankWorkspace,ingestOn,registerClockOn,setConsentOn} from './log.js';

export async function createMongoStore(db){
 const workspaces=db.collection('analytics_workspaces');
 const events=db.collection('analytics_events');
 const profiles=db.collection('profiles');
 const load=async workspace_id=>{
  const row=await workspaces.findOne({workspace_id});
  if(!row)return blankWorkspace(workspace_id);
  return {
   workspace_id:row.workspace_id,
   consent:!!row.consent,
   consent_version:row.consent_version||CONSENT_VERSION,
   consent_updated_at:row.consent_updated_at||null,
   events:Array.isArray(row.events)?row.events:[],
   clocks:row.clocks&&typeof row.clocks==='object'?row.clocks:{},
   rejected:row.rejected||0,
   duplicates:row.duplicates||0,
   config_version:row.config_version||TRACKING_CONFIG_VERSION
  };
 };
 const save=async ws=>{
  const {_id,...doc}=ws;
  await workspaces.updateOne({workspace_id:ws.workspace_id},{$set:doc},{upsert:true});
 };
 const snapshot=async ws=>{
  const summary=summarizeWorkspace(ws,{period:'7'});
  await profiles.updateOne(
   {workspace_id:ws.workspace_id},
   {$set:{consent:!!ws.consent,metrics:summary.family||null,coverage:summary.coverage||null,updated_at:new Date().toISOString()}},
   {upsert:true}
  );
  return summary;
 };
 return {
  async registerClock({workspace_id,visit_id}){
   const ws=await load(workspace_id);
   const clock=registerClockOn(ws,{visit_id});
   if(clock.error)return clock;
   await save(ws);
   return clock;
  },
  async setConsent({workspace_id,granted}){
   const ws=await load(workspace_id);
   const result=setConsentOn(ws,granted);
   if(result.cleared)await events.deleteMany({workspace_id});
   await save(ws);
   await snapshot(ws);
   return {consent:result.consent,consent_version:result.consent_version};
  },
  async ingest({workspace_id,clock_id,token,events:batch}){
   const ws=await load(workspace_id);
   const result=ingestOn(ws,{clock_id,token,events:batch});
   if(!ws.consent){
    await save(ws);
    return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
   }
   if(result.rejected.some(row=>row.reason==='clock')&&!result.accepted.length){
    return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
   }
   for(const event of result.inserted||[]){
    try{await events.insertOne(event)}catch{}
   }
   await save(ws);
   await snapshot(ws);
   return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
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
