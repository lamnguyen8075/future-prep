import {CONSENT_VERSION,TRACKING_CONFIG_VERSION} from './config.js';
import {validateEvent} from './validate.js';

export const MAX_EVENTS=8000;

export function blankWorkspace(workspace_id){
 return {
  workspace_id,
  consent:false,
  consent_version:CONSENT_VERSION,
  events:[],
  clocks:{},
  rejected:0,
  duplicates:0,
  config_version:TRACKING_CONFIG_VERSION
 };
}

export function registerClockOn(ws,{visit_id}={}){
 if(!ws.consent)return {error:'consent_off'};
 const clock_id=crypto.randomUUID();
 const token=crypto.randomUUID();
 ws.clocks=ws.clocks||{};
 ws.clocks[clock_id]={token,visit_id,utc_anchor:new Date().toISOString(),created_at:Date.now()};
 return {clock_id,token,utc_anchor:ws.clocks[clock_id].utc_anchor,tracking_config_version:TRACKING_CONFIG_VERSION};
}

export function setConsentOn(ws,granted){
 ws.consent=!!granted;
 ws.consent_updated_at=new Date().toISOString();
 ws.consent_version=CONSENT_VERSION;
 if(!granted)ws.events=[];
 return {consent:ws.consent,consent_version:ws.consent_version,cleared:!granted};
}

export function ingestOn(ws,{clock_id,token,events:batch}={}){
 const accepted=[],duplicate=[],rejected=[],inserted=[];
 if(!ws.consent){
  return {accepted,duplicate,rejected:(batch||[]).map(e=>({event_id:e.event_id,reason:'consent_off'})),inserted};
 }
 const clock=ws.clocks?.[clock_id];
 if(!clock||clock.token!==token){
  return {accepted,duplicate,rejected:(batch||[]).map(e=>({event_id:e.event_id,reason:'clock'})),inserted};
 }
 const seen=new Set((ws.events||[]).map(e=>e.event_id));
 for(const raw of batch||[]){
  const checked=validateEvent(raw);
  if(!checked.ok){rejected.push({event_id:raw?.event_id,reason:checked.reason});ws.rejected=(ws.rejected||0)+1;continue}
  if(seen.has(raw.event_id)){duplicate.push(raw.event_id);ws.duplicates=(ws.duplicates||0)+1;continue}
  const event={...checked.event,received_at:new Date().toISOString(),workspace_id:ws.workspace_id};
  ws.events.push(event);
  seen.add(event.event_id);
  accepted.push(event.event_id);
  inserted.push(event);
 }
 if(ws.events.length>MAX_EVENTS)ws.events=ws.events.slice(-MAX_EVENTS);
 return {accepted,duplicate,rejected,inserted};
}
