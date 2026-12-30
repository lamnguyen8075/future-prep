import {EVENT_NAMES,SLICE_KINDS,TRACKING,TRACKING_CONFIG_VERSION} from './config.js';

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
