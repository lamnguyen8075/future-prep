import {readFile, writeFile} from 'node:fs/promises';
import {cityJobs, jobSources} from '../src/city-jobs.js';

const files=[
 '/tmp/hello-jobs/board-jobs.json',
 '/tmp/hello-jobs/indeed-tx-tn.json',
 '/tmp/hello-jobs/indeed-carolinas.json',
 '/tmp/hello-jobs/indeed-ga-ca.json',
 '/tmp/hello-jobs/linkedin-jobs.json',
 '/tmp/hello-jobs/expand-jobs.json'
];
const bls={
 labor:['$18.38/giờ','https://www.bls.gov/ooh/transportation-and-material-moving/hand-laborers-and-material-movers.htm'],
 cashier:['$15.81/giờ','https://www.bls.gov/ooh/sales/cashiers.htm'],
 cleaner:['$17.71/giờ','https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm'],
 delivery:['$21.13/giờ','https://www.bls.gov/ooh/transportation-and-material-moving/delivery-truck-drivers-and-driver-sales-workers.htm'],
 library:['$17.74/giờ','https://www.bls.gov/ooh/education-training-and-library/library-technicians-and-assistants.htm'],
 admin:['$23.23/giờ','https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm'],
 mechanic:['$24.34/giờ','https://www.bls.gov/ooh/installation-maintenance-and-repair/automotive-service-technicians-and-mechanics.htm'],
 hvac:['$29.33/giờ','https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm'],
 maint:['$23.84/giờ','https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm']
};
const hard=/mechanic|technician|hvac|electrician|maintenance tech|automotive tech|thợ máy|kỹ thuật viên|điện lạnh|thợ điện|cnc|bảo trì|plumber|welder|diesel|appliance/i;
const medium=/librar|administ|secretary|receptionist|office clerk|office assistant|office manager|media assistant|media center|media aide|school clerk|instructional aide|support coordinator|front desk|customer service|data entry|records clerk|thư viện|thủ thư|hành chính|thư ký|lễ tân/i;
function levelOf(job){
 const title=job.title||'';
 if(hard.test(title))return 'hard';
 if(medium.test(title))return 'medium';
 return 'easy';
}
function estimate(job){
 const title=(job.title||'').toLowerCase();
 const blob=`${job.title} ${job.description}`.toLowerCase();
 const pick=text=>{
  if(/hvac|air condition|điện lạnh/.test(text))return bls.hvac;
  if(/mechanic|automotive|thợ máy|auto care/.test(text))return bls.mechanic;
  if(/maintenance tech|bảo trì/.test(text))return bls.maint;
  if(/librar|media assistant|media center|media aide|thư viện/.test(text))return bls.library;
  if(/cashier|thu ngân|guest advocate/.test(text))return bls.cashier;
  if(/clean|janitor|custod|housekeep|vệ sinh/.test(text))return bls.cleaner;
  if(/deliver|courier|giao hàng/.test(text))return bls.delivery;
  if(/admin|secretary|receptionist|office clerk|school clerk/.test(text))return bls.admin;
  return null;
 };
 return pick(title)||pick(blob)||bls.labor;
}
function near(name, location, title, url=''){
 const blob=`${location} ${title}`.toLowerCase();
 const city=name.toLowerCase();
 if(blob.includes(city)||blob.includes(city.replace(/-/g,' ')))return true;
 const aliases={
  'Winston-Salem':['winston salem','winstonsalem'],
  'San Jose':['san josé','willow glen','cambrian'],
  'Fort Worth':['ft worth','ft. worth'],
  'High Point':['highpoint'],
  'San Antonio':['bexar county'],
  'Columbia':['richland, sc','university of south carolina']
 };
 if((aliases[name]||[]).some(a=>blob.includes(a)))return true;
 const loc=(location||'').toLowerCase();
 const others=['houston','dallas','fort worth','austin','san antonio','charlotte','greensboro','high point','raleigh','durham','winston-salem','greenville','spartanburg','rock hill','columbia','charleston','atlanta','lawrenceville','duluth','norcross','gainesville','savannah','westminster','garden grove','san jose','sacramento','fresno','nashville','chattanooga','memphis'];
 const vague=!loc.trim()||/metro|area|county|^\d|\/|remote/i.test(loc);
 if(vague || loc.includes(city) || (aliases[name]||[]).some(a=>loc.includes(a)))return true;
 const states={Houston:'tx','Dallas':'tx','Fort Worth':'tx',Austin:'tx','San Antonio':'tx',Charlotte:'nc',Greensboro:'nc','High Point':'nc',Raleigh:'nc',Durham:'nc','Winston-Salem':'nc',Greenville:'sc',Spartanburg:'sc','Rock Hill':'sc',Columbia:'sc',Charleston:'sc',Atlanta:'ga',Lawrenceville:'ga',Duluth:'ga',Norcross:'ga',Gainesville:'ga',Savannah:'ga',Westminster:'ca','Garden Grove':'ca','San Jose':'ca',Sacramento:'ca',Fresno:'ca',Nashville:'tn',Chattanooga:'tn',Memphis:'tn'};
 const st=states[name];
 if(st && new RegExp('\\b'+st+'\\b').test(loc))return true;
 if(others.some(c=>c!==city&&loc.includes(c)))return false;
 const slug=city.replace(/ /g,'-');
 return !/indeed\.com\/jobs\?/.test(url) && (url||'').toLowerCase().includes(slug);
}
function skipJob(job){
 const blob=`${job.title} ${job.company||''} ${job.description||''}`;
 if(/student worker|student administrative|graduate student|music library assistant \(student\)|college work study/i.test(blob))return true;
 if(/instructor|teacher|branch manager|\bremote\b|work from home/i.test(job.title||''))return true;
 if(/ace hardware camp bowie/i.test(job.title||'')&&/swimming pool/i.test(job.company||''))return true;
 if(/\$1 an hour/i.test(job.pay||''))return true;
 if(/housekeep/i.test(job.title||'')&&/\$100,000 a year/i.test(job.pay||''))return true;
 if(/Kinh doanh nhỏ|Small business|own business/i.test(blob))return true;
 if(/phoenix area/i.test(blob))return true;
 return false;
}
function postedPay(job){
 const pay=String(job.pay||'').trim();
 const desc=String(job.description||'');
 const bonusOnly=/sign(?:ing|[- ]on) bonus/i.test(desc)&&/\$/.test(pay)&&!/hour|year|week|month|giờ/i.test(pay);
 const bare=pay.match(/^\$\s?(\d{1,2}(?:\.\d+)?)\s*$/);
 if(bare && Number(bare[1])<12)return '';
 if(/\$/.test(pay)&&!bonusOnly)return pay;
 const wage=desc.match(/\$\s?\d[\d,]*(?:\.\d+)?(?:\s*[-–to]+\s*\$?\s?\d[\d,]*(?:\.\d+)?)?\s*(?:an hour|\/hour|per hour|a year|\/year|a week)/i);
 if(wage&&!/sign(?:ing|[- ]on) bonus/i.test(desc.slice(Math.max(0, desc.indexOf(wage[0])-24), desc.indexOf(wage[0])+wage[0].length+24))&&!/per repair|per diagnosis/i.test(desc))return wage[0];
 if(/discuss/i.test(pay))return 'sẽ bàn khi phỏng vấn';
 return '';
}
function vi(job){
 const pay=job.pay?` Lương ghi trên tin: ${job.pay}.`:'';
 const company=job.company?` Nơi tuyển: ${job.company}.`:'';
 const day=job.retrieved==='2026-12-28'?'28/12/2026':'27/12/2026';
 return `Tin ${job.source} lấy ngày ${day}.${company} Địa điểm: ${job.location}.${pay} Mô tả gốc: ${String(job.description||'').replace(/\s+/g,' ').slice(0,420)}`;
}
const packs=structuredClone(cityJobs);
for(const places of Object.values(packs)){
 for(const place of places){
  for(const job of place.jobs){
   if(job.level!=='easy'&&job.level!=='medium'&&job.level!=='hard')job.level=levelOf(job);
  }
 }
}
let added=0;
for(const file of files){
 let data;
 try{data=JSON.parse(await readFile(file,'utf8'));}
 catch{continue;}
 for(const place of data.places||[]){
  const key=Object.keys(packs).find(k=>packs[k].some(p=>p.name===place.name));
  if(!key)continue;
  const target=packs[key].find(p=>p.name===place.name);
  const seen=new Set(target.jobs.flatMap(job=>[job.url, job.url+'|'+(job.title||'')+'|'+(job.company||'')]));
  for(const raw of place.jobs||[]){
   const key=raw.url+'|'+(raw.title||'')+'|'+(raw.company||'');
   if(!raw.url||!raw.title||!raw.description||seen.has(key)||seen.has(raw.url)&&!/indeed\.com\/jobs\?/.test(raw.url))continue;
   if(!near(place.name, raw.location||'', raw.title, raw.url||''))continue;
   if(skipJob(raw))continue;
   if(/surrogat|gift of life|egg donor/i.test(raw.title+raw.description))continue;
   const pay=postedPay(raw);
   const est=!pay||pay==='sẽ bàn khi phỏng vấn'?estimate(raw):null;
   const retrieved=file.includes('expand-jobs')?'2026-12-28':'2026-12-27';
   target.jobs.push({
    level:raw.level==='easy'||raw.level==='medium'||raw.level==='hard'?raw.level:levelOf(raw),
    title:raw.title,
    company:raw.company||'',
    location:raw.location||`${place.name}, ${place.state}`,
    salaryLabel:pay&&pay!=='sẽ bàn khi phỏng vấn'?`Lương đăng tuyển: ${pay}`:pay==='sẽ bàn khi phỏng vấn'?`Lương đăng tuyển: sẽ bàn khi phỏng vấn`:`Ước tính BLS: ${est[0]}`,
    salaryKind:pay&&pay!=='sẽ bàn khi phỏng vấn'?'posted':pay==='sẽ bàn khi phỏng vấn'?'posted':'estimate',
    description:vi({...raw,pay,retrieved}),
    source:raw.source,
    sourceLabel:raw.source,
    url:raw.url,
    blsUrl:est?est[1]:null
   });
   seen.add(key);
   if(!/indeed\.com\/jobs\?/.test(raw.url))seen.add(raw.url);
   added++;
  }
 }
}
function bucket(title=''){
 const t=String(title).toLowerCase();
 const rules=[
  ['cashier',/cashier|thu ngân/],
  ['cleaner',/clean|janitor|custod|housekeep|vệ sinh/],
  ['stocker',/stock|grocery|shelf/],
  ['warehouse',/warehouse|kho|forklift|package handler|material handler/],
  ['delivery',/deliver|driver|courier|giao hàng/],
  ['food',/cook|dishwasher|food service|kitchen|server|barista/],
  ['retail',/retail|sales associate|team member|crew/],
  ['library',/librar|thư viện|media center|media assistant/],
  ['admin',/administ|hành chính|office assistant|office clerk|staff assistant/],
  ['reception',/receptionist|front desk|lễ tân/],
  ['secretary',/secretary|thư ký/],
  ['customer',/customer service/],
  ['mechanic',/mechanic|thợ máy|automotive tech|auto tech/],
  ['hvac',/hvac|điện lạnh/],
  ['maint',/maintenance|bảo trì|facilit/],
  ['electric',/electric|thợ điện|plumb|weld|cnc|diesel|appliance/]
 ];
 for(const [name,pat] of rules)if(pat.test(t))return name;
 return t.split(/\s+/).slice(0,3).join(' ')||'other';
}
function diversify(jobs, n=20){
 if(jobs.length<=n)return jobs;
 const groups=new Map();
 for(const job of jobs){
  const key=bucket(job.title);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(job);
 }
 const out=[];
 while(out.length<n){
  let added=false;
  for(const list of groups.values()){
   if(!list.length)continue;
   out.push(list.shift());
   added=true;
   if(out.length>=n)break;
  }
  if(!added)break;
 }
 return out;
}
for(const places of Object.values(packs)){
 for(const place of places){
  const grouped={easy:[],medium:[],hard:[]};
  for(const job of place.jobs){
   if(/cook|cashier|housekeep|janitor|warehouse|stocker|dishwasher/i.test(job.title||'') && !/mechanic|hvac|technician|electrician/i.test(job.title||'')) job.level='easy';
   grouped[job.level||levelOf(job)].push(job);
  }
  place.jobs=['easy','medium','hard'].flatMap(level=>diversify(grouped[level],20));
 }
}
const sources=[
 {label:'Indeed việc làm',url:'https://www.indeed.com/'},
 ...jobSources.filter(s=>s.url!=='https://www.indeed.com/')
];
const body=`/** City-level public job postings with salary and descriptions. Retrieved 2026-12-28. */
export const retrieved='2026-12-28';
export const jobSources=${JSON.stringify(sources,null,2)};
export const cityJobs=${JSON.stringify(packs,null,2)};
export function jobsFor(state,catalogCity){return cityJobs[state+':'+catalogCity]||null}
export function jobCount(state,catalogCity){const pack=jobsFor(state,catalogCity)||[];return pack.reduce((n,city)=>n+city.jobs.length,0)}
const hardJob=/mechanic|thợ máy|technician|kỹ thuật viên|hvac|điện lạnh|electrician|thợ điện|cnc|plumber|thợ ống|bảo trì|maintenance/i;
const mediumJob=/librar|thư viện|thủ thư|administ|hành chính|secretary|thư ký|receptionist|lễ tân|office clerk|office assistant|office manager|nhân viên văn phòng|archives|lưu trữ|school clerk|media assistant|media center|media aide|instructional aide|support coordinator|front desk|customer service|data entry|records clerk/i;
export function jobLevel(job){
 if(job.level==='easy'||job.level==='medium'||job.level==='hard')return job.level;
 const title=job.title||'';
 if(hardJob.test(title))return 'hard';
 if(mediumJob.test(title))return 'medium';
 return 'easy';
}
const indeedLoc={Houston:'Houston, TX',Dallas:'Dallas, TX','Fort Worth':'Fort Worth, TX',Austin:'Austin, TX','San Antonio':'San Antonio, TX',Charlotte:'Charlotte, NC',Greensboro:'Greensboro, NC','High Point':'High Point, NC',Raleigh:'Raleigh, NC',Durham:'Durham, NC','Winston-Salem':'Winston-Salem, NC',Greenville:'Greenville, SC',Spartanburg:'Spartanburg, SC','Rock Hill':'Rock Hill, SC',Columbia:'Columbia, SC',Charleston:'Charleston, SC',Atlanta:'Atlanta, GA',Lawrenceville:'Lawrenceville, GA',Duluth:'Duluth, GA',Norcross:'Norcross, GA',Gainesville:'Gainesville, GA',Savannah:'Savannah, GA',Westminster:'Westminster, CA','Garden Grove':'Garden Grove, CA','San Jose':'San Jose, CA',Sacramento:'Sacramento, CA',Fresno:'Fresno, CA',Nashville:'Nashville, TN',Chattanooga:'Chattanooga, TN',Memphis:'Memphis, TN'};
const craigslistArea={Houston:'houston',Dallas:'dallas','Fort Worth':'dallas',Austin:'austin','San Antonio':'sanantonio',Charlotte:'charlotte',Greensboro:'greensboro','High Point':'greensboro',Raleigh:'raleigh',Durham:'raleigh','Winston-Salem':'winstonsalem',Greenville:'greenville',Spartanburg:'greenville','Rock Hill':'charlotte',Columbia:'columbia',Charleston:'charleston',Atlanta:'atlanta',Lawrenceville:'atlanta',Duluth:'atlanta',Norcross:'atlanta',Gainesville:'atlanta',Savannah:'savannah',Westminster:'orangecounty','Garden Grove':'orangecounty','San Jose':'sfbay',Sacramento:'sacramento',Fresno:'fresno',Nashville:'nashville',Chattanooga:'chattanooga',Memphis:'memphis'};
export function jobSearchLinks(place){
 const loc=indeedLoc[place.name]|| (place.name+', '+place.state);
 const area=craigslistArea[place.name]||'';
 const q=encodeURIComponent(place.name+(place.state?', '+place.state:''));
 return [
  {label:'Indeed · '+place.name,url:'https://www.indeed.com/jobs?q=&l='+encodeURIComponent(loc)},
  {label:'LinkedIn · '+place.name,url:'https://www.linkedin.com/jobs/search/?location='+q},
  {label:'Craigslist · '+place.name,url:area?'https://www.craigslist.org/search/area/'+area+'?cat=jjj':'https://www.craigslist.org/about/sites'}
 ];
}
`;
await writeFile(new URL('../src/city-jobs.js',import.meta.url),body);
const counts={};
for(const places of Object.values(packs)){
 for(const place of places){
  for(const job of place.jobs)counts[job.level]=(counts[job.level]||0)+1;
 }
}
console.log('added',added,'levels',counts);
