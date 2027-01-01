import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat,writeFile} from 'node:fs/promises';
import {createServer} from './server.mjs';
import {states,cities,questionOptions,resolveCatalogCity} from '../src/catalog.js';
import {cityFacts,citySources} from '../src/city-facts.js';
import {cityIntro} from '../src/city-intros.js';
import {citySchools,schoolCounts} from '../src/city-schools.js';
import {programsForSchool} from '../src/aid-programs.js';
import {articles} from '../src/articles.js';
import {cityHousing,housingFor,housingSources} from '../src/city-housing.js';
import {crimeGrades,crimeFor} from '../src/crimegrade.js';
import {cityLife,lifeFor,foodPlan,vietMeal,carOwnership,carBudget,familyTransport,electricFor,familyFour,healthFor} from '../src/city-life.js';
import {salesTaxFor,depositFor,grossNeeded,taxOnGross} from '../src/finance-tax.js';
import {cityJobs,jobsFor,jobSources,jobCount,jobLevel,jobSearchLinks} from '../src/city-jobs.js';
import {careerLevels,careerPathSources} from '../src/career-paths.js';
import {cityEnglish,englishFor,onlinePrograms,englishSources} from '../src/city-english.js';
import {artwork,iconArt,stateArt,cityArt} from '../src/assets.js';
import {displayTitle,displayName} from '../src/components.js';
import {cityPhotos,statePhotos} from '../src/place-photos.js';
import {locations} from '../src/map/cities.js';
import {geometry} from '../src/map/model.js';
const base=new URL('../public/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('assets/manifest.json',base),'utf8'));
test('display titles keep mixed-case names and soften all-caps crawled listings',()=>{
 assert.equal(displayTitle('Nhân viên lưu trữ thời vụ'),'Nhân viên lưu trữ thời vụ');
 assert.equal(displayTitle('CASHIER (FULL TIME)'),'Cashier (full time)');
 assert.equal(displayTitle('🚨🚨🚨BẮT ĐẦU LÀM VIỆC TẠI KHO HÀNG NGAY HÔM NAY — $15/GIỜ'),'🚨🚨🚨Bắt đầu làm việc tại kho hàng ngay hôm nay — $15/giờ');
 assert.equal(displayTitle('2011 Subaru outback'),'2011 Subaru outback');
 assert.equal(displayTitle('❄️ LICENSED HVAC TECHNICIAN WANTED 🔧'),'❄️ Licensed hvac technician wanted 🔧');
 assert.equal(displayTitle('ĐANG TUYỂN DỤNG! Nhân viên kho hàng/Lái xe nâng | $16–$22/giờ | Houston'),'Đang tuyển dụng! Nhân viên kho hàng/Lái xe nâng | $16–$22/giờ | Houston');
 assert.equal(displayTitle('HVAC Service Technician II'),'HVAC Service Technician II');
 assert.equal(displayName('ALDINE H S'),'Aldine H S');
 assert.equal(displayName('ALDINE ISD'),'Aldine ISD');
 assert.equal(displayName('SOUTH POINT APARTMENTS'),'South Point Apartments');
 assert.equal(displayName('CARVER H S FOR APPLIED TECH/ENGINEERING/ARTS'),'Carver H S for Applied Tech/Engineering/Arts');
 assert.equal(displayName('Houston Community College'),'Houston Community College');
});
test('catalog city lookup keeps San Jose in California',()=>{
 assert.deepEqual(resolveCatalogCity('CA','San Jose'),{name:'San Jose',state:'CA',slug:'san-jose'});
 assert.deepEqual(resolveCatalogCity('CO','San Jose'),{name:'San Jose',state:'CA',slug:'san-jose'});
 assert.deepEqual(resolveCatalogCity('TX','San Jose'),{name:'San Jose',state:'CA',slug:'san-jose'});
 assert.equal(resolveCatalogCity('CO','Denver'),null);
});
test('sourced city facts, schools and topic articles cover the catalog',()=>{
 assert.equal(Object.keys(cityFacts).length,30);
 assert.equal(Object.keys(citySchools).length,30);
 assert.equal(Object.keys(articles).length,21);
 assert.equal(articles['Kinh doanh nhỏ'],undefined);
 for(const city of cities){
  const fact=cityFacts[city.state+':'+city.name];
  const pack=citySchools[city.state+':'+city.name];
  const counts=schoolCounts(city.state,city.name);
  assert.ok(fact,city.name);assert.ok(fact.housing&&fact.income&&fact.weather);assert.ok(citySources(fact).every(s=>/^https:\/\//.test(s.url)));
  const intro=cityIntro(city.state,city.name);assert.ok(intro&&intro.region&&intro.text,city.name);assert.ok(intro.text.length<220,city.name);
  assert.ok(pack,city.name);assert.ok(counts.high>0,city.name);assert.ok(counts.community+counts.university+counts.vocational>0,city.name);
  for(const school of [...pack.high,...pack.community,...pack.university,...pack.vocational]){assert.ok(school.id&&school.name);}
  const college=pack.community[0]||pack.university[0];
  assert.ok(programsForSchool(city.state,'community',college).some(p=>p.id==='fafsa'));
 }
 for(const article of Object.values(articles)){assert.ok(article.sources.length);assert.ok(article.sources.every(s=>/^https:\/\//.test(s.url)));}
});
test('city housing covers catalog places with city-level aid, listings and CrimeGrade',()=>{
 assert.equal(Object.keys(cityHousing).length,30);
 assert.ok(housingSources.every(s=>/^https:\/\//.test(s.url)));
 assert.ok(housingSources.some(s=>s.url==='https://crimegrade.org/'));
 assert.deepEqual(housingFor('TX','Dallas–Fort Worth').map(c=>c.name),['Dallas','Fort Worth']);
 assert.deepEqual(housingFor('GA','Atlanta–Gwinnett County').map(c=>c.name),['Atlanta','Lawrenceville','Duluth','Norcross']);
 assert.deepEqual(housingFor('CA','Westminster–Garden Grove').map(c=>c.name),['Westminster','Garden Grove']);
 for(const city of cities){
  const pack=housingFor(city.state,city.name);
  assert.ok(pack&&pack.length,city.name);
  for(const place of pack){
   const crime=crimeFor(place.state,place.name);
   assert.ok(place.assistance.length,place.name);
   assert.ok(place.assistance.every(p=>/^https:\/\//.test(p.url)&&p.phone));
   assert.ok(crime&&crime.grade&&crime.url.startsWith('https://crimegrade.org/safest-places-in-'));
   assert.ok(crime.mapImage.startsWith('https://images.crimegrade.org/'));
   assert.ok(/^https:\/\//.test(place.zillowUrl)&&/^https:\/\//.test(place.redfinUrl));
   const prices=place.listings.map(listing=>listing.price);
   assert.deepEqual(prices,[...prices].sort((a,b)=>a-b),place.name);
   for(const listing of place.listings){
    assert.ok(listing.beds>=2,listing.address);
    assert.ok(listing.price<2000,listing.address);
    assert.equal(listing.city,place.name);
    assert.ok(/^https:\/\//.test(listing.url));
   }
  }
 }
 assert.ok(housingFor('CA','San Jose')[0].listings.length>=10);
 assert.equal(housingFor('CA','Westminster–Garden Grove')[0].listings.length,0);
 assert.ok(housingFor('CA','Westminster–Garden Grove')[1].listings.length>0);
 assert.ok(housingFor('TX','Houston')[0].listings.length>=10);
 for(const city of cities){
  for(const place of housingFor(city.state,city.name)){
   if(place.name==='Westminster'||place.name==='Garden Grove')continue;
   assert.ok(place.listings.length>=10,place.name+' listings '+place.listings.length);
  }
 }
 assert.ok(housingFor('TX','Houston')[0].listings.some(listing=>listing.beds>2));
 assert.equal(crimeFor('TX','Houston').cityGrade,'C-');
 assert.equal(crimeGrades['ZIP:77007'].url,'https://crimegrade.org/safest-places-in-77007/');
});
test('city life snapshots cover weather, grocery, commute, health and utilities',()=>{
 assert.equal(Object.keys(cityLife).length,30);
 assert.equal(foodPlan.monthly,1468.6);
 assert.equal(vietMeal.dinner,13.05);
 assert.equal(vietMeal.weekly,270.15);
 assert.equal(vietMeal.monthly,1171);
 assert.equal(vietMeal.annual,14048);
 assert.equal(vietMeal.basket,245.59);
 assert.equal(carOwnership.annual,12863);
 assert.equal(carOwnership.monthly,1071.92);
 assert.equal(familyTransport.gasolineAnnual,3597);
 assert.equal(familyTransport.insuranceAnnual,2742);
 assert.equal(carOwnership.maintenanceAnnual,1755);
 assert.equal(carOwnership.annual-carOwnership.maintenanceAnnual,11108);
 assert.equal(carBudget.newPayment,773);
 assert.equal(carBudget.usedPayment,551);
 assert.equal(carBudget.fuelAnnual,2598);
 assert.equal(carBudget.newInsuranceAnnual,2098);
 assert.equal(carBudget.usedInsuranceAnnual,2496);
 for(const city of cities){
  const pack=lifeFor(city.state,city.name);
  assert.ok(pack,city.name);
  assert.ok(pack.weather.currentF!=null&&pack.weather.springF&&pack.weather.summerF&&pack.weather.autumnF&&pack.weather.winterF,city.name);
  assert.ok(pack.groceries.length>0,city.name);
  assert.ok(pack.groceries.every(s=>s.name&&/^https?:\/\//.test(s.url)),city.name);
  assert.ok(pack.transit.length&&pack.transit.every(s=>s.name&&s.fare&&/^https:\/\//.test(s.url)),city.name);
  assert.equal(pack.cars.length,12,city.name);
  assert.ok(pack.cars.every(c=>c.price>=500&&c.thumbnail&&/^https:\/\//.test(c.url)),city.name);
  assert.ok(electricFor(city.state).billMonth>0,city.state);
 }
 assert.ok(lifeFor('TX','Houston').groceries.length>=100);
 assert.equal(lifeFor('TN','Memphis').weather.summerF,81.6);
 for(const city of cities){
  const programs=healthFor(city.state);
  assert.ok(programs.length>=8,city.state);
  assert.ok(programs.every(p=>p.title&&p.requirement&&/^https:\/\//.test(p.url)),city.state);
 }
 assert.equal(healthFor('CA')[0].title,'Covered California');
 assert.equal(healthFor('GA')[0].title,'Georgia Access');
 assert.equal(healthFor('TX')[0].title,'Trang bảo hiểm y tế liên bang');
 assert.equal(familyFour.healthcareMonthly,607);
 assert.equal(familyFour.healthcareAnnual,7284);
 assert.equal(familyFour.phoneAnnual,1878);
 assert.equal(familyFour.apparelAnnual,2816);
 assert.equal(familyFour.furnishingsAnnual,2749);
 assert.equal(salesTaxFor('Houston').rate,0.0825);
 assert.equal(salesTaxFor('Charlotte').foodRate,0.02);
 assert.equal(depositFor('CA').months,1);
 assert.equal(depositFor('TX').months,null);
 assert.ok(grossNeeded('TX',60000)>60000);
 assert.ok(taxOnGross('CA',80000)>taxOnGross('TX',80000));
});
test('city jobs cover split catalog places with salary, description and source links',()=>{
 assert.equal(Object.keys(cityJobs).length,30);
 assert.ok(jobSources.every(s=>/^https:\/\//.test(s.url)));
 assert.deepEqual(careerLevels.map(l=>l.id),['easy','medium','hard']);
 assert.ok(careerPathSources.every(s=>/^https:\/\//.test(s.url)));
 assert.ok(careerLevels[0].jobs.some(j=>/Thu ngân/.test(j.title)));
 assert.ok(careerLevels[1].jobs.some(j=>/thư viện/i.test(j.title)));
 assert.ok(careerLevels[2].jobs.some(j=>/thợ máy|HVAC/i.test(j.title)));
 assert.deepEqual(jobsFor('TX','Dallas–Fort Worth').map(c=>c.name),['Dallas','Fort Worth']);
 assert.deepEqual(jobsFor('NC','Greensboro–High Point').map(c=>c.name),['Greensboro','High Point']);
 assert.deepEqual(jobsFor('NC','Raleigh–Durham').map(c=>c.name),['Raleigh','Durham']);
 assert.deepEqual(jobsFor('SC','Greenville–Spartanburg').map(c=>c.name),['Greenville','Spartanburg']);
 assert.deepEqual(jobsFor('GA','Atlanta–Gwinnett County').map(c=>c.name),['Atlanta','Lawrenceville','Duluth','Norcross']);
 assert.deepEqual(jobsFor('CA','Westminster–Garden Grove').map(c=>c.name),['Westminster','Garden Grove']);
 for(const city of cities){
  const pack=jobsFor(city.state,city.name);
  assert.ok(pack&&pack.length,city.name);
  assert.ok(jobCount(city.state,city.name)>0,city.name);
  for(const place of pack){
   assert.ok(place.jobs.length,place.name);
   const levels=new Set(place.jobs.map(jobLevel));
   assert.ok(levels.has('easy')&&levels.has('medium')&&levels.has('hard'),place.name);
   for(const level of ['easy','medium','hard']){
    assert.ok(place.jobs.filter(job=>jobLevel(job)===level).length>=12,place.name+' '+level);
   }
   assert.ok(place.jobs.some(job=>job.source==='Indeed'||job.source==='LinkedIn'||job.source==='Craigslist'),place.name);
   assert.ok(jobSearchLinks(place).every(s=>/^https:\/\//.test(s.url)&&/Indeed|LinkedIn|Craigslist/.test(s.label)),place.name);
   for(const job of place.jobs){
    assert.ok(job.title&&job.description&&job.salaryLabel&&job.location,job.title);
    assert.ok(/^https:\/\//.test(job.url),job.url);
    assert.match(job.salaryLabel,/Lương đăng tuyển|Ước tính BLS/);
    assert.match(job.description,/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i);
    assert.match(jobLevel(job),/easy|medium|hard/);
    assert.doesNotMatch(job.title+job.description+job.salaryLabel,/Kinh doanh nhỏ|Small business|own business/i);
   }
  }
 }
 assert.ok(jobsFor('TX','Houston')[0].jobs.length>0);
});
test('city English pages cover split catalog places with online, offline and community sources',()=>{
 assert.equal(Object.keys(cityEnglish).length,30);
 assert.ok(onlinePrograms.length>=3);
 assert.ok(englishSources.every(s=>/^https:\/\//.test(s.url)));
 assert.ok(onlinePrograms.every(p=>p.name&&p.how&&/^https:\/\//.test(p.url)));
 assert.deepEqual(englishFor('TX','Dallas–Fort Worth').map(c=>c.name),['Dallas','Fort Worth']);
 assert.deepEqual(englishFor('NC','Greensboro–High Point').map(c=>c.name),['Greensboro','High Point']);
 assert.deepEqual(englishFor('NC','Raleigh–Durham').map(c=>c.name),['Raleigh','Durham']);
 assert.deepEqual(englishFor('SC','Greenville–Spartanburg').map(c=>c.name),['Greenville','Spartanburg']);
 assert.deepEqual(englishFor('GA','Atlanta–Gwinnett County').map(c=>c.name),['Atlanta','Lawrenceville','Duluth','Norcross']);
 assert.deepEqual(englishFor('CA','Westminster–Garden Grove').map(c=>c.name),['Westminster','Garden Grove']);
 for(const city of cities){
  const pack=englishFor(city.state,city.name);
  assert.ok(pack&&pack.length,city.name);
  for(const place of pack){
   assert.ok(place.offline.length,place.name+' offline');
   assert.ok(place.community.length,place.name+' community');
   for(const item of [...place.offline,...place.community]){
    assert.ok(item.name&&item.how&&/^https:\/\//.test(item.url),item.name);
    assert.match(item.how,/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i);
   }
  }
 }
 assert.ok(englishFor('NC','Charlotte')[0].offline.some(x=>/Central Piedmont/.test(x.name)));
 assert.ok(englishFor('TX','Houston')[0].offline.some(x=>/Lone Star/.test(x.name)));
 assert.ok(englishFor('TX','Dallas–Fort Worth')[0].community.some(x=>/Jubilee/.test(x.name)));
 assert.ok(englishFor('TN','Nashville')[0].offline.some(x=>/NICE/.test(x.name)));
 assert.ok(englishFor('TN','Nashville')[0].community.some(x=>/Free English Classes/.test(x.name)));
 assert.ok(englishFor('NC','Greensboro–High Point')[0].offline.some(x=>/Reading Connections/.test(x.name)));
 assert.ok(englishFor('SC','Columbia')[0].offline.some(x=>/Richland Two/.test(x.name)));
 assert.ok(englishFor('SC','Charleston')[0].offline.some(x=>/Trident Literacy/.test(x.name)));
 assert.ok(englishFor('GA','Atlanta–Gwinnett County')[0].offline.some(x=>/Georgia Piedmont/.test(x.name)));
 assert.ok(englishFor('CA','Westminster–Garden Grove')[0].offline.some(x=>/Coastline/.test(x.name)));
 assert.ok(englishFor('CA','San Jose')[0].offline.some(x=>/Silicon Valley Adult Education/.test(x.name)));
});
test('interactive map catalog matches the nine states and 30 cities',()=>{
 assert.equal(geometry.states.length,51);
 assert.equal(locations.length,9);
 assert.deepEqual(locations.map(s=>s.code),states.map(s=>s.code));
 assert.deepEqual(locations.flatMap(s=>s.cities.map(c=>c.name)),cities.map(c=>c.name));
});
test('all primary graphics exist; nine states and 30 cities',async()=>{
 assert.equal(states.length,9);assert.equal(cities.length,30);
 for(const url of [...Object.values(artwork),...states.map(s=>stateArt(s.code)),...cities.map(c=>cityArt(c.name,c.state)),...questionOptions.map(o=>iconArt(o.icon))]){
   assert.ok((await stat(new URL(url.slice(1),base))).isFile(),url);
 }
 assert.equal(Object.keys(statePhotos).length,9);assert.equal(Object.keys(cityPhotos).length,30);
 for(const photo of [...Object.values(statePhotos),...Object.values(cityPhotos)]){assert.ok(photo.src.startsWith('/assets/photos/'));assert.ok(photo.landmark&&photo.artist&&photo.license&&/^https:\/\/commons\.wikimedia\.org\//.test(photo.page));}
});
test('manifest covers 114 valid PNG files',async()=>{
 assert.equal(manifest.length,114);
 for(const entry of manifest){const buf=await readFile(new URL('assets/'+entry.path,base));assert.equal(buf.toString('hex',0,8),'89504e470d0a1a0a');assert.equal(buf.readUInt32BE(16),entry.width);assert.equal(buf.readUInt32BE(20),entry.height);}
});
test('development server serves app, stylesheet and all images',async()=>{
 const server=createServer(undefined,{useMongo:false});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 try{
   for(const route of ['/','/version.json','/src/version-check.js','/src/app.js','/src/styles.css','/src/ui-kit/components.js','/src/ui-kit/components.css','/src/ui-kit/tokens.css','/src/ui-kit/assets/scenes/explorer-hero.png','/src/ui-kit/assets/characters/may-thinking.png','/src/catalog.js','/src/components.js','/src/assets.js','/src/place-photos.js','/src/articles.js','/src/city-facts.js','/src/city-schools.js','/src/aid-programs.js','/src/city-housing.js','/src/city-life.js','/src/city-jobs.js','/src/career-paths.js','/src/city-english.js','/src/crimegrade.js','/src/listing-thumbs.js','/src/store-logos.js','/src/analytics/client.js','/src/analytics/config.js','/src/analytics/context.js','/src/analytics/metrics.js','/src/analytics/log.js','/src/analytics/validate.js','/src/analytics/table-store.js','/src/analytics/session-place.js','/src/accounts/client.js','/src/accounts/supabase.js','/src/map/hello-america-map.js','/src/map/model.js','/src/map/cities.js','/src/map/geometry.js','/src/map/map.css','/src/map/usa-map.svg','/assets/manifest.json','/assets/icons/cart.svg','/assets/icons/car.svg',...manifest.map(x=>'/assets/'+x.path),...Object.values(statePhotos).map(p=>p.src),...Object.values(cityPhotos).map(p=>p.src)]){
    const response=await fetch(origin+route,{method:'HEAD'});assert.equal(response.status,200,route);assert.ok(Number(response.headers.get('content-length'))>0);
   }
   assert.equal((await fetch(origin+'/package.json')).status,404);
   assert.equal((await fetch(origin+'/',{method:'POST'})).status,405);
   assert.equal((await fetch(origin+'/__reload.js')).status,404);
 }finally{await new Promise(r=>server.close(r));}
});
test('dev server reloads the browser after source changes',async()=>{
 const server=createServer(undefined,{liveReload:true,useMongo:false});
 const cssPath=new URL('../src/styles.css',import.meta.url);
 const original=await readFile(cssPath,'utf8');
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port;
  const page=await fetch(origin+'/');
  const html=await page.text();
  assert.match(html,/\/__reload\.js/);
  assert.equal((await fetch(origin+'/__reload.js')).status,200);
  const stream=await fetch(origin+'/__reload');
  assert.equal(stream.headers.get('content-type'),'text/event-stream; charset=utf-8');
  const reader=stream.body.getReader();
  await reader.read();
  await writeFile(cssPath,original+'\n/* live-reload-test */\n');
  const deadline=Date.now()+3000;
  let payload='';
  while(Date.now()<deadline&&!payload.includes('"type":"css"')){
   const chunk=await Promise.race([reader.read(),new Promise(r=>setTimeout(()=>r({done:true,value:null}),400))]);
   if(chunk.value)payload+=new TextDecoder().decode(chunk.value);
  }
  assert.match(payload,/"type":"css"/);
  await reader.cancel();
 }finally{
  await writeFile(cssPath,original);
  server.closeLiveReload?.();
  server.closeAllConnections?.();
  await new Promise(r=>server.close(r));
 }
});
test('render and simulated user interaction flow',async()=>{
 const handlers={};const elements=new Map();
 const make=(id)=>({id,innerHTML:'',hidden:true,textContent:'',classList:{add(){},remove(){},toggle(){}},focus(){},showModal(){},value:''});
 const memory=()=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),clear:()=>m.clear()}};
 globalThis.localStorage=memory();
 globalThis.sessionStorage=memory();
 globalThis.localStorage.setItem('hello-america-user',JSON.stringify({id:'test-family',email:'family',name:'Gia đình',role:'family',workspace_id:'journey:test-family'}));
 globalThis.sessionStorage.setItem('hello-america-quiz-pace',JSON.stringify({pagesSinceAsk:0,lastAskAt:Date.now(),askedOnce:true}));
 globalThis.HTMLElement=class{};
 globalThis.customElements={get:()=>undefined,define(){}};
 globalThis.document={getElementById(id){if(!elements.has(id))elements.set(id,make(id));return elements.get(id)},querySelector(){return null},addEventListener(name,handler){handlers[name]=handler}};
 const hashOf=url=>{const text=String(url||'');const i=text.indexOf('#');return i>=0?text.slice(i):text};
 globalThis.location={hash:'',pathname:'/',search:''};globalThis.history={replaceState(_a,_b,url){location.hash=hashOf(url);const i=String(url).indexOf('?');location.search=i>=0?String(url).slice(i).split('#')[0]:''},pushState(_a,_b,url){location.hash=hashOf(url);const i=String(url).indexOf('?');location.search=i>=0?String(url).slice(i).split('#')[0]:''}};globalThis.window={scrollTo(){},addEventListener(){},removeEventListener(){}};globalThis.document.visibilityState='visible';globalThis.document.hasFocus=()=>true;
  const originalFetch=globalThis.fetch;globalThis.fetch=async()=>({ok:true,json:async()=>manifest});
 try{
  const {setCurrentUser}=await import('../src/accounts/client.js');
  setCurrentUser({id:'test-family',email:'family',name:'Gia đình',role:'family',workspace_id:'journey:test-family'});
  await import('../src/app.js');
  await new Promise(r=>setImmediate(r));
  const html=()=>elements.get('app').innerHTML;
  const click=(data)=>handlers.click({target:{closest(sel){return sel==='[data-nav],[data-action]'?{dataset:data}:null}}});
  assert.match(html(),/Chuẩn bị sang Mỹ/);assert.match(html(),/hello-america-map/);assert.match(html(),/brand-inline/);assert.match(html(),/wordmark-dark\.png/);assert.doesNotMatch(html(),/id="sidebar"/);assert.match(html(),/no-sidebar/);
  assert.match(html(),/Khám phá bản đồ/);assert.doesNotMatch(html(),/Bắt đầu chuẩn bị/);assert.doesNotMatch(html(),/Khám phá nước Mỹ/);
  click({action:'home-step:map'});assert.match(html(),/đã học/);assert.match(html(),/Chọn thành phố/);
  click({nav:'states'});assert.match(html(),/hello-america-map/);assert.doesNotMatch(html(),/id="sidebar"/);
  click({action:'city:CO:San Jose'});assert.match(html(),/San Jose/);assert.match(html(),/California/);assert.match(html(),/San Jose có khoảng/);assert.doesNotMatch(html(),/· Texas/);assert.equal(location.hash,'#city%3ACA%3ASan%20Jose');
  click({action:'city:NC:Charlotte'});assert.match(html(),/Giá nhà thuê trung bình/);assert.match(html(),/\$1,612\/tháng/);assert.match(html(),/Giá nhà bán trung bình/);assert.match(html(),/\$385,700/);assert.doesNotMatch(html(),/Chi phí nhà ở/);assert.doesNotMatch(html(),/Thuê trung vị/);assert.doesNotMatch(html(),/>Giao thông</);assert.doesNotMatch(html(),/ESL và học tập/);assert.doesNotMatch(html(),/>Thời tiết</);assert.doesNotMatch(html(),/Cộng đồng người Việt/);assert.match(html(),/\/assets\/photos\/cities\/charlotte\.jpg/);assert.match(html(),/Uptown Charlotte/);assert.match(html(),/kho ảnh công cộng/);assert.doesNotMatch(html(),/Minh họa tiểu bang/);assert.match(html(),/data.census.gov/);assert.match(html(),/id="sidebar"/);assert.match(html(),/Học tập/);assert.match(html(),/Năm trạm chuẩn bị tại Charlotte/);assert.match(html(),/\/ 5 trạm/);assert.match(html(),/Chi phí sinh hoạt/);assert.deepEqual([...html().matchAll(/<strong>(Cuộc sống|Tiếng Anh|Học tập|Nghề nghiệp|Chi phí sinh hoạt)<\/strong>/g)].map(m=>m[1]),['Cuộc sống','Tiếng Anh','Học tập','Nghề nghiệp','Chi phí sinh hoạt']);assert.match(html(),/city-steps/);assert.match(html(),/\/assets\/buildings\/bank\.png/);assert.match(html(),/\/assets\/buildings\/housing\.png/);assert.doesNotMatch(html(),/Không có điểm thi hay xếp hạng/);assert.doesNotMatch(html(),/city-order/);assert.doesNotMatch(html(),/ha-chapter-grid/);assert.doesNotMatch(html(),/Đường đi năm trạm/);assert.doesNotMatch(html(),/fact-ribbon/);assert.match(html(),/Bản đồ/);assert.match(html(),/Đã xem/);assert.match(html(),/Quay lại bản đồ/);assert.doesNotMatch(html(),/Đến Charlotte/);assert.doesNotMatch(html(),/>Tài chính</);assert.doesNotMatch(html(),/°F/);assert.doesNotMatch(html(),/Khám phá nước Mỹ/);assert.doesNotMatch(html(),/>Trang chủ</);
  click({action:'city:NC:Charlotte'});assert.doesNotMatch(html(),/Lưu thành phố/);assert.doesNotMatch(html(),/Thêm vào so sánh/);assert.doesNotMatch(html(),/Hành trang/);assert.doesNotMatch(html(),/class="split/);assert.doesNotMatch(html(),/Mít cùng bạn/);
  click({nav:'living'});assert.match(html(),/Về Charlotte/);assert.match(html(),/Piedmont, North Carolina/);assert.match(html(),/Giá nhà thuê trung bình/);assert.match(html(),/Giá nhà bán trung bình/);assert.match(html(),/Thời tiết/);assert.match(html(),/Đi chợ/);assert.match(html(),/Chi phí bữa ăn gia đình Việt/);assert.match(html(),/\$13.05/);assert.match(html(),/\$270.15/);assert.match(html(),/\$1,171/);assert.match(html(),/\$14,048/);assert.match(html(),/Thịt kho trứng/);assert.match(html(),/Mâm cơm gia đình/);assert.match(html(),/Giỏ đi chợ mỗi tuần/);assert.match(html(),/Di chuyển/);assert.match(html(),/Phương tiện công cộng/);assert.match(html(),/Xe cá nhân/);assert.match(html(),/Y tế và bảo hiểm/);assert.match(html(),/Nhà ở/);assert.match(html(),/1,468.60/);assert.match(html(),/Xuân/);assert.match(html(),/season-grid/);assert.match(html(),/store-logo/);assert.match(html(),/car-card/);assert.match(html(),/car-scroll/);assert.match(html(),/listing-scroll/);assert.match(html(),/transit-card/);assert.match(html(),/vehicle-card/);assert.match(html(),/new-car-box/);assert.match(html(),/used-car-box/);assert.match(html(),/fee-stack/);assert.match(html(),/car-post-card/);assert.match(html(),/°C/);assert.match(html(),/\d\.\d°C/);assert.doesNotMatch(html(),/\d,\d°C/);assert.match(html(),/Phương tiện công cộng/);assert.match(html(),/Xe cá nhân/);assert.match(html(),/Xe mới/);assert.match(html(),/Xe đã qua sử dụng/);assert.match(html(),/Trả góp mỗi tháng nếu vay mua xe/);assert.match(html(),/\$773\/tháng/);assert.match(html(),/\$551\/tháng/);assert.match(html(),/\$216.50\/tháng/);assert.match(html(),/\$174.83\/tháng/);assert.match(html(),/\$208\/tháng/);assert.match(html(),/\$1,164.33\/tháng/);assert.match(html(),/\$13,972\/năm/);assert.match(html(),/\$975.50\/tháng/);assert.match(html(),/\$11,706\/năm/);assert.match(html(),/Tổng mỗi tháng/);assert.match(html(),/Tổng mỗi năm/);assert.doesNotMatch(html(),/925.67/);assert.doesNotMatch(html(),/11,108/);assert.doesNotMatch(html(),/fee-grid/);assert.match(html(),/Tin bán xe/);assert.match(html(),/từ 2 phòng ngủ|phòng ngủ/);assert.match(html(),/Trang bảo hiểm y tế liên bang/);assert.match(html(),/NC Medicaid/);assert.match(html(),/Medicare/);assert.match(html(),/Trung tâm y tế cộng đồng/);assert.match(html(),/Mở trang chương trình/);assert.doesNotMatch(html(),/sidebar-art/);assert.doesNotMatch(html(),/class="split/);assert.doesNotMatch(html(),/Mít cùng bạn/);assert.doesNotMatch(html(),/Tạo tài khoản, khai hộ gia đình/);assert.doesNotMatch(html(),/listing-thumb/);assert.doesNotMatch(html(),/Mở Craigslist/);assert.doesNotMatch(html(),/°F/);click({action:'city:CA:Fresno'});click({nav:'living'});assert.match(html(),/Covered California/);assert.match(html(),/Medi-Cal/);click({action:'city:GA:Savannah'});click({nav:'living'});assert.match(html(),/Georgia Access/);click({action:'housing:NC:Charlotte'});assert.match(html(),/INLIVIAN/);assert.match(html(),/bảng điểm an toàn/);assert.match(html(),/từ 2 phòng ngủ/);assert.match(html(),/listing-scroll/);assert.match(html(),/Quay lại cuộc sống/);assert.doesNotMatch(html(),/listing-thumb/);click({action:'section:NC:Charlotte:living'});assert.match(html(),/Cuộc sống tại Charlotte/);
  click({action:'city:NC:Charlotte'});click({nav:'living'});assert.match(html(),/Craigslist/);assert.match(html(),/car-card/);assert.match(html(),/car-scroll/);assert.match(html(),/car-thumb/);assert.doesNotMatch(html(),/Xem tin bán xe/);assert.doesNotMatch(html(),/listing-thumb/);
  click({action:'cars:NC:Charlotte'});assert.match(html(),/car-card/);assert.match(html(),/car-scroll/);assert.match(html(),/Quay lại cuộc sống/);
  click({action:'city:NC:Charlotte'});click({nav:'career'});assert.match(html(),/Nghề nghiệp tại Charlotte/);assert.match(html(),/<h3>Dễ</);assert.match(html(),/<h3>Trung bình</);assert.match(html(),/<h3>Khó</);assert.doesNotMatch(html(),/Dễ · Easy|Trung bình · Medium|Khó · Hard/);assert.match(html(),/job-level easy/);assert.match(html(),/job-level medium/);assert.match(html(),/job-level hard/);assert.match(html(),/job-scroll/);assert.match(html(),/job-item/);assert.match(html(),/Indeed/);assert.match(html(),/LinkedIn/);assert.match(html(),/Craigslist/);assert.match(html(),/Lương đăng tuyển|Ước tính lương trung bình/);assert.match(html(),/Xem tin gốc/);assert.doesNotMatch(html(),/Ước tính BLS|mức lương BLS/);assert.doesNotMatch(html(),/job-path/);assert.doesNotMatch(html(),/job-city/);assert.doesNotMatch(html(),/Xếp việc theo Dễ, Trung bình, Khó/);assert.doesNotMatch(html(),/Kinh doanh nhỏ|Small business/);assert.doesNotMatch(html(),/Mỗi nhóm chỉ hiện vài tin/);
  const typeCss=await readFile(new URL('../src/styles.css',import.meta.url),'utf8');
  assert.match(typeCss,/Type lock/);assert.match(typeCss,/--text:1rem/);assert.match(typeCss,/--text-sm:\.875rem/);assert.match(typeCss,/\.listing-title/);assert.match(typeCss,/\.job-meta/);assert.match(typeCss,/\.job-scroll/);
  click({action:'city:TX:Dallas–Fort Worth'});click({nav:'career'});assert.match(html(),/Dallas/);assert.match(html(),/Fort Worth/);assert.match(html(),/job-level easy/);assert.match(html(),/job-level medium/);assert.match(html(),/job-level hard/);assert.doesNotMatch(html(),/job-city/);
  click({action:'city:NC:Charlotte'});click({nav:'english'});assert.match(html(),/Học tiếng Anh tại Charlotte/);assert.match(html(),/Học tiếng Anh trực tuyến/);assert.match(html(),/Học tại chỗ/);assert.match(html(),/Thư viện và trung tâm cộng đồng/);assert.match(html(),/USA Learns/);assert.match(html(),/Central Piedmont Community College/);assert.match(html(),/Charlotte Mecklenburg Library/);assert.doesNotMatch(html(),/Đọc bài đầu tiên/);assert.doesNotMatch(html(),/Workplace English/);assert.doesNotMatch(html(),/topic:Lớp ESL/);assert.doesNotMatch(html(),/Lưu lựa chọn/);assert.doesNotMatch(html(),/Mít cùng bạn/);assert.doesNotMatch(html(),/class="split/);
  click({action:'city:TX:Dallas–Fort Worth'});click({nav:'english'});assert.match(html(),/Dallas, Texas/);assert.match(html(),/Fort Worth, Texas/);
  click({action:'city:NC:Charlotte'});click({nav:'finance'});assert.match(html(),/Chi phí sinh hoạt tại Charlotte/);assert.match(html(),/Hộ 4 người cần khoảng bao nhiêu/);assert.match(html(),/budget-summary/);assert.match(html(),/Mỗi tháng/);assert.match(html(),/Xem chi tiết Charlotte/);assert.match(html(),/Lần đầu đến/);assert.match(html(),/Hàng tháng để duy trì/);assert.match(html(),/Xem từng khoản lần đầu/);assert.match(html(),/Xem từng khoản hàng tháng/);assert.match(html(),/Quay lại Charlotte/);assert.match(html(),/1 xe/);assert.match(html(),/1,468.60/);assert.match(html(),/Người lớn nữ 20–50/);assert.match(html(),/338.80/);assert.match(html(),/Người lớn nam 20–50/);assert.match(html(),/400.20/);assert.match(html(),/Nữ 14–19/);assert.match(html(),/324.60/);assert.match(html(),/Nam 14–19/);assert.match(html(),/405/);assert.match(html(),/\$607/);assert.match(html(),/1,686/);assert.match(html(),/Quần áo/);assert.match(html(),/Điện thoại/);assert.match(html(),/Thuế thu nhập/);assert.match(html(),/Tiền cọc/);assert.match(html(),/2,749/);assert.doesNotMatch(html(),/Đọc bài đầu tiên/);assert.doesNotMatch(html(),/Ngân hàng và tín dụng/);assert.doesNotMatch(html(),/Chưa gồm thuế/);click({action:'finance-cars:0'});assert.match(html(),/Không tính xe/);click({action:'city:TX:Dallas–Fort Worth'});click({nav:'finance'});assert.match(html(),/Dallas, TX/);assert.match(html(),/Fort Worth, TX/);assert.match(html(),/Theo hợp đồng/);assert.match(html(),/Xem chi tiết Dallas/);
  click({action:'city:NC:Charlotte'});click({nav:'education'});assert.match(html(),/Ardrey Kell High School/);assert.match(html(),/Central Piedmont Community College/);assert.match(html(),/Cách ghi danh trường trung học/);assert.match(html(),/Hỗ trợ học phí cao đẳng cộng đồng/);assert.doesNotMatch(html(),/Cách ghi danh high school/);assert.doesNotMatch(html(),/\bFAFSA\b/);
  click({action:'school:NC:Charlotte:community:198260'});assert.match(html(),/hỗ trợ học phí/);assert.match(html(),/cpcc.edu\/financial-aid/);assert.match(html(),/học bổng Pell/);assert.doesNotMatch(html(),/\bFAFSA\b/);assert.match(html(),/Quay lại danh sách trường/);click({action:'section:NC:Charlotte:education'});assert.match(html(),/Học tập tại Charlotte/);
  click({action:'topic:High school'});assert.match(html(),/Ghi danh/);assert.match(html(),/usa.gov/);
  click({nav:'resource'});assert.match(html(),/ca đêm/);click({action:'choice:2'});click({action:'answer:share'});assert.match(html(),/Đã chia sẻ/);
  click({nav:'monitor'});assert.match(html(),/Phân tích/);assert.match(html(),/Chỉ tài khoản quản trị xem được thành viên/);assert.match(html(),/Về tài khoản/);assert.doesNotMatch(html(),/Tổng quan mentor|Thư viện nội dung|Cổng mentor|effort score|bảng xếp hạng nỗ lực/);
  assert.doesNotMatch(html(),/Phân tích<\/span>/);
  click({action:'profile'});assert.match(html(),/Tài khoản/);assert.match(html(),/Đăng xuất/);assert.match(html(),/>family</);
  click({nav:'assets'});assert.match(html(),/Thư viện đồ họa/);assert.match(html(),/adventure town/);
  click({action:'asset-filter:characters'});assert.match(html(),/may avatar/);assert.doesNotMatch(html(),/adventure town/);
  click({nav:'journey'});assert.match(html(),/Kiến thức đã học/);assert.match(html(),/điều đã học|Tiến độ hành trình/);assert.match(html(),/Charlotte/);assert.doesNotMatch(html(),/Chưa hoàn thành/);
  click({action:'auth-logout'});
  await new Promise(r=>setImmediate(r));
  await new Promise(r=>setImmediate(r));
  assert.match(html(),/Đăng nhập/);assert.match(html(),/Xin chào/);assert.match(html(),/Đăng nhập để xem bản đồ/);assert.match(html(),/<label>Tên/);assert.match(html(),/type="submit"/);assert.doesNotMatch(html(),/type="email"/);assert.doesNotMatch(html(),/Tạo tài khoản/);assert.doesNotMatch(html(),/hello-america-map/);
  click({nav:'home'});assert.match(html(),/Đăng nhập/);assert.doesNotMatch(html(),/hello-america-map/);assert.doesNotMatch(html(),/Chuẩn bị sang Mỹ/);
 }finally{globalThis.fetch=originalFetch;delete globalThis.document;delete globalThis.location;delete globalThis.history;delete globalThis.window;delete globalThis.HTMLElement;delete globalThis.customElements;delete globalThis.localStorage;delete globalThis.sessionStorage;}
});
