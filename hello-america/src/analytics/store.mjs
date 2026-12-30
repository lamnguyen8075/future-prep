import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {METRIC_DEFINITION_VERSION} from './config.js';
import {summarizeWorkspace} from './metrics.js';
import {blankWorkspace,ingestOn,registerClockOn,setConsentOn} from './log.js';

export function createStore(dir){
 mkdirSync(dir,{recursive:true});
 const file=path.join(dir,'analytics.json');
 const load=()=>{
  if(!existsSync(file))return {workspaces:{}};
  try{return JSON.parse(readFileSync(file,'utf8'))}catch{return {workspaces:{}}}
 };
 const save=(data)=>writeFileSync(file,JSON.stringify(data));
 const workspace=(data,id)=>{
  if(!data.workspaces[id])data.workspaces[id]=blankWorkspace(id);
  return data.workspaces[id];
 };
 return {
  file,
  registerClock({workspace_id,visit_id}){
   const data=load();
   const ws=workspace(data,workspace_id);
   const clock=registerClockOn(ws,{visit_id});
   if(!clock.error)save(data);
   return clock;
  },
  setConsent({workspace_id,granted}){
   const data=load();
   const ws=workspace(data,workspace_id);
   const result=setConsentOn(ws,granted);
   save(data);
   return {consent:result.consent,consent_version:result.consent_version};
  },
  ingest({workspace_id,clock_id,token,events}){
   const data=load();
   const ws=workspace(data,workspace_id);
   const result=ingestOn(ws,{clock_id,token,events});
   save(data);
   return {accepted:result.accepted,duplicate:result.duplicate,rejected:result.rejected};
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

export {validateEvent} from './validate.js';
