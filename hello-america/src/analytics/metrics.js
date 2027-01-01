import {METRIC_DEFINITION_VERSION,TRACKING,PILLARS,TOPICS,REPORT_TZ} from './config.js';

export function unionMs(intervals){
 const rows=intervals.filter(x=>x&&x.end>x.start).map(x=>({start:x.start,end:x.end})).sort((a,b)=>a.start-b.start||a.end-b.end);
 if(!rows.length)return 0;
 let total=0,cur=rows[0];
 for(let i=1;i<rows.length;i++){
  const next=rows[i];
  if(next.start<=cur.end)cur={start:cur.start,end:Math.max(cur.end,next.end)};
  else{total+=cur.end-cur.start;cur=next}
 }
 return total+cur.end-cur.start;
}

export function localDate(iso,tz=REPORT_TZ){
 return new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso));
}

export function windowBounds(period='7',now=Date.now(),tz=REPORT_TZ){
 if(period==='all')return {from:0,to:now+1,label:'Từ đầu',partial:false};
 const days=period==='30'?30:7;
 const today=localDate(new Date(now).toISOString(),tz);
 const fromKey=localDate(new Date(now-(days-1)*86400000).toISOString(),tz);
 return {from:startOfLocalDay(fromKey,tz),to:now+1,label:days+' ngày gần nhất',partial:true,fromKey,today};
}

export function calendarDayBounds(day,tz=REPORT_TZ){
 const from=startOfLocalDay(day,tz);
 const to=startOfLocalDay(nextDay(day),tz);
 return {from,to,label:day,partial:false,fromKey:day,today:day};
}

function startOfLocalDay(day,tz){
 const guess=Date.parse(day+'T00:00:00Z');
 for(let offset=-14;offset<=14;offset++){
  const t=guess+offset*3600000;
  if(localDate(new Date(t).toISOString(),tz)===day&&localDate(new Date(t-1000).toISOString(),tz)!==day)return t;
 }
 return Date.parse(day+'T05:00:00Z');
}

function inWindow(iso,from,to){
 const t=Date.parse(iso);
 return Number.isFinite(t)&&t>=from&&t<to;
}

function ratio(num,den){
 if(!den)return null;
 return Math.round(1000*num/den)/10;
}

function minutes(ms){
 if(ms==null)return null;
 return Math.round(ms/600)/100;
}

export function summarizeWorkspace(workspace,{period='7',now=Date.now(),tz=REPORT_TZ,day=null}={}){
 const bounds=day?calendarDayBounds(day,tz):windowBounds(period,now,tz);
 const consent=!!workspace?.consent;
 const events=(workspace?.events||[]).filter(e=>(!day&&period==='all')||inWindow(e.occurred_at||e.received_at,bounds.from,bounds.to));
 const coverage={
  consent:consent?'granted':'off',
  events:events.length,
  gaps:events.filter(e=>e.event_name==='measurement_gap').length,
  rejected:workspace?.rejected||0,
  duplicates:workspace?.duplicates||0,
  status:!consent?'consent_off':events.length?'observed':'no_data'
 };
 if(!consent){
  return emptySummary(day||period,bounds,coverage,tz,now);
 }
 const slices=events.filter(e=>e.event_name==='time_slice'&&e.properties);
 const visible=slices.filter(s=>['active_estimate','visible_quiet','visible_unfocused'].includes(s.properties.kind)).map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
 const active=slices.filter(s=>s.properties.kind==='active_estimate').map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
 const external=slices.filter(s=>s.properties.kind==='external_viewer_visible').map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
 const visibleMs=unionMs(visible);
 const activeMs=unionMs(active);
 const externalMs=unionMs(external);
 const externalOpens=events.filter(e=>e.event_name==='source_link_opened'||e.event_name==='external_link_opened');
 const externalHosts=new Set(externalOpens.map(e=>e.properties?.href_host).filter(Boolean));
 const dayActive=new Map();
 for(const slice of slices.filter(s=>s.properties.kind==='active_estimate')){
  const day=localDate(slice.started_at,tz);
  if(!dayActive.has(day))dayActive.set(day,[]);
  dayActive.get(day).push({start:Date.parse(slice.started_at),end:Date.parse(slice.ended_at)});
 }
 for(const [day,intervals] of [...dayActive.entries()])dayActive.set(day,unionMs(intervals));
 const outcomes=progressOutcomes(events);
 const outcomeDays=new Set(outcomes.map(o=>localDate(o.at,tz)));
 const activeDays=[...new Set([...dayActive.entries()].filter(([,ms])=>ms>=TRACKING.activeDayMs).map(([d])=>d).concat([...outcomeDays]))];
 const sessions=sessionize(events);
 const views=resourceViews(events,slices);
 const meaningful=views.filter(v=>v.meaningful);
 const topics=new Set(meaningful.map(v=>v.topic_id).filter(Boolean));
 const cities=meaningfulCities(events,slices);
 const compared=comparedCities(events);
 const searches=events.filter(e=>e.event_name==='search_performed');
 const emptySearch=searches.filter(e=>e.properties?.result_bucket==='0').length;
 const saved=events.filter(e=>e.event_name==='resource_save_changed'&&e.properties?.saved);
 const pillars=pillarView(events,meaningful,outcomes);
 const topicTime=topicAllocation(slices);
 const funnel={
  visited:events.some(e=>e.event_name==='route_viewed'||e.event_name==='workspace_entered')?1:0,
  active:activeDays.length?1:0,
  meaningful:meaningful.length?1:0,
  outcome:outcomes.length?1:0
 };
 const enough=visibleMs>0||events.some(e=>e.event_name==='route_viewed');
 return {
  metric_definition_version:METRIC_DEFINITION_VERSION,
  tracking_config_version:workspace?.config_version||1,
  calculated_at:new Date(now).toISOString(),
  timezone:tz,
  period:day||period,
  window:bounds,
  coverage,
  enough,
  family:{
   visible_minutes:enough?minutes(visibleMs):null,
   active_minutes:enough?minutes(activeMs):null,
   active_proportion:ratio(activeMs,visibleMs),
   active_days:enough?activeDays.length:null,
   engaged_sessions:enough?sessions:null,
   meaningful_resources:enough?new Set(meaningful.map(v=>v.resource_id)).size:null,
   topics_explored:enough?topics.size:null,
   cities_explored:enough?cities.length:null,
   cities_compared:enough?compared.length:null,
   saved_resources:enough?new Set(saved.map(e=>e.context?.resource_id||e.properties?.resource_id)).size:null,
   progress_outcomes:enough?outcomes.length:null,
   search_count:searches.length,
   search_empty_rate:searches.length?ratio(emptySearch,searches.length):null,
   external_opens:enough?externalOpens.length:null,
   external_hosts:enough?externalHosts.size:null,
   external_minutes:enough?minutes(externalMs):null
  },
  portfolio:{
   enrolled:1,
   consented:consent?1:0,
   fmwp:outcomes.length?1:0,
   fmwp_rate:consent?(outcomes.length?100:0):null
  },
  topics:topicTime,
  places:{cities,compared,states:[...new Set(events.filter(e=>e.event_name==='map_state_selected').map(e=>e.properties?.state_code).filter(Boolean))]},
  pillars,
  outcomes:outcomes.slice(-12).reverse(),
  funnel,
  routes:routeCounts(events),
  days:daySeries(slices,dayKeys(bounds,events,tz,now),tz),
  sessions:summarizeSessions(events)
 };
}

function emptySummary(period,bounds,coverage,tz,now){
 return {
  metric_definition_version:METRIC_DEFINITION_VERSION,
  tracking_config_version:1,
  calculated_at:new Date(now).toISOString(),
  timezone:tz,
  period,
  window:bounds,
  coverage,
  enough:false,
  family:{
   visible_minutes:null,active_minutes:null,active_proportion:null,active_days:null,engaged_sessions:null,
   meaningful_resources:null,topics_explored:null,cities_explored:null,cities_compared:null,saved_resources:null,
   progress_outcomes:null,search_count:null,search_empty_rate:null,
   external_opens:null,external_hosts:null,external_minutes:null
  },
  portfolio:{enrolled:1,consented:0,fmwp:null,fmwp_rate:null},
  topics:[],places:{cities:[],compared:[],states:[]},pillars:PILLARS.map(p=>({...p,explored:null,prepared:null,next:'Chưa đủ dữ liệu'})),
  outcomes:[],funnel:{visited:null,active:null,meaningful:null,outcome:null},routes:[],days:[],sessions:[]
 };
}

function nextDay(key){
 const date=new Date(key+'T12:00:00Z');
 date.setUTCDate(date.getUTCDate()+1);
 return date.toISOString().slice(0,10);
}

function dayKeys(bounds,events,tz,now){
 const keys=[];
 if(bounds.fromKey&&bounds.today){
  for(let cursor=bounds.fromKey;cursor<=bounds.today;cursor=nextDay(cursor))keys.push(cursor);
  return keys;
 }
 const stamps=events.map(e=>e.occurred_at||e.received_at).filter(Boolean).sort();
 const start=stamps.length?localDate(stamps[0],tz):localDate(new Date(now).toISOString(),tz);
 const end=localDate(new Date(now).toISOString(),tz);
 for(let cursor=start;cursor<=end&&keys.length<60;cursor=nextDay(cursor))keys.push(cursor);
 return keys;
}

function daySeries(slices,keys,tz){
 return keys.map(date=>{
  const daySlices=slices.filter(s=>localDate(s.started_at||s.occurred_at,tz)===date);
  const visible=daySlices.filter(s=>['active_estimate','visible_quiet','visible_unfocused'].includes(s.properties.kind)).map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
  const active=daySlices.filter(s=>s.properties.kind==='active_estimate').map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
  const external=daySlices.filter(s=>s.properties.kind==='external_viewer_visible').map(s=>({start:Date.parse(s.started_at),end:Date.parse(s.ended_at)}));
  return {date,visible_minutes:minutes(unionMs(visible)),active_minutes:minutes(unionMs(active)),external_minutes:minutes(unionMs(external))};
 });
}

export function summarizeSessions(events){
 const groups=new Map();
 for(const event of events||[]){
  const id=String(event?.visit_id||'');
  if(!id)continue;
  if(!groups.has(id))groups.set(id,[]);
  groups.get(id).push(event);
 }
 const rows=[];
 for(const [session_id,list] of groups){
  const ordered=list.slice().sort((a,b)=>Date.parse(a.occurred_at||a.received_at||'')-Date.parse(b.occurred_at||b.received_at||''));
  const first=ordered[0]||{};
  const last=ordered[ordered.length-1]||{};
  const marker=ordered.find(event=>event.event_name==='session_started')||ordered.find(event=>event.event_name==='workspace_entered')||first;
  const props=marker?.properties||{};
  const started_at=first.occurred_at||first.received_at||null;
  const ended_at=last.ended_at||last.occurred_at||last.received_at||null;
  const slices=ordered.filter(event=>event.event_name==='time_slice'&&event.properties);
  const visible=slices.filter(slice=>['active_estimate','visible_quiet','visible_unfocused'].includes(slice.properties.kind)).map(slice=>({start:Date.parse(slice.started_at),end:Date.parse(slice.ended_at)}));
  const active=slices.filter(slice=>slice.properties.kind==='active_estimate').map(slice=>({start:Date.parse(slice.started_at),end:Date.parse(slice.ended_at)}));
  const location=String(props.location||[props.city,props.region,props.country].filter(Boolean).join(', '));
  rows.push({
   session_id,
   login_at:props.login_at||started_at,
   started_at,
   ended_at,
   ip:String(props.ip||''),
   city:String(props.city||''),
   region:String(props.region||''),
   country:String(props.country||''),
   location,
   screen_minutes:minutes(unionMs(visible)),
   active_minutes:minutes(unionMs(active))
  });
 }
 return rows.sort((a,b)=>Date.parse(b.started_at||0)-Date.parse(a.started_at||0));
}

export function mergeSessionRows(derived,stored,{from,to}={}){
 const byId=new Map();
 for(const row of derived||[]){
  if(row?.session_id)byId.set(row.session_id,{...row});
 }
 for(const row of stored||[]){
  const id=String(row?.session_id||'');
  if(!id)continue;
  const started=Date.parse(row.started_at||row.login_at||'');
  if(Number.isFinite(from)&&Number.isFinite(to)&&Number.isFinite(started)&&(started<from||started>=to))continue;
  const prev=byId.get(id)||{session_id:id};
  const storedScreen=Number.isFinite(Number(row.screen_time_ms))?minutes(Number(row.screen_time_ms)):row.screen_minutes;
  const storedActive=Number.isFinite(Number(row.active_time_ms))?minutes(Number(row.active_time_ms)):row.active_minutes;
  byId.set(id,{
   session_id:id,
   login_at:prev.login_at||row.login_at||row.started_at||null,
   started_at:prev.started_at||row.started_at||null,
   ended_at:prev.ended_at||row.last_seen_at||row.ended_at||null,
   ip:prev.ip||row.ip||'',
   city:prev.city||row.city||'',
   region:prev.region||row.region||'',
   country:prev.country||row.country||'',
   location:prev.location||row.location||[row.city,row.region,row.country].filter(Boolean).join(', '),
   screen_minutes:Math.max(Number(prev.screen_minutes)||0,Number(storedScreen)||0),
   active_minutes:Math.max(Number(prev.active_minutes)||0,Number(storedActive)||0)
  });
 }
 return [...byId.values()].sort((a,b)=>Date.parse(b.started_at||0)-Date.parse(a.started_at||0));
}

function sessionize(events){
 const marks=events.filter(e=>(e.event_name==='time_slice'&&(e.properties?.kind==='active_estimate'||e.properties?.kind==='external_viewer_visible'))||['route_viewed','city_profile_opened','resource_save_changed','comparison_viewed','source_link_opened','external_link_opened'].includes(e.event_name))
  .map(e=>Date.parse(e.occurred_at||e.received_at)).filter(Number.isFinite).sort((a,b)=>a-b);
 if(!marks.length)return 0;
 let sessions=1;
 for(let i=1;i<marks.length;i++)if(marks[i]-marks[i-1]>TRACKING.sessionGapMs)sessions++;
 return sessions;
}

function resourceViews(events,slices){
 const views=new Map();
 for(const event of events.filter(e=>e.event_name==='resource_opened'||e.event_name==='route_viewed'||e.event_name==='city_profile_opened')){
  const id=event.view_id||event.event_id;
  if(!views.has(id))views.set(id,{view_id:id,resource_id:event.context?.resource_id,topic_id:event.context?.topic_id,active_ms:0,reviewed:false,saved:false,source:false});
 }
 for(const slice of slices.filter(s=>s.properties.kind==='active_estimate'||s.properties.kind==='external_viewer_visible')){
  const id=slice.view_id;
  if(!views.has(id))views.set(id,{view_id:id,resource_id:slice.context?.resource_id,topic_id:slice.context?.topic_id,active_ms:0,reviewed:false,saved:false,source:false});
  const view=views.get(id);
  view.active_ms+=Math.max(0,Date.parse(slice.ended_at)-Date.parse(slice.started_at));
  if(slice.properties.kind==='external_viewer_visible')view.source=true;
 }
 for(const event of events){
  const view=views.get(event.view_id);
  if(!view)continue;
  if(event.event_name==='resource_save_changed'&&event.properties?.saved)view.saved=true;
  if(event.event_name==='source_link_opened'||event.event_name==='external_link_opened')view.source=true;
  if(event.event_name==='resource_reviewed')view.reviewed=true;
 }
 return [...views.values()].map(v=>({...v,meaningful:v.active_ms>=TRACKING.meaningfulViewMs||v.reviewed||v.saved||v.source}));
}

function meaningfulCities(events,slices){
 const opened=events.filter(e=>e.event_name==='city_profile_opened');
 const out=[];
 for(const event of opened){
  const city=event.context?.city_id||event.properties?.city_id;
  if(!city||out.includes(city))continue;
  const active=slices.filter(s=>s.properties.kind==='active_estimate'&&s.context?.city_id===city).reduce((n,s)=>n+Math.max(0,Date.parse(s.ended_at)-Date.parse(s.started_at)),0);
  const deliberate=events.some(e=>(e.event_name==='resource_save_changed'||e.event_name==='comparison_item_changed')&&(e.context?.city_id===city||e.properties?.city_id===city));
  if(active>=TRACKING.cityMeaningfulMs||deliberate)out.push(city);
 }
 return out;
}

function comparedCities(events){
 const ids=new Set();
 for(const event of events.filter(e=>e.event_name==='comparison_viewed'||e.event_name==='comparison_item_changed')){
  const cities=event.properties?.city_ids||[];
  if(cities.length<2)continue;
  for(const id of cities)ids.add(id);
 }
 return [...ids];
}

function progressOutcomes(events){
 const seen=new Set();
 const out=[];
 for(const event of events){
  let kind='';
  let object='';
  if(event.event_name==='resource_save_changed'&&event.properties?.saved){kind='save';object=event.properties.resource_id||event.context?.resource_id}
  else if(event.event_name==='comparison_viewed'&&(event.properties?.city_ids||[]).length>=2){kind='compare';object=(event.properties.city_ids||[]).slice().sort().join('|')}
  else if(event.event_name==='knowledge_page_opened'){kind='learn';object=event.properties?.page_id||event.context?.resource_id}
  if(!kind||!object)continue;
  const key=kind+':'+object;
  if(seen.has(key))continue;
  seen.add(key);
  out.push({kind,object,at:event.occurred_at||event.received_at,label:outcomeLabel(kind,object)});
 }
 return out;
}

function outcomeLabel(kind,object){
 const pretty=String(object||'')
  .replace(/^city:[^:]+:/,'thành phố ')
  .replace(/^section:[^:]+:([^:]+):living$/,'Cuộc sống tại $1')
  .replace(/^section:[^:]+:([^:]+):english$/,'Tiếng Anh tại $1')
  .replace(/^section:[^:]+:([^:]+):education$/,'Học tập tại $1')
  .replace(/^section:[^:]+:([^:]+):career$/,'Nghề nghiệp tại $1')
  .replace(/^section:[^:]+:([^:]+):finance$/,'Chi phí sinh hoạt tại $1')
  .replace(/^housing:[^:]+:/,'Nhà ở tại ')
  .replace(/^cars:[^:]+:/,'Xe tại ')
  .replace(/^school:/,'trường ')
  .replace(/^resource:/,'tài liệu ')
  .replace(/^article:/,'bài ');
 if(kind==='save')return 'Đã lưu '+pretty;
 if(kind==='compare')return 'Đã so sánh thành phố';
 if(kind==='learn')return 'Đã mở '+pretty;
 return pretty;
}

function topicAllocation(slices){
 const by=new Map();
 for(const slice of slices.filter(s=>s.properties.kind==='active_estimate')){
  const id=slice.context?.topic_id||'discovery';
  const ms=Math.max(0,Date.parse(slice.ended_at)-Date.parse(slice.started_at));
  by.set(id,(by.get(id)||0)+ms);
 }
 const total=[...by.values()].reduce((a,b)=>a+b,0);
 return [...by.entries()].map(([id,ms])=>({id,name:(TOPICS[id]||TOPICS.discovery).name,minutes:minutes(ms),share:ratio(ms,total)})).sort((a,b)=>b.minutes-a.minutes);
}

function pillarView(events,meaningful,outcomes){
 return PILLARS.map(pillar=>{
  const topics=Object.values(TOPICS).filter(t=>t.pillar===pillar.id).map(t=>t.id);
  const explored=meaningful.filter(v=>topics.includes(v.topic_id)).length;
  const prepared=outcomes.filter(o=>pillarTopicMatch(pillar.id,o.object)).length;
  return {...pillar,explored,prepared,next:explored?'Tiếp tục xem nguồn đã mở':'Chưa ghi nhận khám phá trong kỳ'};
 });
}

function pillarTopicMatch(pillar,object=''){
 if(pillar===1)return /housing|living|grocery/.test(object);
 if(pillar===2)return /career|jobs|finance/.test(object);
 if(pillar===3)return /cars|commute/.test(object);
 if(pillar===4)return /english|education|school|esl/.test(object);
 if(pillar===5)return /health/.test(object);
 return false;
}

function routeCounts(events){
 const map=new Map();
 for(const event of events.filter(e=>e.event_name==='route_viewed')){
  const id=event.context?.route_id||'home';
  map.set(id,(map.get(id)||0)+1);
 }
 return [...map.entries()].map(([id,count])=>({id,count})).sort((a,b)=>b.count-a.count);
}

export function formatMetric(value,suffix=''){
 if(value==null)return 'Chưa đủ dữ liệu';
 return String(value)+suffix;
}
