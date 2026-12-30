import {CONSENT_VERSION,TRACKING,TRACKING_CONFIG_VERSION} from './config.js';
import {resultBucket,routeContext} from './context.js';
import {ingest,loadConsent,portfolio,registerClock,setConsent,summary} from './table-store.js';

const CONSENT_KEY='hello-america-analytics-consent';
const WORKSPACE_KEY='hello-america-workspace';

const memory={consent:null,workspace:''};
let boundWorkspace='';

function storage(){
 try{return globalThis.localStorage||null}catch{return null}
}

function read(key,fallback=''){
 const store=storage();
 if(!store)return memory[key]??fallback;
 try{return store.getItem(key)??fallback}catch{return fallback}
}

function write(key,value){
 memory[key]=value;
 const store=storage();
 if(!store)return;
 try{store.setItem(key,value)}catch{}
}

export function bindWorkspace(id){
 boundWorkspace=id||'';
 return boundWorkspace;
}

export function workspaceId(){
 if(boundWorkspace)return boundWorkspace;
 let id=read(WORKSPACE_KEY,'');
 if(!id){
  id=crypto.randomUUID();
  write(WORKSPACE_KEY,id);
 }
 return id;
}

function consentKey(){
 return CONSENT_KEY+':'+(boundWorkspace||'anon');
}

export function consentGranted(){
 const per=read(consentKey(),'');
 if(per)return per==='granted';
 if(boundWorkspace&&read(CONSENT_KEY,'')==='granted'){
  write(consentKey(),'granted');
  return true;
 }
 return false;
}

export function consentAsked(){
 return !!read(consentKey(),'')||(!!boundWorkspace&&!!read(CONSENT_KEY,''));
}

export function setConsentLocal(granted){
 write(consentKey(),granted?'granted':'denied');
}

function uuid(){
 return crypto.randomUUID();
}

export function createAnalytics({getState,onChange}={}){
 const client={
  started:false,
  bound:false,
  visitId:uuid(),
  viewId:uuid(),
  clock:null,
  seq:0,
  outbox:[],
  timer:null,
  lastCheckpoint:0,
  lastIntent:null,
  visible:true,
  focused:true,
  context:routeContext(getState?.()||{}),
  hoverTimers:new Map(),
  previewed:new Set()
 };

 function enqueue(event_name,properties={},context=client.context){
  if(!consentGranted()||context?.excluded)return;
  client.seq+=1;
  client.outbox.push({
   schema_version:1,
   event_id:uuid(),
   event_name,
   client_occurred_at:new Date().toISOString(),
   visit_id:client.visitId,
   view_id:client.viewId,
   clock_id:client.clock?.clock_id||'',
   seq:client.seq,
   tracking_config_version:TRACKING_CONFIG_VERSION,
   context:{...context,excluded:undefined},
   properties
  });
  if(event_name!=='time_slice'||client.outbox.length>=20)flush();
 }

 async function flush(){
  if(!consentGranted()||!client.clock||!client.outbox.length)return;
  const batch=client.outbox.splice(0,40);
  try{
   await ingest({workspace_id:workspaceId(),clock_id:client.clock.clock_id,token:client.clock.token,events:batch});
  }catch{
   client.outbox=batch.concat(client.outbox).slice(0,80);
  }
 }

 async function requestClock(){
  const clock=await registerClock({workspace_id:workspaceId(),visit_id:client.visitId});
  if(clock.error)throw new Error(clock.error);
  client.clock=clock;
 }

 function idleLimit(){
  return client.context.surface_type==='owned_content'?TRACKING.articleIdleMs:TRACKING.navigationIdleMs;
 }

 function checkpoint(now=performance.now()){
  if(!consentGranted()||!client.started)return;
  const start=client.lastCheckpoint;
  const end=now;
  client.lastCheckpoint=now;
  if(end<=start)return;
  if(end-start>TRACKING.maxGapMs){
   enqueue('measurement_gap',{reason:'timer_gap'});
   return;
  }
  if(!client.visible)return;
  const startOffset=Math.round(start);
  const endOffset=Math.round(end);
  if(!client.focused){
   enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:startOffset,end_offset_ms:endOffset,kind:'visible_unfocused',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent)});
   return;
  }
  const cutoff=Math.min(end,client.lastIntent==null?start:client.lastIntent+idleLimit());
  const activeEnd=Math.min(end,Math.max(start,cutoff));
  if(activeEnd>start)enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:startOffset,end_offset_ms:Math.round(activeEnd),kind:'active_estimate',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent)});
  if(end>activeEnd)enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:Math.round(activeEnd),end_offset_ms:endOffset,kind:'visible_quiet',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent)});
 }

 function intent(){
  if(!consentGranted()||!client.visible)return;
  const now=performance.now();
  checkpoint(now);
  client.focused=true;
  client.lastIntent=now;
 }

 function setContext(state){
  const next=routeContext(state);
  if(client.started)checkpoint();
  client.context=next;
  client.viewId=uuid();
  client.lastIntent=null;
  client.previewed=new Set();
  if(!consentGranted()||next.excluded)return;
  enqueue('route_viewed',{route_id:next.route_id},next);
  if(next.surface_type==='owned_content')enqueue('resource_opened',{resource_id:next.resource_id,revision_id:next.revision_id},next);
  if(next.route_id==='city')enqueue('city_profile_opened',{city_id:next.city_id},next);
  if(next.route_id==='compare'&&(state.comparison||[]).length>=2)enqueue('comparison_viewed',{city_ids:state.comparison.map(c=>c.state+':'+c.name)},next);
  if(state.route&&['city','section','school','housing','cars','resource'].includes(state.route))enqueue('knowledge_page_opened',{page_id:next.resource_id},next);
 }

 async function start(){
  if(client.started||!consentGranted())return;
  if(typeof document==='undefined'||typeof performance==='undefined')return;
  client.started=true;
  bind();
  client.visible=document.visibilityState!=='hidden';
  client.focused=typeof document.hasFocus==='function'?document.hasFocus():true;
  client.lastCheckpoint=performance.now();
  try{await requestClock()}catch{client.started=false;return}
  enqueue('workspace_entered',{consent_version:CONSENT_VERSION});
  setContext(getState?.()||{});
  flush();
  client.timer=setInterval(()=>{checkpoint();flush()},TRACKING.heartbeatMs);
 }

 function stop({clear=false}={}){
  if(client.started)checkpoint();
  client.started=false;
  clearInterval(client.timer);
  client.timer=null;
  if(clear)client.outbox=[];
  else flush();
 }

 async function grant(granted){
  setConsentLocal(granted);
  try{await setConsent({workspace_id:workspaceId(),granted:!!granted})}catch{}
  if(granted)await start();
  else stop({clear:true});
  onChange?.();
 }

 async function hydrate(){
  if(!boundWorkspace)return;
  try{
   const remote=await loadConsent(boundWorkspace);
   if(remote==null){
    if(consentGranted()){
     await setConsent({workspace_id:boundWorkspace,granted:true});
     await start();
     onChange?.();
    }
    return;
   }
   setConsentLocal(remote);
   if(remote)await start();
   else stop({clear:true});
   onChange?.();
  }catch{}
 }

 function bind(){
  if(typeof document==='undefined'||client.bound)return;
  client.bound=true;
  document.addEventListener('visibilitychange',()=>{
   checkpoint();
   client.visible=document.visibilityState!=='hidden';
   client.lastCheckpoint=performance.now();
   if(!client.visible)flush();
  });
  window.addEventListener('focus',()=>{checkpoint();client.focused=true;client.lastCheckpoint=performance.now()});
  window.addEventListener('blur',()=>{checkpoint();client.focused=false});
  window.addEventListener('pagehide',()=>{checkpoint();flush()});
  document.addEventListener('pointerdown',intent,true);
  document.addEventListener('keydown',intent,true);
  document.addEventListener('scroll',intent,{capture:true,passive:true});
  document.addEventListener('click',e=>{
   const link=e.target.closest?.('a[href]');
   if(!link||!consentGranted())return;
   const href=link.getAttribute('href')||'';
   if(/^https?:/i.test(href))enqueue(link.classList.contains('source-link')||link.closest('.source-status')?'source_link_opened':'external_link_opened',{href_host:safeHost(href)});
  },true);
 }

 function safeHost(href){
  try{return new URL(href,location.origin).host}catch{return ''}
 }

 return {
  start,
  stop,
  grant,
  hydrate,
  bind,
  setContext,
  intent,
  flush,
  event:enqueue,
  search(count){
   enqueue('search_performed',{result_bucket:resultBucket(count),scope:'app'});
  },
  searchSelect(action){
   enqueue('search_result_selected',{action_kind:String(action||'').split(':')[0]});
  },
  save(resource_id,saved){
   enqueue('resource_save_changed',{resource_id,saved:!!saved});
  },
  compare(city_ids){
   enqueue('comparison_item_changed',{city_ids});
   if(city_ids.length>=2)enqueue('comparison_viewed',{city_ids});
  },
  mapSelect(state_code){
   enqueue('map_state_selected',{state_code});
  },
  mapPreview(state_code){
   if(client.previewed.has(state_code))return;
   client.previewed.add(state_code);
   enqueue('map_state_previewed',{state_code,dwell_ms:TRACKING.hoverDwellMs});
  },
  consentGranted,
  consentAsked
 };
}

export async function fetchSummary(period='7'){
 return summary({workspace_id:workspaceId(),period});
}

export async function fetchPortfolio(period='7'){
 return portfolio({period});
}
