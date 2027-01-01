import {CONSENT_VERSION,TRACKING,TRACKING_CONFIG_VERSION} from './config.js';
import {resultBucket,routeContext} from './context.js';
import {daily,ingest,portfolio,registerClock,saveSession,setConsent,summary} from './table-store.js';
import {lookupSessionPlace} from './session-place.js';

const CONSENT_KEY='hello-america-analytics-consent';
const WORKSPACE_KEY='hello-america-workspace';

const memory={consent:null,workspace:''};
let boundWorkspace='';
const FRAME_BLOCKED=/(^|\.)(linkedin\.com|indeed\.com|zillow\.com|redfin\.com|facebook\.com|instagram\.com|twitter\.com|x\.com|craigslist\.org|glassdoor\.com|tiktok\.com|bls\.gov|hud\.gov|irs\.gov|usda\.gov|census\.gov|dol\.gov|ssa\.gov)$/i;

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

function readLoginAt(){
 try{
  const user=JSON.parse(read('hello-america-user','')||'null');
  return user?.login_at||'';
 }catch{
  return '';
 }
}

export function createAnalytics({getState,onChange}={}){
 const client={
  started:false,
  bound:false,
  viewerBound:false,
  visitId:uuid(),
  viewId:uuid(),
  clock:null,
  seq:0,
  outbox:[],
  timer:null,
  lastCheckpoint:0,
  lastIntent:null,
  loginAt:'',
  place:null,
  screenMs:0,
  activeMs:0,
  startedAt:'',
  flushing:null,
  flushAgain:false,
  visible:true,
  focused:true,
  context:routeContext(getState?.()||{}),
  hoverTimers:new Map(),
  previewed:new Set(),
  viewer:null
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
  if(client.flushing){
   client.flushAgain=true;
   return client.flushing;
  }
  client.flushing=(async()=>{
   do{
    client.flushAgain=false;
    if(!client.outbox.length)break;
    const batch=client.outbox.splice(0,40);
    try{
     await ingest({workspace_id:workspaceId(),clock_id:client.clock.clock_id,token:client.clock.token,events:batch});
     persistSession();
    }catch{
     client.outbox=batch.concat(client.outbox).slice(0,80);
     break;
    }
   }while(client.flushAgain||client.outbox.length);
  })().finally(()=>{client.flushing=null});
  return client.flushing;
 }

 function persistSession(){
  if(!client.startedAt||!boundWorkspace)return;
  saveSession({
   session_id:client.visitId,
   workspace_id:workspaceId(),
   login_at:client.loginAt||client.startedAt,
   started_at:client.startedAt,
   last_seen_at:new Date().toISOString(),
   ip:client.place?.ip||'',
   city:client.place?.city||'',
   region:client.place?.region||'',
   country:client.place?.country||'',
   location:client.place?.location||'',
   screen_time_ms:client.screenMs,
   active_time_ms:client.activeMs
  }).catch(()=>{});
 }

 async function requestClock(){
  const clock=await registerClock({workspace_id:workspaceId(),visit_id:client.visitId});
  if(clock.error)throw new Error(clock.error);
  client.clock=clock;
 }

 function idleLimit(){
  if(client.viewer)return TRACKING.articleIdleMs;
  return client.context.surface_type==='owned_content'?TRACKING.articleIdleMs:TRACKING.navigationIdleMs;
 }

 function viewerContext(){
  if(!client.viewer)return client.context;
  return {
   ...client.context,
   surface_type:'external_wrapper',
   resource_id:'web:'+client.viewer.host
  };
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
  client.screenMs+=end-start;
  const startOffset=Math.round(start);
  const endOffset=Math.round(end);
  if(client.viewer){
   enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:startOffset,end_offset_ms:endOffset,kind:'external_viewer_visible',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent),href_host:client.viewer.host},viewerContext());
   return;
  }
  if(!client.focused){
   enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:startOffset,end_offset_ms:endOffset,kind:'visible_unfocused',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent)});
   return;
  }
  const cutoff=Math.min(end,client.lastIntent==null?start:client.lastIntent+idleLimit());
  const activeEnd=Math.min(end,Math.max(start,cutoff));
  if(activeEnd>start){
   client.activeMs+=activeEnd-start;
   enqueue('time_slice',{checkpoint_id:uuid(),start_offset_ms:startOffset,end_offset_ms:Math.round(activeEnd),kind:'active_estimate',last_intent_offset_ms:client.lastIntent==null?null:Math.round(client.lastIntent)});
  }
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
  client.visible=document.visibilityState!=='hidden';
  client.focused=typeof document.hasFocus==='function'?document.hasFocus():true;
  client.lastCheckpoint=performance.now();
  client.startedAt=new Date().toISOString();
  client.loginAt=readLoginAt()||client.startedAt;
  client.screenMs=0;
  client.activeMs=0;
  try{await requestClock()}catch{client.started=false;return}
  client.place=await lookupSessionPlace();
  bind();
  enqueue('session_started',{
   login_at:client.loginAt,
   started_at:client.startedAt,
   ip:client.place?.ip||'',
   city:client.place?.city||'',
   region:client.place?.region||'',
   country:client.place?.country||'',
   location:client.place?.location||''
  });
  enqueue('workspace_entered',{consent_version:CONSENT_VERSION});
  persistSession();
  setContext(getState?.()||{});
  flush();
  client.timer=setInterval(()=>{checkpoint();flush()},TRACKING.heartbeatMs);
 }

 function stop({clear=false}={}){
  if(client.viewer)closeViewer();
  if(client.started)checkpoint();
  client.started=false;
  clearInterval(client.timer);
  client.timer=null;
  persistSession();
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
  setConsentLocal(true);
  try{await setConsent({workspace_id:boundWorkspace,granted:true})}catch{}
  await start();
  onChange?.();
 }

 function bindViewer(){
  if(typeof document==='undefined'||client.viewerBound)return;
  client.viewerBound=true;
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&client.viewer){e.preventDefault();closeViewer()}
  },true);
  document.addEventListener('click',e=>{
   const link=e.target.closest?.('a[href]');
   if(!link||link.closest('#web-viewer'))return;
   const href=link.getAttribute('href')||'';
   if(!isExternalHttp(href))return;
   const source=link.classList.contains('source-link')||!!link.closest('.source-status');
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button===1){
    if(consentGranted())enqueue(source?'source_link_opened':'external_link_opened',{href_host:safeHost(href),viewer:'new_tab'});
    return;
   }
   e.preventDefault();
   openViewer(href,{title:linkTitle(link),source});
  },true);
 }

 function bind(){
  bindViewer();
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
 }

 function isExternalHttp(href){
  if(!/^https?:/i.test(href))return false;
  try{return new URL(href,location.origin).origin!==location.origin}catch{return false}
 }

 function safeHost(href){
  try{return new URL(href,location.origin).host}catch{return ''}
 }

 function linkTitle(link){
  const title=link.querySelector?.('.listing-title')?.textContent||link.getAttribute('aria-label')||link.textContent||'';
  return title.replace(/\s+/g,' ').trim().slice(0,80);
 }

 function frameBlocked(host){
  const value=String(host||'').replace(/^www\./i,'');
  return FRAME_BLOCKED.test(value);
 }

 function viewerEls(){
  return {
   root:document.getElementById('web-viewer'),
   title:document.getElementById('web-viewer-title'),
   host:document.getElementById('web-viewer-host'),
   frame:document.getElementById('web-viewer-frame'),
   fallback:document.getElementById('web-viewer-fallback'),
   fallbackHost:document.getElementById('web-viewer-fallback-host')
  };
 }

 function paintViewer(){
  const els=viewerEls();
  if(!els.root)return;
  if(!client.viewer){
   els.root.hidden=true;
   if(els.frame)els.frame.src='about:blank';
   document.body.style.overflow='';
   return;
  }
  const blocked=frameBlocked(client.viewer.host);
  els.root.hidden=false;
  if(els.title)els.title.textContent=client.viewer.title||'Trang nguồn';
  if(els.host)els.host.textContent=client.viewer.host;
  if(els.fallbackHost)els.fallbackHost.textContent=client.viewer.host;
  if(els.fallback)els.fallback.hidden=!blocked;
  if(els.frame)els.frame.src=blocked?'about:blank':client.viewer.href;
  document.body.style.overflow='hidden';
 }

 function openViewer(href,{title='',source=false}={}){
  if(!isExternalHttp(href))return;
  const host=safeHost(href);
  if(!host)return;
  if(client.viewer)closeViewer();
  if(client.started)checkpoint();
  const kind=source?'source_link_opened':'external_link_opened';
  const blocked=frameBlocked(host);
  if(consentGranted())enqueue(kind,{href_host:host,viewer:'in_app',embed:blocked?'blocked':'iframe'});
  client.viewer={href,host,title:title||host,source,openedAt:performance.now()};
  client.viewId=uuid();
  client.lastIntent=performance.now();
  client.lastCheckpoint=performance.now();
  paintViewer();
 }

 function closeViewer(){
  if(!client.viewer)return;
  if(client.started)checkpoint();
  client.viewer=null;
  client.viewId=uuid();
  client.lastIntent=performance.now();
  client.lastCheckpoint=performance.now();
  paintViewer();
 }

 function openViewerTab(){
  const href=client.viewer?.href;
  if(!href)return;
  window.open(href,'_blank','noopener,noreferrer');
 }

 bindViewer();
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
  consentAsked,
  openViewer,
  closeViewer,
  openViewerTab
 };
}

export async function fetchSummary(period='7'){
 return summary({workspace_id:workspaceId(),period});
}

export async function fetchPortfolio(period='7'){
 return portfolio({period});
}

export async function fetchDaily(workspace_id){
 return daily({workspace_id});
}
