import {chapters,topicCatalog,questionOptions,cities,stateByCode,resolveCatalogCity} from './catalog.js';
import {artwork,cityArt,cityArtNote} from './assets.js';
import {cityPhoto,photoSource} from './place-photos.js';
import {esc,attr,pic,icon,button,card,sectionTitle,pageHead,tile,mascot,companion,sourceStatus,empty,progress,grid,arrow,displayTitle,displayName,plainVi,vi,jobBlurb} from './components.js';
import {articles,articleByTitle,articleList,retrieved as articleRetrieved} from './articles.js';
import {cityFact,citySources,retrieved as cityRetrieved} from './city-facts.js';
import {cityIntro} from './city-intros.js';
import {schoolsFor,schoolById,schoolCounts,schoolLevels,retrieved as schoolRetrieved} from './city-schools.js';
import {programsForSchool,localWorkforce,retrieved as aidRetrieved} from './aid-programs.js';
import {housingFor,housingSources,retrieved as housingRetrieved} from './city-housing.js';
import {crimeFor,retrieved as crimeRetrieved} from './crimegrade.js';
import {lifeFor,foodPlan,vietMeal,carOwnership,carBudget,electricFor,familyFour,healthFor,lifeSources,retrieved as lifeRetrieved} from './city-life.js';
import {salesTaxFor,depositFor,grossNeeded,taxOnGross,pct as taxPct,federalTax,ficaTax,stateIncomeTax,retrieved as taxRetrieved} from './finance-tax.js';
import {jobsFor,jobSources,jobLevel,jobSearchLinks,retrieved as jobRetrieved} from './city-jobs.js';
import {careerLevels} from './career-paths.js';
import {englishFor,onlinePrograms,englishSources,retrieved as englishRetrieved} from './city-english.js';
import {storeLogo,cartIcon} from './store-logos.js';
import {createAnalytics,fetchDaily,fetchPortfolio,bindWorkspace} from './analytics/client.js';
import {formatMetric} from './analytics/metrics.js';
import {REPORT_TZ} from './analytics/config.js';
import {currentUser,loadSession,login,logout} from './accounts/client.js';
import {fallbackFamilyUsers} from './accounts/supabase.js';
import {blankWorkspace} from './analytics/log.js';
import {summarizeWorkspace} from './analytics/metrics.js';
import {QUIZ_LEARN_ROUTES,quizShouldAsk} from './quiz/pace.mjs';
import {localHistory,nextLocalQuestion,saveLocalAnswer} from './quiz/table-store.js';
import {renderComponent,bindUI} from './ui-kit/components.js';
import './map/hello-america-map.js';

const state={route:'home',role:'family',selectedState:'TX',selectedCity:'Houston',cityChosen:false,mapState:'',section:'education',schoolLevel:'high',schoolQuery:'',schoolKind:'high',schoolId:'',articleTitle:'Công việc trong nhà máy',saved:new Map(),completed:new Set(),learned:new Set(),journeyStarted:false,choice:null,answerStatus:null,sharedSample:[],comparison:[],assetFilter:'all',financeCars:1};
const isAdminUser=()=>{
 const role=currentUser()?.role;
 return role==='admin'||role==='mentor';
};
const familyNav=()=>{
 const items=[['home','map','Bản đồ']];
 if(state.cityChosen)items.push(['city','home',state.selectedCity]);
 items.push(['journey','seedling','Đã xem'],['quiz','chat','Câu hỏi']);
 return items;
};
const appNav=()=>{
 const items=familyNav();
 if(isAdminUser())items.push(['monitor','calendar','Phân tích']);
 return items;
};
const adminRoutes=new Set(['monitor','mentor','members','shared','admin']);
const PREVIEW={stores:4,listings:3,housingListings:5,jobs:3,schools:6,english:2,aid:2};
const take=(items,n)=>items.slice(0,n);
function uniqueStores(stores,n){
 const seen=new Set();
 const out=[];
 for(const store of stores){
  const key=String(store.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
  if(!key||seen.has(key))continue;
  seen.add(key);
  out.push(store);
  if(out.length===n)break;
 }
 return out.length?out:take(stores,n);
}
function moreNote(shown,total,label){
 if(total<=shown)return '';
 return '<p class="more-note">Hiện '+shown+' '+label+'. Còn '+(total-shown)+' mục khác.</p>';
}
function firstSentence(text){
 const value=String(text||'').trim();
 const match=value.match(/^(.+?[.!?])(?:\s|$)/);
 return match?match[1]:value;
}
const analytics=createAnalytics({getState:()=>state,onChange:()=>render()});
let monitorCache=null,monitorPeriod='7',monitorLoading=false,monitorAccount='',searchTimer=null;
let authError='',authBusy=false;
let quizQuestion=null,quizHistory=[],quizChoice=null,quizBusy=false,quizError='',quizLoaded=false;
let quizGate=false,quizBlocking=false,quizPendingRoute='',quizAllowNav=false,quizPrefetching=false;
let quizPagesSinceAsk=0,quizLastAskAt=0,quizAskedOnce=false;
const quizLearnRoutes=QUIZ_LEARN_ROUTES;
const quizPaceStore='hello-america-quiz-pace';
let memberQuiz=[],memberQuizFor='',memberQuizLoading=false;
let memberDaily=[],memberDailyFor='',memberDailyLoading=false;
const schoolSources=[
 {label:'Danh mục trường phổ thông liên bang 2024–25',url:'https://nces.ed.gov/ccd/files.asp'},
 {label:'Danh mục trường cao đẳng và đại học 2024',url:'https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx'},
 {label:'Số liệu hỗ trợ học phí trường 2023–24',url:'https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx'},
 {label:'Bảng điểm trường đại học',url:'https://collegescorecard.ed.gov/data/'}
];
let manifest=[];let timer;const byId=id=>document.getElementById(id);
const money=n=>n==null?'Chưa công bố':'$'+Number(n).toLocaleString('en-US');
const cityKey=()=>state.selectedState+':'+state.selectedCity;
function adoptCatalogCity(stateCode,cityName){
 const city=resolveCatalogCity(stateCode,cityName);
 if(!city)return false;
 state.selectedState=city.state;
 state.selectedCity=city.name;
 state.mapState=city.state;
 state.cityChosen=true;
 return true;
}
const currentPack=()=>schoolsFor(state.selectedState,state.selectedCity);
const locationRoutes=new Set(['city','section','school','housing','cars','resource','journey','quiz']);
function showSidePanel(){
 if(isAdminUser())return true;
 if(state.route==='quiz')return true;
 return state.cityChosen&&locationRoutes.has(state.route);
}
const profileName=()=>currentUser()?.name||'Đăng nhập';
const topbar=()=>'<header class="topbar">'+(showSidePanel()?'<button class="menu-toggle" data-action="menu" aria-label="Mở menu">☰</button>':'')+'<button class="brand-inline" data-nav="home" aria-label="Mít du ký">'+pic(artwork.logo,'Mít du ký')+'</button><div class="search"><span class="search-mark" aria-hidden="true"></span><input id="search-input" aria-label="Tìm thành phố" placeholder="Tìm thành phố…" autocomplete="off" enterkeyhint="search"><div id="search-results" class="search-results" hidden></div></div><button class="profile" data-action="profile">'+pic(artwork.avatar,'','avatar')+'<span>'+esc(profileName())+'</span></button></header>';
function nav(){
 if(!showSidePanel())return '';
 const active=['city','compare','section','school','housing','cars'].includes(state.route)?'city':state.route==='resource'?(state.cityChosen?'city':'home'):state.route==='states'?'home':state.route;
 const list=appNav();
 return '<aside id="sidebar" class="sidebar"><button class="brand" data-nav="home" aria-label="Mít du ký">'+pic(artwork.logo,'Mít du ký')+'</button><nav aria-label="Điều hướng chính">'+list.map(([id,ic,n])=>'<button class="nav-link '+(active===id?'active':'')+'" data-nav="'+id+'" '+(active===id?'aria-current="page"':'')+'>'+icon(ic)+'<span>'+esc(n)+'</span></button>').join('')+'</nav><div class="sidebar-tools"><button data-nav="assets">'+icon('backpack')+' Thư viện đồ họa</button></div></aside>';
}
function shortPlace(name){
 const s=String(name||'').trim();
 return s.split(/[–—,]/)[0].trim()||s;
}
function dock(){
 const city=state.cityChosen;
 const route=state.route;
 const cityActive=['city','section','school','housing','cars'].includes(route);
 const items=[
  {nav:'home',icon:'map',label:'Bản đồ',current:route==='home'||route==='states'},
  {nav:city?'city':'home',icon:'home',label:city?shortPlace(state.selectedCity):'Thành phố',current:cityActive},
  {nav:'journey',icon:'seedling',label:'Đã xem',current:route==='journey'},
  {action:'profile',icon:'id',label:currentUser()?'Tài khoản':'Đăng nhập',current:route==='login'||route==='account'}
 ];
 return '<nav class="app-dock" aria-label="Lối tắt điện thoại">'+items.map(item=>{
  const current=item.current?' aria-current="page"':'';
  const attr=item.action?'data-action="'+item.action+'"':'data-nav="'+item.nav+'"';
  return '<button type="button" class="dock-item'+(item.current?' active':'')+'" '+attr+current+'>'+icon(item.icon)+'<span>'+esc(item.label)+'</span></button>';
 }).join('')+'</nav>';
}
function signedIn(){return !!currentUser()}
function shell(content){
 if(!signedIn())return '<div class="app no-sidebar login-gate"><header class="topbar login-topbar"><span class="brand-inline">'+pic(artwork.logo,'Mít du ký')+'</span></header><main id="main" class="main" tabindex="-1">'+content+'</main></div>';
 return '<div class="app'+(showSidePanel()?'':' no-sidebar')+'">'+nav()+(showSidePanel()?'<button class="sidebar-scrim" data-action="menu" aria-label="Đóng menu"></button>':'')+topbar()+'<main id="main" class="main" tabindex="-1">'+content+'<footer class="app-footer">Mít du ký · Giúp gia đình tìm hiểu trước khi sang Mỹ.</footer></main>'+dock()+'</div>';
}
const note='Số liệu thành phố lấy từ điều tra dân số Mỹ 2024 và cơ quan thời tiết Mỹ. Trường học lấy từ danh mục trường của chính phủ. Mỗi bài có đường dẫn nguồn.';
const railLayout=(body)=>'<div class="flow">'+body+'</div>';
function sectionLabel(id){
 const chapter=chapters.find(c=>c.id===id);
 return chapter?chapter.name:(topicCatalog[id]?topicCatalog[id].title:id);
}
function backTarget(){
 const city='city:'+state.selectedState+':'+state.selectedCity;
 const section=id=>'section:'+state.selectedState+':'+state.selectedCity+':'+id;
 if(state.route==='school')return {label:'Quay lại danh sách trường',action:section('education')};
 if(state.route==='housing'||state.route==='cars')return {label:'Quay lại cuộc sống',action:section('living')};
 if(state.route==='resource'){
  const item=articleByTitle(state.articleTitle);
  if(state.cityChosen)return {label:'Quay lại chủ đề',action:section((item&&item.chapter)||state.section||'education')};
  return {label:'Quay lại bản đồ',action:'nav:home'};
 }
 if(state.route==='section')return {label:'Quay lại '+state.selectedCity,action:city};
 if(state.route==='city')return {label:'Quay lại bản đồ',action:'nav:home'};
 if(['compare','backpack','journey','quiz','monitor','login','account'].includes(state.route))return {label:state.route==='monitor'&&monitorAccount?'Quay lại thành viên':'Quay lại bản đồ',action:state.route==='monitor'&&monitorAccount?'monitor-back':'nav:home'};
 return null;
}
function crumbTrail(extra=''){
 const bits=['<button class="text-button" data-nav="home">Bản đồ</button>'];
 const cityRoute=['city','section','school','housing','cars','resource'].includes(state.route);
 if(state.cityChosen&&cityRoute){
  bits.push('<span aria-hidden="true">›</span>');
  if(state.route==='city')bits.push('<span>'+esc(state.selectedCity)+'</span>');
  else bits.push('<button class="text-button" data-action="city:'+attr(state.selectedState)+':'+attr(state.selectedCity)+'">'+esc(state.selectedCity)+'</button>');
 }
 if(state.route==='school')bits.push('<span aria-hidden="true">›</span><button class="text-button" data-action="section:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':education">Học tập</button>');
 if(state.route==='housing'||state.route==='cars')bits.push('<span aria-hidden="true">›</span><button class="text-button" data-action="section:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':living">Cuộc sống</button>');
 if(state.route==='resource'&&state.cityChosen){
  const item=articleByTitle(state.articleTitle);
  const chapter=item&&item.chapter;
  if(chapter)bits.push('<span aria-hidden="true">›</span><button class="text-button" data-action="section:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':'+attr(chapter)+'">'+esc(sectionLabel(chapter))+'</button>');
 }
 if(extra)bits.push('<span aria-hidden="true">›</span><span>'+esc(extra)+'</span>');
 if(state.cityChosen&&cityRoute)bits.push('<span class="caption"> · '+esc(stateByCode(state.selectedState).name)+'</span>');
 return '<div class="breadcrumb">'+bits.join('')+'</div>';
}
function pageNav(extra=''){
 const back=backTarget();
 return '<div class="page-nav">'+(back?button('← '+back.label,back.action,'secondary'):'')+crumbTrail(extra)+'</div>';
}
function backBar(){
 const back=backTarget();
 return back?'<div class="button-row page-back-end">'+button('← '+back.label,back.action,'secondary')+'</div>':'';
}
function cityCrumb(extra=''){
 return pageNav(extra);
}
function needCity(chapter){
 if(state.cityChosen){state.section=chapter;navigate('section:'+state.selectedState+':'+state.selectedCity+':'+chapter);return true}
 navigate('home');return false;
}
function cityStopKeys(code=state.selectedState,city=state.selectedCity){
 return chapters.map(ch=>'section:'+code+':'+city+':'+ch.id);
}
function cityProgress(code=state.selectedState,city=state.selectedCity){
 const keys=cityStopKeys(code,city);
 return {done:keys.filter(k=>state.learned.has(k)).length,total:keys.length};
}
function knowledgeCount(){return state.learned.size}
function learnKey(){
 if(state.route==='city')return 'arrive:'+cityKey();
 if(state.route==='section')return 'section:'+cityKey()+':'+state.section;
 if(state.route==='housing'||state.route==='cars')return 'section:'+cityKey()+':living';
 if(state.route==='school')return 'school:'+state.schoolId;
 if(state.route==='resource')return 'article:'+state.articleTitle;
 return '';
}
function praiseFor(key){
 if(key.startsWith('arrive:'))return 'Bạn đã mở '+state.selectedCity+'. Cứ xem từng mục, chưa cần nhớ hết.';
 if(key.startsWith('section:')){
  const id=key.split(':').pop();
  const chapter=chapters.find(c=>c.id===id);
  return 'Bạn vừa xem '+(chapter?chapter.name.toLowerCase():'một mục')+' tại '+state.selectedCity+'.';
 }
 if(key.startsWith('school:'))return 'Bạn vừa mở một trường. Có thể xem lại khi cần.';
 if(key.startsWith('article:'))return 'Bạn vừa đọc xong một bài. Cứ xem từng bước như vậy.';
 return 'Bạn vừa xem thêm một điều mới.';
}
function markLearned(announce=false){
 const key=learnKey();
 if(!key||state.learned.has(key))return false;
 state.learned.add(key);
 state.journeyStarted=true;
 saveJourney();
 if(announce)toast(praiseFor(key));
 return true;
}
function knowledgeMeter(){
 const n=knowledgeCount();
 return '<div class="knowledge-meter"><strong>'+n+' điều đã học</strong>'+progress(Math.min(n,12),12)+'<p>'+(n?'Mỗi trang bạn mở đều được ghi lại.':'Bấm bản đồ, chọn thành phố, rồi xem từng mục.')+'</p></div>';
}
function nextStop(){
 if(!state.cityChosen)return null;
 const chapter=chapters.find(ch=>!state.learned.has('section:'+cityKey()+':'+ch.id));
 if(chapter)return {label:'Tiếp theo: '+chapter.name,action:'section:'+state.selectedState+':'+state.selectedCity+':'+chapter.id};
 return {label:'Xem những gì đã mở',action:'nav:journey'};
}
function kit(id,props){
 return '<div class="ha-ui"><div class="ha-component-host">'+renderComponent(id,props)+'</div></div>';
}
function chapterIcon(id){
 return {living:'home',english:'chat',education:'books',career:'hardhat',finance:'bank'}[id]||'compass';
}
function chapterArt(id){
 return {living:'housing',english:'english-library',education:'school',career:'factory',finance:'bank'}[id]||'fountain';
}
function homeSteps(){
 const started=state.journeyStarted||state.learned.size>0;
 const stopsDone=state.cityChosen&&cityProgress().done===cityProgress().total;
 const steps=[
  {id:'map',title:'Khám phá bản đồ',icon:'map',status:started?'done':'current'},
  {id:'city',title:'Chọn thành phố',icon:'home',status:state.cityChosen?'done':started?'current':'next'},
  {id:'stops',title:'Xem năm mục',icon:'trail',status:stopsDone?'done':state.cityChosen?'current':'next'},
  {id:'learn',title:'Xem lại',icon:'seedling',status:stopsDone?'current':'next'}
 ];
 return '<ol class="home-steps" aria-label="Các bước cần làm">'+steps.map((s,i)=>'<li><button type="button" class="home-step '+s.status+'" data-action="home-step:'+s.id+'" '+(s.status==='current'?'aria-current="step"':'')+'><span class="home-step-num">'+(s.status==='done'?'✓':String(i+1))+'</span>'+icon(s.icon)+'<strong>'+esc(s.title)+'</strong></button></li>').join('')+'</ol>';
}
function knowledgeChip(){
 const n=knowledgeCount();
 return '<div class="knowledge-chip"><strong>'+n+' đã học</strong>'+progress(Math.min(n,12),12)+'</div>';
}
function cityRoadmap(){
 const next=nextStop();
 return kit('journey-roadmap',{id:'city-stops',title:'Năm mục cần xem',steps:chapters.map(ch=>{
  const done=state.learned.has('section:'+cityKey()+':'+ch.id);
  const current=next&&next.action==='section:'+state.selectedState+':'+state.selectedCity+':'+ch.id;
  return {id:ch.id,title:ch.name,icon:chapterIcon(ch.id),status:done?'done':current?'current':'next'};
 })});
}
function chapterStrip(){
 if(!state.cityChosen)return '';
 return '<nav class="chapter-strip" aria-label="Năm trạm">'+chapters.map(ch=>{
  const done=state.learned.has('section:'+cityKey()+':'+ch.id);
  const current=state.route==='section'&&state.section===ch.id;
  return '<button type="button" class="chapter-pill'+(done?' done':'')+(current?' current':'')+'" data-action="section:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':'+ch.id+'">'+icon(chapterIcon(ch.id))+'<span>'+esc(ch.name)+'</span></button>';
 }).join('')+'</nav>';
}
function cityJourney(){
 const next=nextStop();
 return '<ol class="city-steps" aria-label="Năm trạm chuẩn bị">'+chapters.map((ch,i)=>{
  const done=state.learned.has('section:'+cityKey()+':'+ch.id);
  const current=Boolean(next&&next.action==='section:'+state.selectedState+':'+state.selectedCity+':'+ch.id);
  const status=done?'Đã tìm hiểu':current?'Đang làm':'Tiếp theo';
  return '<li><button type="button" class="city-step '+ch.color+(done?' done':'')+(current?' current':'')+'" data-action="section:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':'+ch.id+'"><span class="city-step-num">'+(i+1)+'</span><img class="city-step-art" src="/assets/buildings/'+attr(chapterArt(ch.id))+'.png" alt="" aria-hidden="true" decoding="async"><strong>'+esc(ch.name)+'</strong><small>'+status+'</small></button></li>';
 }).join('')+'</ol>';
}
function home(){
 const selected=state.mapState?` selected-state="${attr(state.mapState)}"`:'';
 const started=state.journeyStarted||state.learned.size>0;
 const start=card('<div class="journey-start">'+mascot(started?'map':'wave')+homeSteps()+knowledgeChip()+'</div>','journey-card');
 return '<div class="home-page'+(state.mapState?' has-map-state':'')+'">'+pageHead('Chuẩn bị sang Mỹ','Bấm một bang trên bản đồ, rồi chọn thành phố.')+'<div class="home-layout"><hello-america-map'+selected+'></hello-america-map>'+start+'<div class="home-hero">'+kit('illustrated-hero',{id:'hero-home',title:'Cùng Mít tìm hiểu nước Mỹ',description:'Mỗi thành phố chỉ giữ vài điều cần biết trước khi đi.',imageFolder:'scenes',image:'explorer-hero',cta:'Mở bản đồ',theme:'sage'})+'</div></div></div>';
}
function cityPage(){
 const s=stateByCode(state.selectedState), c=state.selectedCity, fact=cityFact(s.code,c), counts=schoolCounts(s.code,c);
 const rows=fact?[...housingRows(fact),['Thu nhập hộ gia đình',fact.income]]:[];
 const geo=fact?'<p class="lead">'+esc(c)+' có khoảng '+esc(fact.population.toLocaleString('vi-VN'))+' người. Đây là vài số để biết thành phố này.</p>':'';
 const schoolNote=counts?'<p class="lead">Có trường trung học, cao đẳng và đại học. Mở mục Học tập để xem vài ví dụ.</p>':'';
 const prog=cityProgress(s.code,c);
 const next=nextStop();
 const photo=cityPhoto(c,s.code);
 const photoNote=photo?'<p class="lead photo-credit">Ảnh: '+esc(photo.landmark)+' · '+esc(photo.artist)+' · '+esc(photo.license)+'. '+sourceLink(photo.page,'kho ảnh công cộng')+'</p>':'';
 const sources=fact?[...citySources(fact),photoSource(photo)].filter(Boolean):[];
 const body=card('<div class="city-hero"><img class="cover" src="'+attr(cityArt(c,s.code))+'" alt="'+attr(cityArtNote(c,s.code))+'" decoding="async"></div><div class="city-meta"><span>'+esc(cityArtNote(c,s.code))+'</span><span>Thông tin thành phố</span></div>'+photoNote+geo+schoolNote+factList(rows))+card(sectionTitle('Năm trạm chuẩn bị tại '+c,'Xem lần lượt. Mỗi mục chỉ giữ những điều cần biết trước khi đi.')+knowledgeMeterCity(prog)+cityJourney()+(next?'<div class="button-row">'+button(next.label,next.action,'primary')+'</div>':''))+(sources.length?sourceStatus(sources,cityRetrieved):'');
 return cityCrumb()+pageHead(c,s.name)+railLayout(body);
}
function knowledgeMeterCity(prog){
 return '<div class="knowledge-meter"><strong>'+prog.done+' / '+prog.total+' trạm đã tìm hiểu</strong>'+progress(prog.done,prog.total)+'<p>Mỗi trạm bạn mở đều được ghi lại.</p></div>';
}
function localBanner(){
 const fact=cityFact(state.selectedState,state.selectedCity);
 if(!fact)return '';
 return card('<p class="lead">Đang xem '+esc(state.selectedCity)+' · '+esc(fact.geography)+'</p>'+factList([...housingRows(fact),['Thu nhập hộ',fact.income]]));
}
function schoolCard(level,school){
 const meta=level==='high'?(displayName(school.district)+' · lớp '+school.grades):(school.city+(school.serving?' · phục vụ khu vực này':'')+(school.control?' · '+school.control:''));
 return '<button class="school-row" data-action="school:'+attr(state.selectedState)+':'+attr(state.selectedCity)+':'+attr(level)+':'+attr(school.id)+'"><div><span class="listing-title">'+vi(displayName(school.name))+'</span><small>'+vi(meta)+'</small></div>'+arrow+'</button>';
}
function educationSection(){
 const pack=currentPack();
 if(!pack)return empty('Chưa có danh mục trường cho thành phố này.');
 const q=state.schoolQuery.trim().toLowerCase();
 const levels=schoolLevels.map(([id,en,vi])=>{
  const matched=(pack[id]||[]).filter(s=>!q||(s.name+' '+(s.district||'')+' '+(s.city||'')).toLowerCase().includes(q));
  const items=q?matched:take(matched,PREVIEW.schools);
  const groups=id==='high'||id==='vocational'&&items[0]&&items[0].district?groupBy(items,s=>s.district||s.city||'Khác'):[[' ',items]];
  const list=items.length?groups.map(([name,rows])=>'<div class="school-group">'+(name.trim()?'<h3>'+esc(displayName(name))+'</h3>':'')+rows.map(s=>schoolCard(id,s)).join('')+'</div>').join(''):empty('Không có trường khớp bộ lọc.');
  return card(sectionTitle(vi,matched.length+' trường · vài ví dụ để hình dung')+'<div class="school-list">'+list+'</div>'+(q?'':moreNote(items.length,matched.length,'trường')));
 }).join('');
 return cityCrumb('Học tập')+pageHead('Học tập tại '+state.selectedCity,'Xem trường trung học, cao đẳng và đại học ở đây.')+card('<label class="school-filter-label" for="school-filter">Tìm trường nếu đã có tên</label><input id="school-filter" value="'+attr(state.schoolQuery)+'" placeholder="Ví dụ: Houston Community College, Ardrey Kell…">')+levels+sourceStatus(schoolSources,schoolRetrieved)+'<div class="button-row">'+button('Cách ghi danh trường trung học','topic:High school','secondary')+button('Hỗ trợ học phí cao đẳng cộng đồng','topic:Community college','secondary')+'</div>';
}
function groupBy(items,fn){
 const map=new Map();
 for(const item of items){const key=fn(item);if(!map.has(key))map.set(key,[]);map.get(key).push(item)}
 return [...map.entries()];
}
function schoolPage(){
 const school=schoolById(state.selectedState,state.selectedCity,state.schoolKind,state.schoolId);
 if(!school)return cityCrumb('Trường học')+empty('Không tìm thấy trường này trong danh mục thành phố.');
 const level=state.schoolKind;
 const programs=programsForSchool(state.selectedState,level,school);
 const facts=level==='high'?[
  ['Học khu',displayName(school.district)],['Cấp lớp',school.grades],['Địa chỉ',school.address],['Điện thoại',school.phone||'Chưa công bố']
 ]:[
  ['Thành phố cơ sở',school.city+(school.serving?' · phục vụ khu vực đang xem':'')],['Loại hình',school.control],
  ['Học phí trong bang',money(school.tuitionIn)],['Chi phí năm học',money(school.cost)]
 ];
 const links=[
  school.website?['Trang trường',school.website]:null,
  school.districtWebsite?['Trang học khu',school.districtWebsite]:null,
  school.aidUrl?['Văn phòng hỗ trợ học phí',school.aidUrl]:null,
  school.applyUrl?['Nộp đơn',school.applyUrl]:null,
  school.netPriceUrl?['Ước tính học phí thực trả',school.netPriceUrl]:null,
  school.navigator?['So sánh trường',school.navigator]:null,
  school.scorecard?['Bảng điểm trường',school.scorecard]:null
 ].filter(Boolean);
 const jobs=level==='high'?[
  'Danh mục trường liên bang không đăng tin tuyển dụng. Hỏi học khu về vị trí trợ giảng, văn phòng, hoặc vệ sinh trường.',
  school.districtWebsite?'Mở trang học khu để tìm mục tuyển dụng.':'Học khu chưa công bố trang mạng trong danh mục trường; dùng điện thoại hoặc địa chỉ trường.',
  'Theo số liệu việc làm Mỹ, 72% việc trợ giảng nằm ở trường tiểu học và trung học công lập địa phương.'
 ]:[
  school.employment?'Trường có dịch vụ việc làm cho sinh viên đang học, gồm hỗ trợ tìm việc bán thời gian để trang trải chi phí học.':'Trường không báo cáo dịch vụ việc làm cho sinh viên đang học. Vẫn hỏi văn phòng hỗ trợ học phí về việc làm khi đang học.',
  school.counseling?'Trường có tư vấn học tập và nghề nghiệp.':'Danh mục trường không ghi nhận tư vấn học tập và nghề nghiệp.',
  school.placement?'Trường hỗ trợ tìm việc sau khi hoàn thành chương trình.':'Danh mục trường không ghi nhận hỗ trợ tìm việc sau tốt nghiệp.',
  'Việc làm hỗ trợ học phí liên bang là việc bán thời gian khi đang học, do trường sắp xếp. Không có danh sách vị trí đang mở trong dữ liệu này.'
 ];
 const body=card('<div class="article-top"><div><h1>'+vi(displayName(school.name))+'</h1><span class="topic-tag">'+vi(schoolLevels.find(x=>x[0]===level)?.[2]||level)+'</span></div></div>'+factList(facts)+(links.length?'<div class="link-list">'+links.map(([n,u])=>'<a class="button secondary" href="'+attr(u)+'" target="_blank" rel="noopener noreferrer">'+vi(n)+'</a>').join('')+'</div>':''))+
  card(sectionTitle('Hỗ trợ tài chính','Vài chương trình chính. Khi đến nơi, hỏi trường cách nộp đơn.')+take(programs,PREVIEW.aid).map(p=>'<div class="program-row"><h3>'+vi(p.title)+'</h3><p>'+vi(firstSentence(p.how))+'</p>'+sourceLink(p.url)+'</div>').join('')+moreNote(Math.min(programs.length,PREVIEW.aid),programs.length,'chương trình'))+
  card(sectionTitle(level==='high'?'Khi đến nơi':'Khi đến nơi')+'<p class="lead">'+vi(jobs[0])+'</p>')+
  sourceStatus([...schoolSources,{label:'Hỗ trợ học phí liên bang',url:'https://studentaid.gov/'},...(level==='high'?[{label:'Chương trình bữa trưa trường học',url:'https://www.fns.usda.gov/nslp'}]:[])],aidRetrieved);
 return cityCrumb(displayName(school.name))+railLayout(body);
}
function topicSection(){
 const t=topicCatalog[state.section];
  const extra=state.section==='career'?card(sectionTitle('Việc làm tại '+stateByCode(state.selectedState).name)+'<p>Thu nhập hộ tại '+esc(state.selectedCity)+': '+esc(cityFact(state.selectedState,state.selectedCity)?.income||'')+'.</p><p>Tìm việc và đào tạo qua cơ quan lao động bang.</p>'+(localWorkforce[state.selectedState]?'<a class="button secondary" href="'+attr(localWorkforce[state.selectedState].url)+'" target="_blank" rel="noopener noreferrer">'+esc(localWorkforce[state.selectedState].label)+'</a>':'')):
  state.section==='finance'?card(sectionTitle('Chi phí sinh hoạt tại '+state.selectedCity)+factList([...housingRows(cityFact(state.selectedState,state.selectedCity)),['Thu nhập hộ',cityFact(state.selectedState,state.selectedCity)?.income||'Chưa công bố']])):'';
 const tiles=t.items.map(([n,en,ic,color])=>tile(/^[A-Za-z]/.test(n)?en:n,/^[A-Za-z]/.test(n)?'':en,'topic:'+n,ic,color)).join('');
 return cityCrumb(t.title)+pageHead(t.title+' · '+state.selectedCity,t.intro)+localBanner()+extra+railLayout(grid(tiles,3)+card(sectionTitle('Thông tin kiểm chứng')+'<p>'+esc(note)+'</p>'));
}
function moneyMonth(n){return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function tempC(f){return ((Number(f)-32)*5/9).toLocaleString('en-US',{maximumFractionDigits:1})+'°C'}
function rainMm(inches){return Math.round(Number(inches)*25.4).toLocaleString('vi-VN')+' mm'}
function displayWeather(text){
 return String(text||'').replace(/(-?\d+(?:\.\d+)?)°F/g,(_,n)=>tempC(n)).replace(/(-?\d+(?:\.\d+)?) in\b/g,(_,n)=>rainMm(n));
}
function housingRows(fact){
 const text=String(fact?.housing||'');
 const pair=text.match(/^Thuê trung vị (\$[\d,]+)\/tháng · nhà trung vị (\$[\d,]+)$/);
 if(pair)return [['Giá nhà thuê trung bình',pair[1]+'/tháng'],['Giá nhà bán trung bình',pair[2]]];
 if(text)return [['Giá nhà thuê trung bình',text.replace(/^Westminster thuê /,'Westminster ').replace(' · Garden Grove $','/tháng · Garden Grove $')],['Giá nhà bán trung bình','Chưa công bố']];
 return [['Giá nhà thuê trung bình','Chưa công bố'],['Giá nhà bán trung bình','Chưa công bố']];
}
function factList(rows){
 return '<dl class="fact-list">'+rows.map(([label,value])=>'<div><dt>'+vi(label)+'</dt><dd>'+vi(value)+'</dd></div>').join('')+'</dl>';
}
function mealTable(headers,rows){
 return '<div class="table-scroll"><table class="meal-table"><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function vietMealBlock(){
 const dishes=vietMeal.dishes.join(' · ');
 const basket=vietMeal.basketGroups.map(group=>'<h4>'+esc(group.title)+' · '+moneyMonth(group.subtotal)+'</h4>'+mealTable(['Món','Lượng mua','Ước tính'],group.items)).join('');
 return '<div class="viet-meal-box">'+blockTitle('Chi phí bữa ăn gia đình Việt','Hộ 4 người nấu cơm Việt tại nhà, ăn 3 bữa, đi chợ mỗi tuần. Không gồm ăn ngoài.')+
  factList([
   ['Mâm cơm tối gia đình',moneyMonth(vietMeal.dinner)],
   ['Mỗi người',moneyMonth(vietMeal.dinnerPerPerson)],
   ['Đi chợ mỗi tuần',moneyMonth(vietMeal.weekly)],
   ['Mỗi tháng',moneyMonth(vietMeal.monthly)],
   ['Mỗi năm',moneyMonth(vietMeal.annual)]
  ])+
  '<p class="lead">Mức đề xuất khoảng $'+vietMeal.weeklyLow+'–$'+vietMeal.weeklyHigh+'/tuần, khoảng $'+vietMeal.monthlyLow.toLocaleString('en-US')+'–$'+vietMeal.monthlyHigh.toLocaleString('en-US')+'/tháng. Bữa tối gia đình thường khoảng $'+vietMeal.dinnerLow+'–$'+vietMeal.dinnerHigh+'.</p>'+
  '<p class="lead">'+esc(vietMeal.note)+'</p>'+
  '<details class="meal-detail"><summary>Mâm cơm gia đình · '+moneyMonth(vietMeal.dinner)+'</summary>'+
  '<p class="lead">'+esc(dishes)+'. Số lượng tính cho cả nhà, trước khi nấu.</p>'+
  mealTable(['Nguyên liệu','Lượng','Giá tham khảo','Tiền bữa'],vietMeal.ingredients)+
  factList(vietMeal.groups.map(([label,amount])=>[label,moneyMonth(amount)]).concat([['Tổng mâm cơm',moneyMonth(vietMeal.dinner)],['Mỗi người',moneyMonth(vietMeal.dinnerPerPerson)]]))+
  '<p class="lead">Thêm nước dừa vào thịt kho, dùng ba chỉ thay vì nạc vai, hoặc mua rau đắt hơn sẽ làm tăng tiền bữa.</p></details>'+
  '<details class="meal-detail"><summary>Thực đơn 7 bữa tối · $'+vietMeal.weekDinnerLow+'–$'+vietMeal.weekDinnerHigh+'</summary>'+
  '<p class="lead">Mỗi ngày một mâm khác nhau. Đây là chi phí công thức mẫu, không phải mức trung bình quốc gia cho món Việt.</p>'+
  mealTable(['Ngày','Mâm cơm','Ước tính cả nhà'],vietMeal.weekMenu)+'</details>'+
  '<details class="meal-detail"><summary>Giỏ đi chợ mỗi tuần · '+moneyMonth(vietMeal.weekly)+'</summary>'+
  '<p class="lead">Giỏ này gồm sáng, trưa, tối và đồ ăn nhẹ cho cả nhà. Một số món có thể còn sang tuần sau. Gia vị tính theo phần dùng trong tuần, vì chai lớn dùng được nhiều tuần.</p>'+
  basket+
  factList([
   ['Tổng giỏ hàng',moneyMonth(vietMeal.basket)],
   ['Dự phòng giá 10%',moneyMonth(vietMeal.buffer)],
   ['Ngân sách mỗi tuần',moneyMonth(vietMeal.weekly)],
   ['Mỗi tháng · '+vietMeal.weeksPerMonth+' tuần',moneyMonth(vietMeal.monthly)],
   ['Mỗi năm',moneyMonth(vietMeal.annual)]
  ])+
  '<p class="lead">Lần đi chợ đầu có thể tốn thêm $'+vietMeal.firstTripLow+'–$'+vietMeal.firstTripHigh+' để mua chai nước mắm, dầu ăn và gia vị đầy đủ.</p></details>'+
  sourceLink(vietMeal.blsUrl,'Giá thực phẩm trung bình')+
  sourceLink(vietMeal.blsTableUrl,'Giá thực phẩm tháng 11/2026')+
  sourceLink(foodPlan.url,'Kế hoạch ăn uống')+'</div>';
}
function foodBreakdown(){
 return [
  ['Người lớn nữ 20–50',moneyMonth(foodPlan.femaleAdult)+'/tháng'],
  ['Người lớn nam 20–50',moneyMonth(foodPlan.maleAdult)+'/tháng'],
  ['Nữ 14–19',moneyMonth(foodPlan.femaleTeen)+'/tháng'],
  ['Nam 14–19',moneyMonth(foodPlan.maleTeen)+'/tháng']
 ];
}
function financeMonthList(rows){
 return '<dl class="fact-list">'+rows.map(([label,value])=>{
  const extra=label.startsWith('Ăn uống')?'<dl class="fact-sub">'+foodBreakdown().map(([sub,amount])=>'<div><dt>'+esc(sub)+'</dt><dd>'+esc(amount)+'</dd></div>').join('')+'</dl>':'';
  return '<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+extra+'</dd></div>';
 }).join('')+'</dl>';
}
function sourceLink(url,label='Xem trang nguồn'){
 return '<a class="source-link" href="'+attr(url)+'" target="_blank" rel="noopener noreferrer">'+vi(label)+'</a>';
}
const skyText={Clear:'Trời quang','Mostly Clear':'Ít mây','Fog/Mist':'Sương mù'};
function blockTitle(name,subtitle=''){
 return '<header class="section-title"><h3>'+vi(name)+'</h3>'+(subtitle?'<p>'+vi(subtitle)+'</p>':'')+'</header>';
}
function transitBlock(pack,fact){
 const transit=pack.transit.length?pack.transit.map(sys=>'<div class="program-row"><h4>'+vi(sys.name)+'</h4><p>'+vi(sys.fare)+'</p>'+sourceLink(sys.url,sys.name)+'</div>').join(''):empty('Chưa có giá vé phương tiện công cộng cho địa điểm này.');
 const acs=fact?.transit?'<p class="lead">Điều tra dân số Mỹ 2024: '+vi(fact.transit)+'.</p>':'';
 return '<div class="move-block transit-card">'+blockTitle('Phương tiện công cộng','Giá vé xe buýt và tàu tại '+state.selectedCity+'. Nếu cơ quan công bố vé tháng, đó là mức đi lại đều đặn.')+transit+acs+'</div>';
}
function carFeeTotals(payment,fuelAnnual,insuranceAnnual){
 const fuelMonth=Math.round((fuelAnnual/12)*100)/100;
 const insuranceMonth=Math.round((insuranceAnnual/12)*100)/100;
 const monthly=Math.round((payment+fuelMonth+insuranceMonth)*100)/100;
 const annual=payment*12+fuelAnnual+insuranceAnnual;
 return {fuelMonth,insuranceMonth,monthly,annual};
}
function carFeeBox(kind){
 const used=kind==='used';
 const payment=used?carBudget.usedPayment:carBudget.newPayment;
 const insuranceAnnual=used?carBudget.usedInsuranceAnnual:carBudget.newInsuranceAnnual;
 const totals=carFeeTotals(payment,carBudget.fuelAnnual,insuranceAnnual);
 const insuranceUrl=used?carBudget.usedInsuranceUrl:carBudget.newInsuranceUrl;
 const insuranceLabel=used?'Bảo hiểm xe đã qua sử dụng 2026':'Bảo hiểm xe mới 2026';
 return '<div class="fee-box '+(used?'used-car-box':'new-car-box')+'"><h4>'+(used?'Xe đã qua sử dụng':'Xe mới')+'</h4>'+
  factList([
   ['Trả góp mỗi tháng nếu vay mua xe',moneyMonth(payment)+'/tháng'],
   ['Xăng và nhiên liệu',moneyMonth(totals.fuelMonth)+'/tháng'],
   ['Bảo hiểm xe',moneyMonth(totals.insuranceMonth)+'/tháng'],
   ['Tổng mỗi tháng',moneyMonth(totals.monthly)+'/tháng'],
   ['Tổng mỗi năm',moneyMonth(totals.annual)+'/năm']
  ])+
  '<p class="lead">Trả góp là khoản trả trung bình khi vay mua xe '+(used?'đã qua sử dụng':'mới')+' (quý 3/2026). Nhiên liệu là mức trung bình 2026 với 15,000 dặm mỗi năm. Bảo hiểm là bảo hiểm toàn diện trung bình. Tổng chỉ gồm 3 khoản này. Đây là trung bình quốc gia, không phải giá tại thành phố này.</p>'+
  sourceLink(carBudget.paymentUrl,'Số liệu vay mua xe quý 3/2026')+
  sourceLink(carBudget.fuelUrl,'Chi phí xăng 2026')+
  sourceLink(insuranceUrl,insuranceLabel)+'</div>';
}
function carPostBlock(pack){
 const list=pack.cars.length?'<div class="car-scroll" tabindex="0" aria-label="Tin bán xe"><div class="car-list">'+pack.cars.map(carCard).join('')+'</div></div>':empty('Chưa có tin bán xe cho địa điểm này.');
 return '<div class="move-block car-post-card">'+blockTitle('Tin bán xe','Ảnh chụp tin bán xe ngày '+lifeRetrieved+'. Cuộn trong hộp để xem thêm. Giá và tình trạng tin có thể đổi.')+
  (pack.cars.length?'<p class="job-meta">'+pack.cars.length+' tin · cuộn để xem thêm</p>':'')+list+
  sourceLink(pack.craigslistUrl,'Tin bán xe Craigslist')+'</div>';
}
function personalVehicleBlock(){
 return '<div class="move-block vehicle-card">'+blockTitle('Xe cá nhân','Ước tính trả góp, nhiên liệu và bảo hiểm cho xe mới và xe đã qua sử dụng.')+
  '<div class="fee-stack">'+carFeeBox('new')+carFeeBox('used')+'</div></div>';
}
function moveCard(pack,fact){
 return card(sectionTitle('Di chuyển','Phương tiện công cộng, xe cá nhân và tin bán xe tại '+state.selectedCity+'.')+transitBlock(pack,fact)+personalVehicleBlock()+carPostBlock(pack),'move-card');
}
function crimeBlock(place){
 const crime=crimeFor(place.state,place.name);
 if(!crime)return empty('Chưa có bảng điểm an toàn cho '+place.name+'.');
 return sectionTitle('An toàn','Bảng điểm an toàn xếp hạng thành phố. Đây chỉ là mức tham khảo trước khi đi.')+
  factList([['Cập nhật '+crime.updated,crime.grade+(crime.cityGrade?' · thành phố':'')]])+
  sourceLink(crime.source.url,'Mở bảng điểm an toàn');
}
function listingCard(listing){
 const senior=listing.senior?' · nhà người cao tuổi':'';
 return '<a class="listing-row" href="'+attr(listing.url)+'" target="_blank" rel="noopener noreferrer"><span><span class="listing-title">'+esc(displayName(listing.name))+'</span><small>'+esc(listing.address)+' · '+esc(String(listing.beds))+' phòng ngủ'+senior+' · '+esc(listing.source)+'</small></span><span class="listing-price">'+esc(listing.priceLabel)+'</span></a>';
}
function listingBlock(listings, emptyText){
 return listings.length?'<div class="listing-scroll" tabindex="0" aria-label="Tin thuê nhà"><div class="listing-list">'+listings.map(listingCard).join('')+'</div></div>':empty(emptyText);
}
function housingCityBlock(city){
 const programs=take(city.assistance,PREVIEW.aid).map(p=>'<div class="program-row"><h3>'+vi(p.title)+'</h3><p>'+vi(p.status)+'</p><p>'+vi(firstSentence(p.how))+'</p>'+sourceLink(p.url)+'</div>').join('');
 const listings=city.listings;
 return card(sectionTitle(city.name+', '+city.state,'Giá thuê nhà chuẩn của chính phủ cho căn 2 phòng ngủ năm 2026: $'+city.fmr2br.toLocaleString('en-US'))+
  sectionTitle('Tin thuê từ 2 phòng ngủ dưới $2,000','Ảnh chụp ngày '+housingRetrieved+'. Xếp giá từ thấp đến cao. Cuộn trong hộp để xem thêm. Giá có thể đổi.')+
  (listings.length?'<p class="job-meta">'+listings.length+' tin · cuộn để xem thêm</p>':'')+
  listingBlock(listings,city.emptyNote||('Chưa có tin từ 2 phòng ngủ dưới $2,000 tại '+city.name+'.'))+
  sectionTitle('Hỗ trợ thuê nhà','Khi đến nơi mới cần nộp hồ sơ. Đây chỉ là tên cơ quan để biết trước.')+programs+
  moreNote(Math.min(city.assistance.length,PREVIEW.aid),city.assistance.length,'chương trình')+
  crimeBlock(city));
}
function housingPage(){
 if(!state.cityChosen)return home();
 const pack=housingFor(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Nhà ở')+empty('Chưa có hồ sơ nhà ở cho địa điểm này.');
 const names=pack.map(c=>c.name).join(', ');
 const sources=[...housingSources,...pack.flatMap(c=>[...take(c.assistance,PREVIEW.aid).map(p=>({label:p.title,url:p.url})),...(crimeFor(c.state,c.name)?[crimeFor(c.state,c.name).source]:[])])];
 const uniq=[];const seen=new Set();
 for(const s of sources){if(seen.has(s.url))continue;seen.add(s.url);uniq.push(s)}
 const body=pack.map(housingCityBlock).join('')+sourceStatus(uniq,crimeRetrieved)+'<div class="button-row">'+button('Bài về hỗ trợ thuê nhà','topic:Nhà ở HUD','secondary')+'</div>';
 return cityCrumb('Nhà ở')+pageHead('Nhà ở tại '+state.selectedCity,'Tin thuê nhà 2 phòng ngủ dưới $2,000 và mức an toàn tại '+names+'.')+railLayout(body);
}
function storeList(stores){
 if(!stores.length)return empty('Chưa lấy được danh sách cửa hàng cho thành phố này.');
 const groups=[];
 for(const store of stores){
  const last=groups[groups.length-1];
  if(!last||last[0]!==store.place)groups.push([store.place,[store]]);
  else last[1].push(store);
 }
 return '<div class="store-list">'+groups.map(([place,rows])=>'<div class="store-group">'+(groups.length>1?'<h3>'+esc(place)+'</h3>':'')+rows.map(store=>'<a class="store-row" href="'+attr(store.url)+'" target="_blank" rel="noopener noreferrer"><img class="store-logo" src="'+attr(storeLogo(store))+'" data-fallback="'+attr(cartIcon)+'" alt="" aria-hidden="true" loading="lazy" decoding="async"><span><span class="listing-title">'+esc(store.name)+'</span><small>'+esc(store.address)+'</small></span></a>').join('')+'</div>').join('')+'</div>';
}
function cityIntroCard(fact){
 const intro=cityIntro(state.selectedState,state.selectedCity);
 const rows=[];
 if(intro?.region)rows.push(['Khu vực',intro.region]);
 if(fact?.population)rows.push(['Dân số',fact.population.toLocaleString('vi-VN')+' người']);
 if(fact?.vietnamese)rows.push(['Người Việt',fact.vietnamese]);
 if(!intro&&!rows.length)return '';
 return card(sectionTitle('Về '+state.selectedCity,intro?intro.text:'Vài số để biết thành phố này.')+(rows.length?factList(rows):''),'city-intro');
}
function livingPage(){
 if(!state.cityChosen)return home();
 const pack=lifeFor(state.selectedState,state.selectedCity);
 const fact=cityFact(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Cuộc sống')+empty('Chưa có hồ sơ cuộc sống cho địa điểm này.');
 const weather=pack.weather;
 const electric=electricFor(state.selectedState);
 const weatherCard=card(sectionTitle('Thời tiết','Nhiệt độ hiện tại từ cơ quan thời tiết Mỹ. Trung bình mùa từ số liệu khí tượng 1991–2020. Đơn vị hiển thị là °C.')+
  '<p class="weather-temp">'+tempC(weather.currentF)+(weather.currentText?' · '+esc(skyText[weather.currentText]||weather.currentText):'')+'</p>'+
  '<p class="meta">'+esc(weather.currentStationName)+' · ảnh chụp '+esc(lifeRetrieved)+'</p>'+
  '<div class="season-grid">'+[['Xuân',weather.springF,'Tháng 3–5','sage'],['Hè',weather.summerF,'Tháng 6–8','honey'],['Thu',weather.autumnF,'Tháng 9–11','peach'],['Đông',weather.winterF,'Tháng 12–2','sky']].map(([name,temp,months,tone])=>'<div class="season-col '+tone+'"><span>'+esc(name)+'</span><strong>'+tempC(temp)+'</strong><small>'+esc(months)+'</small></div>').join('')+'</div>');
 const groceryPreview=uniqueStores(pack.groceries,PREVIEW.stores);
 const groceryCard=card(sectionTitle('Đi chợ','Một mức tiền ăn cho hộ 4 người, chi phí bữa ăn gia đình Việt, và vài cửa hàng để hình dung.')+
  factList([['Chi phí ăn uống chuẩn · hộ 4 người',moneyMonth(foodPlan.monthly)+'/tháng']])+
  '<p class="lead">Đây là mức ăn uống chuẩn của Bộ Nông nghiệp Mỹ cho 2 người lớn và 2 thanh thiếu niên, không phải hóa đơn của một thành phố. Chi tiết nằm ở mục Chi phí sinh hoạt.</p>'+
  vietMealBlock()+
  storeList(groceryPreview)+moreNote(groceryPreview.length,pack.groceries.length,'cửa hàng'));
 const housingPack=housingFor(state.selectedState,state.selectedCity)||[];
 const rentalAll=housingPack.flatMap(city=>city.listings).slice().sort((a,b)=>a.price-b.price||a.name.localeCompare(b.name));
 const move=moveCard(pack,fact);
 const healthRows=starterHealth(healthFor(state.selectedState));
 const healthCard=card(sectionTitle('Y tế và bảo hiểm','Chưa cần chọn bảo hiểm trước khi đi. Đây chỉ là vài tên để biết sau này.')+
  (healthRows.length?healthRows.map(p=>'<div class="program-row health-ref"><h3>'+vi(p.title)+'</h3><p>'+vi(firstSentence(p.requirement))+'</p>'+sourceLink(p.url,'Mở trang chương trình')+'</div>').join(''):empty('Chưa có danh sách chương trình y tế cho bang này.')));
 const housingCard=card(sectionTitle('Nhà ở','Giá thuê trung bình và tin nhà từ 2 phòng ngủ dưới $2,000.')+
  factList([...housingRows(fact),['Hóa đơn điện trung bình',electric?moneyMonth(electric.billMonth)+'/tháng':'Chưa công bố']])+
  (rentalAll.length?'<p class="job-meta">'+rentalAll.length+' tin · cuộn để xem thêm</p>':'')+
  listingBlock(rentalAll,'Chưa có tin từ 2 phòng ngủ dưới $2,000 tại '+state.selectedCity+'.')+
  '<div class="button-row">'+button('Hỗ trợ thuê nhà và an toàn','housing:'+state.selectedState+':'+state.selectedCity,'secondary')+'</div>');
 const sources=[...lifeSources.filter(s=>!/CHIP|SNAP|WIC|LIHEAP|immigrants/.test(s.label)),...healthRows.map(p=>({label:p.title,url:p.url})),...pack.transit.map(s=>({label:s.name,url:s.url})),...(electric?electric.sources:[])];
 const uniq=[];const seen=new Set();
 for(const s of sources){if(seen.has(s.url))continue;seen.add(s.url);uniq.push(s)}
 const seasonStrip=kit('season-strip',{title:'Bốn mùa tại '+state.selectedCity,note:'Nhiệt độ trung bình mùa từ số liệu khí tượng 1991–2020, hiển thị bằng °C.',seasons:[['Xuân','🌱',tempC(weather.springF),'sage'],['Hè','☀',tempC(weather.summerF),'honey'],['Thu','🍂',tempC(weather.autumnF),'peach'],['Đông','❄',tempC(weather.winterF),'sky']]});
 const body=cityIntroCard(fact)+seasonStrip+weatherCard+groceryCard+move+healthCard+housingCard+sourceStatus(uniq,lifeRetrieved);
 return cityCrumb('Cuộc sống')+pageHead('Cuộc sống tại '+state.selectedCity,'Thời tiết, ăn uống, đi lại, nhà ở và sức khỏe.')+railLayout(body);
}
function starterHealth(rows){
 return rows.filter((p,i)=>i<2||p.title==='Medicare'||p.title==='Trung tâm y tế cộng đồng');
}
function carCard(item){
 const thumb=item.thumbnail&&/^https:\/\//.test(item.thumbnail)?item.thumbnail:'/assets/icons/car.svg';
 return '<a class="car-card" href="'+attr(item.url)+'" target="_blank" rel="noopener noreferrer"><img class="car-thumb" src="'+attr(thumb)+'" data-fallback="/assets/icons/car.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"><span><span class="listing-title">'+esc(displayName(item.title))+'</span><small>'+esc(item.location||item.site)+' · '+esc(item.source)+'</small></span><span class="listing-price">'+esc(item.priceLabel)+'</span></a>';
}
function carsPage(){
 if(!state.cityChosen)return home();
 const pack=lifeFor(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Xe đã qua sử dụng')+empty('Chưa có tin bán xe cho địa điểm này.');
 const body=card(sectionTitle('Tin bán xe tại '+state.selectedCity,'Ảnh chụp ngày '+lifeRetrieved+'. Giá và tình trạng tin có thể đổi.')+
  (pack.cars.length?'<div class="car-scroll" tabindex="0" aria-label="Tin bán xe"><div class="car-list">'+pack.cars.map(carCard).join('')+'</div></div>':empty('Chưa có tin bán xe cho địa điểm này.')))+
  sourceStatus([{label:'Tin bán xe Craigslist',url:pack.craigslistUrl},{label:'Chi phí lái xe trung bình 2026',url:carOwnership.url}],lifeRetrieved);
 return cityCrumb('Xe đã qua sử dụng')+pageHead('Xe đã qua sử dụng · '+state.selectedCity,'Tin bán xe, kèm giá và nơi đăng.')+railLayout(body);
}
function jobItem(job){
 const company=job.company?job.company+' · ':'';
 const payHelp=job.salaryKind==='estimate'&&job.blsUrl?'<a class="button secondary" href="'+attr(job.blsUrl)+'" target="_blank" rel="noopener noreferrer">Xem mức lương trung bình</a>':'';
 return '<details class="job-item"><summary><span><span class="listing-title">'+esc(displayTitle(job.title))+'</span><span class="job-meta">'+esc(company+job.location)+'</span><span class="job-pay">'+vi(job.salaryLabel)+'</span></span></summary><p class="job-desc">'+vi(jobBlurb(job.description))+'</p><div class="link-list"><a class="button secondary" href="'+attr(job.url)+'" target="_blank" rel="noopener noreferrer">Xem tin gốc · '+vi(job.sourceLabel)+'</a>'+payHelp+'</div></details>';
}
function jobLevelBlock(level, jobs, placeName){
 const list=jobs.length?'<div class="job-scroll" tabindex="0" aria-label="'+attr(level.name)+'"><div class="job-list">'+jobs.map(jobItem).join('')+'</div></div>':empty('Chưa lấy được tin '+level.name.toLowerCase()+' tại '+placeName+' trong ảnh chụp này.');
 return '<section class="job-level '+level.id+'"><h3>'+esc(level.name)+'<span class="job-meta">'+jobs.length+' tin · cuộn để xem thêm</span></h3>'+list+'</section>';
}
function englishItem(item){
 const meta=[item.org,item.address,item.phone].filter(Boolean).join(' · ');
 return '<div class="program-row"><h3>'+vi(item.name)+'</h3>'+(meta?'<p class="meta">'+vi(meta)+'</p>':'')+'<p>'+vi(firstSentence(item.how))+'</p>'+sourceLink(item.url,item.sourceLabel||'Xem trang nguồn')+'</div>';
}
function englishCityBlock(city,kind){
 const all=city[kind]||[];
 const items=take(all,PREVIEW.english);
 const list=items.length?items.map(englishItem).join('')+moreNote(items.length,all.length,'nơi học'):empty(kind==='offline'?'Chưa có chương trình tại chỗ đã kiểm chứng cho '+city.name+'.':'Chưa có thư viện hoặc trung tâm cộng đồng đã kiểm chứng cho '+city.name+'.');
 return '<div class="school-group"><h3>'+esc(city.name)+', '+esc(city.state)+'</h3>'+list+'</div>';
}
function englishPage(){
 if(!state.cityChosen)return home();
 const pack=englishFor(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Tiếng Anh')+empty('Chưa có hồ sơ học tiếng Anh cho địa điểm này.');
 const names=pack.map(c=>c.name).join(', ');
 const sources=[...englishSources];
 const seen=new Set(sources.map(s=>s.url));
 for(const city of pack){
  for(const item of [...take(city.offline,PREVIEW.english),...take(city.community,PREVIEW.english)]){
   if(seen.has(item.url))continue;
   seen.add(item.url);
   sources.push({label:item.name+' · '+city.name,url:item.url});
  }
 }
 const firstOnline=take(onlinePrograms,1)[0];
 const ticket=firstOnline?kit('class-ticket',{id:'english-online',title:plainVi(firstOnline.name),provider:plainVi(firstOnline.org||'Học trực tuyến'),schedule:'Có thể bắt đầu từ bây giờ',cost:'Xem trang chương trình',status:'Trước khi đi',icon:'chat',theme:'sky',save:false}):'';
 const online=card(sectionTitle('Học tiếng Anh trực tuyến','Có thể bắt đầu từ bây giờ, trước khi sang Mỹ.')+take(onlinePrograms,3).map(englishItem).join(''));
 const offline=card(sectionTitle('Học tại chỗ','Khi đến nơi, đây là vài chỗ có thể hỏi lớp người lớn.')+pack.map(city=>englishCityBlock(city,'offline')).join(''));
 const community=card(sectionTitle('Thư viện và trung tâm cộng đồng','Khi đến nơi, thư viện thường có lớp hoặc nhóm luyện nói.')+pack.map(city=>englishCityBlock(city,'community')).join(''));
 const body=ticket+online+offline+community+sourceStatus(sources.slice(0,12),englishRetrieved);
 return cityCrumb('Tiếng Anh')+pageHead('Học tiếng Anh tại '+state.selectedCity,'Học trên mạng từ bây giờ. Khi đến '+names+', có lớp gần nhà.')+railLayout(body);
}
function financeFigures(place){
 const electric=electricFor(state.selectedState);
 const sales=salesTaxFor(place.name);
 const deposit=depositFor(place.state);
 const cars=state.financeCars;
 const transport=cars*carOwnership.monthly;
 const phone=familyFour.phoneAnnual/12;
 const clothes=familyFour.apparelAnnual/12;
 const foodTax=sales?foodPlan.monthly*sales.foodRate:0;
 const living=place.fmr2br+foodPlan.monthly+foodTax+(electric?electric.billMonth:0)+familyFour.healthcareMonthly+phone+clothes+transport;
 const grossYear=grossNeeded(place.state,living*12);
 const taxMonth=taxOnGross(place.state,grossYear)/12;
 const month=living+taxMonth;
 const year=month*12;
 const firstRent=place.fmr2br;
 const firstDeposit=deposit&&deposit.months?deposit.months*place.fmr2br:0;
 const firstHome=familyFour.furnishingsAnnual;
 const firstTotal=firstRent+firstDeposit+firstHome;
 return {place,deposit,firstTotal,month,year,firstRows:[
  ['Tiền thuê tháng đầu',moneyMonth(firstRent)],
  ['Tiền cọc nhà',deposit&&deposit.months?moneyMonth(firstDeposit)+' · '+deposit.label:deposit?deposit.label:'Chưa công bố'],
  ['Đồ dùng nhà lần đầu',moneyMonth(firstHome)]
 ],monthRows:[
  ['Nhà ở · căn 2 phòng ngủ',moneyMonth(place.fmr2br)+'/tháng'],
  ['Ăn uống · hộ 4 người',moneyMonth(foodPlan.monthly)+'/tháng'],
  ['Thuế bán hàng trên thực phẩm',sales?(foodTax?moneyMonth(foodTax)+'/tháng · '+taxPct(sales.foodRate):'Thực phẩm được miễn thuế'):'Chưa công bố'],
  ['Điện · trung bình bang',electric?moneyMonth(electric.billMonth)+'/tháng':'Chưa công bố'],
  ['Y tế · hộ 4 người',moneyMonth(familyFour.healthcareMonthly)+'/tháng'],
  ['Điện thoại · hộ 4 người',moneyMonth(phone)+'/tháng'],
  ['Quần áo · hộ 4 người',moneyMonth(clothes)+'/tháng'],
  ['Xe',cars?cars+' xe · '+moneyMonth(transport)+'/tháng':'Không tính xe'],
  ['Thuế thu nhập, lương hưu và y tế 2026',moneyMonth(taxMonth)+'/tháng'],
  ['Thuế bán hàng tại '+place.name,sales?taxPct(sales.rate):'Chưa công bố']
 ]};
}
function financeSummary(figures){
 return '<div class="budget-summary">'+figures.map((fig,i)=>'<article class="budget-stat" id="finance-city-'+i+'">'+(figures.length>1?'<h3>'+esc(fig.place.name)+'</h3>':'')+
  '<div class="budget-stat-grid"><div><small>Lần đầu đến</small><strong>'+moneyMonth(fig.firstTotal)+'</strong></div><div><small>Mỗi tháng</small><strong>'+moneyMonth(fig.month)+'</strong></div><div><small>Mỗi năm</small><strong>'+moneyMonth(fig.year)+'</strong></div></div>'+
  '<button class="text-button" data-action="jump:finance-detail-'+i+'">Xem chi tiết '+esc(fig.place.name)+'</button></article>').join('')+'</div>';
}
function financeCityCard(fig,i){
 const place=fig.place,deposit=fig.deposit;
 return card('<div id="finance-detail-'+i+'">'+sectionTitle(place.name+', '+place.state,'Giá thuê nhà chuẩn của chính phủ năm 2026 cho '+place.fmrArea+'.')+
  '<div class="budget-jumps">'+button('Lần đầu đến','jump:finance-first-'+i,'secondary')+button('Hàng tháng','jump:finance-month-'+i,'secondary')+'</div>'+
  '<div class="budget-block" id="finance-first-'+i+'"><h3>Lần đầu đến</h3>'+
  '<p class="budget-total">'+moneyMonth(fig.firstTotal)+'</p>'+
  '<p class="budget-year">Tiền mặt cần có khi nhận nhà'+(deposit&&deposit.months?'':' · chưa gồm tiền cọc theo hợp đồng')+'.</p>'+
  '<details class="budget-details"><summary>Xem từng khoản lần đầu</summary>'+factList(fig.firstRows)+(deposit?'<p class="lead">'+esc(deposit.note)+'</p>':'')+'</details></div>'+
  '<div class="budget-block" id="finance-month-'+i+'"><h3>Hàng tháng để duy trì</h3>'+
  '<p class="budget-total">'+moneyMonth(fig.month)+'<span class="caption"> / tháng</span></p>'+
  '<p class="budget-year">Khoảng '+moneyMonth(fig.year)+' / năm, gồm thuế. Đây là thu nhập trước thuế hộ cần có để đủ sống.</p>'+
  '<details class="budget-details"><summary>Xem từng khoản hàng tháng</summary>'+financeMonthList(fig.monthRows)+'</details></div>'+
  '<p class="lead">Thuế ước tính cho vợ chồng khai chung, giảm trừ chuẩn năm 2026, chưa trừ tín dụng thuế con. Quần áo và điện thoại lấy từ mức chi tiêu trung bình đã gồm thuế lúc mua.</p></div>');
}
function financePage(){
 if(!state.cityChosen)return home();
 const pack=housingFor(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Chi phí sinh hoạt')+empty('Chưa có ước tính chi phí sinh hoạt cho địa điểm này.');
 const names=pack.map(c=>c.name).join(', ');
 const cars=state.financeCars;
 const toggle='<div class="budget-toggle" role="group" aria-label="Số xe trong hộ">'+
  [['0','Không xe'],['1','1 xe'],['2','2 xe']].map(([n,label])=>'<button class="button '+(String(cars)===n?'primary':'secondary')+'" data-action="finance-cars:'+n+'">'+label+'</button>').join('')+
  '</div>';
 const figures=pack.map(financeFigures);
 const intro=card(sectionTitle('Hộ 4 người cần khoảng bao nhiêu?','Xem tiền lần đầu đến và chi phí hàng tháng, gồm thuế, điện thoại và quần áo. Bấm số xe để đổi tổng.')+toggle+
  financeSummary(figures)+
  '<p class="lead">Hộ mẫu: 2 người lớn và 2 thanh thiếu niên. Ăn uống theo kế hoạch mức trung bình tháng 11/2026. Xe theo chi phí lái xe trung bình 2026.</p>');
 const deposit=depositFor(state.selectedState);
 const sources=[
  {label:'Giá thuê nhà chuẩn của chính phủ năm 2026',url:'https://www.huduser.gov/portal/datasets/fmr.html'},
  {label:'Kế hoạch ăn uống tháng 11/2026',url:foodPlan.url},
  {label:'Thống kê điện năng Mỹ',url:'https://www.eia.gov/electricity/annual/'},
  {label:'Chi tiêu hộ 4 người 2025',url:familyFour.url},
  {label:'Chi phí lái xe trung bình 2026',url:carOwnership.url},
  {label:'Thuế liên bang 2026',url:federalTax.url},
  {label:'Thuế lương hưu và y tế người lớn tuổi 2026',url:ficaTax.url},
  {label:'Thuế thu nhập '+state.selectedState,url:stateIncomeTax[state.selectedState].url},
  ...(state.selectedState==='CA'?[{label:'Bảo hiểm khuyết tật California 2026',url:stateIncomeTax.CA.sdiUrl}]:[]),
  {label:'Thuế bán hàng địa phương',url:(salesTaxFor(pack[0].name)||{}).url||'https://www.irs.gov/'},
  ...(deposit?[{label:'Luật tiền cọc nhà',url:deposit.url}]:[])
 ];
 const body=intro+figures.map(financeCityCard).join('')+sourceStatus(sources,taxRetrieved);
 return cityCrumb('Chi phí sinh hoạt')+pageHead('Chi phí sinh hoạt tại '+state.selectedCity,'Tiền lúc mới đến và tiền mỗi tháng, cho nhà 4 người tại '+names+'.')+railLayout(body);
}
function careerPage(){
 if(!state.cityChosen)return home();
 const pack=jobsFor(state.selectedState,state.selectedCity);
 if(!pack)return cityCrumb('Nghề nghiệp')+empty('Chưa có hồ sơ việc làm cho địa điểm này.');
 const names=pack.map(c=>c.name).join(', ');
 const seenJobs=new Set();
 const jobs=pack.flatMap(city=>city.jobs||[]).filter(job=>{
  if(seenJobs.has(job.url))return false;
  seenJobs.add(job.url);
  return true;
 });
 const sources=[...jobSources.filter(s=>!/High Point|Rock Hill/.test(s.label))];
 const seen=new Set(sources.map(s=>s.url));
 for(const city of pack){
  for(const link of jobSearchLinks(city)){
   if(seen.has(link.url))continue;
   seen.add(link.url);
   sources.push(link);
  }
  for(const job of city.jobs){
   if(seen.has(job.url))continue;
   seen.add(job.url);
   sources.push({label:displayTitle(job.title)+' · '+city.name,url:job.url});
  }
 }
 const body=card(sectionTitle('Việc làm tại '+state.selectedCity,'Ba nhóm Dễ, Trung bình, Khó. Mỗi nhóm có nhiều tin để cuộn xem.')+
  '<p class="geo-note">Ảnh chụp ngày '+esc(jobRetrieved)+'. Tin có thể đã đóng. Nếu tin không ghi lương thì dùng mức lương trung bình toàn quốc và ghi rõ là ước tính.</p>'+
  (jobs.length?careerLevels.map(level=>jobLevelBlock(level,jobs.filter(job=>jobLevel(job)===level.id),names)).join(''):empty('Chưa lấy được tin tuyển dụng công khai tại '+names+'.')))+
  sourceStatus(sources.slice(0,10),jobRetrieved);
 return cityCrumb('Nghề nghiệp')+pageHead('Nghề nghiệp tại '+state.selectedCity,'Việc đang tuyển tại '+names+', chia theo Dễ, Trung bình, Khó.')+railLayout(body);
}
function withNext(html){
 const next=nextStop();
 const marker='<header class="page-heading"';
 const at=html.indexOf(marker);
 const body=at>=0?html.slice(0,at)+cityRoadmap()+chapterStrip()+html.slice(at):cityRoadmap()+chapterStrip()+html;
 return body+backBar()+(next?'<div class="button-row journey-next">'+button(next.label,next.action,'primary')+'</div>':'');
}
function sectionPage(){
 if(!state.cityChosen)return home();
 if(state.section==='education')return withNext(educationSection());
 if(state.section==='living')return withNext(livingPage());
 if(state.section==='career')return withNext(careerPage());
 if(state.section==='english')return withNext(englishPage());
 if(state.section==='finance')return withNext(financePage());
 return withNext(topicSection());
}
function resourcePage(){
 const item=articleByTitle(state.articleTitle)||articles['Công việc trong nhà máy'];
 const heading=item.tag&&/[A-Za-z]{6,}/.test(item.title)&&!/[A-Za-z]{8,}/.test(item.tag)?item.tag:item.title;
 const article=card('<div class="article-top"><div><h1>'+vi(heading)+'</h1><span class="topic-tag">'+vi(item.tag)+'</span></div>'+button('↗ Xem nguồn chính thức','source','sky')+'</div>'+pic(artwork.manufacturing,'Minh họa cho bài '+heading,'article-cover')+
 item.sections.map(([h,ic,col,ls])=>'<div class="article-row"><div class="article-label '+col+'">'+icon(ic)+'<span class="listing-title">'+vi(h)+'</span></div><ul>'+ls.map(x=>'<li>'+vi(x)+'</li>').join('')+'</ul></div>').join('')+sourceStatus(item.sources,articleRetrieved),'article');
 let q;
 if(!item.question){q=empty('Bài này không có câu hỏi khám phá.')}
 else if(state.answerStatus){q=empty(state.answerStatus==='skip'?'Bạn đã bỏ qua câu hỏi.':state.answerStatus==='private'?'Đã giữ câu trả lời riêng trong phiên mẫu.':'Đã chia sẻ câu trả lời trong phiên mẫu nội bộ; không gửi qua mạng.')+button('Thử lại','reset-question','secondary')}
 else{q='<div class="question-text">Bạn có cân nhắc làm ca đêm không?</div><div class="options" role="group" aria-label="Lựa chọn của bạn">'+questionOptions.map((o,i)=>'<button class="option '+o.color+(state.choice===i?' chosen':'')+'" aria-pressed="'+(state.choice===i)+'" data-action="choice:'+i+'">'+icon(o.icon)+'<span>'+esc(o.label)+'</span>'+(state.choice===i?'<span class="selected-mark">✓</span>':'')+'</button>').join('')+'</div><div class="button-row">'+button('Lưu riêng','answer:private','primary',state.choice===null?'disabled':'')+button('Chia sẻ','answer:share','secondary',state.choice===null?'disabled':'')+button('Bỏ qua','answer:skip','ghost')+'</div><p class="caption center">Câu hỏi không bắt buộc.</p>'}
 const side=card('<div class="question-illustration">'+pic(artwork.reader,'Mít ngồi đọc và ghi chép','cover')+'<div class="question-bubble">Bạn nghĩ sao?</div></div>'+q,'question-card');
 const chapter=chapters.find(x=>x.id===item.chapter);
 return (state.cityChosen?cityCrumb(heading):pageNav(heading))+'<div class="flow">'+article+side+'</div>';
}
function comparePage(){
 const picks=state.comparison.length?state.comparison:[];
 const rows=['Nhà ở','Việc làm','Trường trung học','Đại học'];
 const table=picks.length?'<div class="table-scroll"><table><thead><tr><th>Tiêu chí</th>'+picks.map(p=>{const f=cityFact(p.state,p.name);return '<th>'+esc(p.name)+'<br><small>'+esc(stateByCode(p.state).name)+'</small></th>'}).join('')+'</tr></thead><tbody>'+rows.map(n=>'<tr><th>'+n+'</th>'+picks.map(p=>{const f=cityFact(p.state,p.name);const c=schoolCounts(p.state,p.name);let v=f?f.compare[n]:'Đang cập nhật';if(n==='Trường trung học'&&c)v=c.high+' trường trung học';if(n==='Đại học'&&c)v=c.university+' đại học · '+c.community+' cao đẳng';return '<td>'+esc(v)+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>'+sourceStatus([{label:'Cục điều tra dân số Mỹ 2024',url:'https://www.census.gov/programs-surveys/acs'},...schoolSources],cityRetrieved):empty('Bạn chưa chọn thành phố. Mở hồ sơ một thành phố rồi thêm vào so sánh.');
 const postcards=picks.length>=2?kit('compare-postcards',{id:'compare-city',left:{title:picks[0].name,folder:'states',image:String(picks[0].state||'tx').toLowerCase(),tag:'Đang tìm hiểu'},right:{title:picks[1].name,folder:'states',image:String(picks[1].state||'nc').toLowerCase(),tag:'Đang tìm hiểu'},description:'So sánh nhà ở, việc làm và trường học trước khi chọn nơi đến.'}):'';
 const kitTable=picks.length?kit('comparison-table',{title:'So sánh lựa chọn',columns:picks.map(p=>p.name),rows:rows.map(n=>[n,...picks.map(p=>{const f=cityFact(p.state,p.name);const c=schoolCounts(p.state,p.name);let v=f?f.compare[n]:'Đang cập nhật';if(n==='Trường trung học'&&c)v=c.high+' trường trung học';if(n==='Đại học'&&c)v=c.university+' đại học · '+c.community+' cao đẳng';return v})]),note:'Số liệu từ hồ sơ thành phố đã có nguồn. Mở từng thành phố để đọc chi tiết.'}):'';
 return pageNav('So sánh')+pageHead('So sánh thành phố','Xem nhà ở, việc làm và trường học cạnh nhau.',button('Chọn địa điểm','nav:home','secondary'))+railLayout(postcards+kitTable+card(table),kit('companion-note',{id:'compare-may',pose:'thinking',title:'Mít cùng bạn!',message:'Không cần chọn ngay. So sánh nhà ở, việc làm và trường học rồi quyết định.',theme:'lilac',cta:'Chọn thành phố'}));
}
function backpack(){
 const saved=[...state.saved.values()];
 const citiesSaved=saved.filter(item=>item.kind==='city');
 const body=saved.length?card(saved.map(s=>'<div class="saved-row">'+icon(s.kind==='city'?'map':'books')+'<div><span class="listing-title">'+esc(s.name)+'</span><p>'+esc(s.kind==='city'?'Thành phố · '+stateByCode(s.state).name:s.kind==='school'?'Trường học · '+s.city:'Tài liệu có nguồn')+'</p></div>'+button('Mở',s.kind==='city'?'city:'+s.state+':'+s.name:s.kind==='school'?'school:'+s.state+':'+s.city+':'+s.level+':'+s.id:'topic:'+s.name,'secondary')+button('Bỏ lưu','unsave:'+s.key,'ghost')+'</div>').join(''))+(citiesSaved.length?kit('shortlist-tray',{id:'pack-cities',title:'Thành phố đã lưu',items:citiesSaved.map(item=>({id:item.state+':'+item.name,name:item.name,folder:'states',image:String(item.state||'tx').toLowerCase()}))}):''):kit('empty-state',{id:'empty-saves',title:'Hành trang còn trống',message:'Hãy lưu thành phố hoặc tài liệu hữu ích để xem lại sau.',pose:'map',cta:'Về bản đồ'});
 return pageNav('Hành trang')+pageHead('Hành trang của bạn','Thành phố và tài liệu bạn đã lưu để xem lại.')+railLayout(body,kit('companion-note',{id:'pack-may',pose:'wave',title:'Mít cùng bạn!',message:'Lưu những điều hữu ích để mở lại sau.',theme:'sage',cta:'Về bản đồ'}));
}
function quizLearner(){
 const user=currentUser();
 return !!(user&&(user.role==='family'||isAdminUser()));
}
function quizLogList(items){
 return items.length?items.map(item=>'<div class="goal-row"><div><h3>'+vi(item.prompt)+'</h3><p>'+vi(item.answer?item.answer.choice_label:'Chưa trả lời')+'</p></div></div>').join(''):empty('Chưa có câu hỏi nào được lưu.');
}
function quizDialogHtml(){
 const may='<div class="ha-ui"><aside class="ha-companion-note ha-tone-honey quiz-may">'+mascot('thinking')+'<div><h2 id="quiz-dialog-title">Mít hỏi một chút</h2><p>Chọn câu gần với bạn nhất. Không có đáp án đúng hay sai.</p></div></aside></div>';
 if(!quizQuestion)return may+'<p class="auth-error">'+esc(quizError||'Chưa tạo được câu hỏi.')+'</p><div class="button-row">'+button('Thử lại','quiz-next','primary',quizBusy?'disabled':'')+'</div>';
 return may+'<div class="question-text">'+vi(quizQuestion.prompt)+'</div><div class="options" role="group" aria-label="Lựa chọn của bạn">'+quizQuestion.options.map((label,i)=>'<button class="option '+(quizChoice===i?'chosen':'')+'" aria-pressed="'+(quizChoice===i)+'" data-action="quiz-choice:'+i+'" '+(quizBusy?'disabled':'')+'><span>'+vi(label)+'</span>'+(quizChoice===i?'<span class="selected-mark">✓</span>':'')+'</button>').join('')+'</div>'+(quizError?'<p class="auth-error">'+esc(quizError)+'</p>':'')+(quizBusy?'<p class="caption">Đang lưu câu trả lời…</p>':'');
}
function renderQuizDialog(){
 const box=byId('quiz-dialog-content');
 if(box)box.innerHTML=quizDialogHtml();
}
function showQuizDialog(){
 const dialogEl=byId('quiz-dialog');
 renderQuizDialog();
 if(dialogEl&&!dialogEl.open&&typeof dialogEl.showModal==='function')dialogEl.showModal();
}
function hideQuizDialog(){
 const dialogEl=byId('quiz-dialog');
 if(dialogEl?.open)dialogEl.close();
}
function quizPage(){
 if(!quizLearner())return pageHead('Câu hỏi','Đăng nhập để xem câu hỏi bạn đã trả lời.')+card(button('Đăng nhập','nav:login','primary'));
 return pageNav('Câu hỏi')+pageHead('Câu hỏi','Câu hỏi bạn đã trả lời. Không có đáp án đúng hay sai.')+card(sectionTitle('Đã trả lời')+quizLogList(quizHistory));
}
function journey(){
 const items=[...state.learned];
 const citiesLearned=cities.filter(c=>state.learned.has('arrive:'+c.state+':'+c.name)||chapters.some(ch=>state.learned.has('section:'+c.state+':'+c.name+':'+ch.id)));
 const list=items.length?items.map(key=>{
  let title=key, note='Đã tìm hiểu';
  if(key.startsWith('arrive:')){const [,st,city]=key.split(':');title='Mở '+city;note=stateByCode(st).name}
  else if(key.startsWith('section:')){const parts=key.split(':');const chapter=chapters.find(c=>c.id===parts[3]);title=(chapter?chapter.name:'Chủ đề')+' · '+parts[2];note=stateByCode(parts[1]).name}
  else if(key.startsWith('school:')){title='Một ngôi trường';note='Học tập'}
  else if(key.startsWith('article:')){title=key.slice(8);note='Bài có nguồn'}
  return '<div class="goal-row">'+icon(key.startsWith('arrive:')?'map':'garden','large')+'<div><h3>'+esc(title)+'</h3><p>'+esc(note)+'</p></div></div>';
 }).join(''):empty('Chưa mở trang nào. Bấm bản đồ, rồi chọn một thành phố.');
 const cityCards=citiesLearned.length?citiesLearned.map(c=>{const prog=cityProgress(c.state,c.name);return '<div class="goal-row">'+icon('map')+'<div><h3>'+esc(c.name)+'</h3><p>'+prog.done+' / '+prog.total+' trạm · '+esc(stateByCode(c.state).name)+'</p>'+progress(prog.done,prog.total)+'</div>'+button('Mở','city:'+c.state+':'+c.name,'secondary')+'</div>'}).join(''):'';
 const garden=kit('progress-garden',{title:'Những mục đã xem',description:'Mỗi mục bạn mở là một bước tiến.',items:chapters.map(ch=>{
  const total=Math.max(1,citiesLearned.length);
  const done=citiesLearned.filter(c=>state.learned.has('section:'+c.state+':'+c.name+':'+ch.id)).length;
  return {name:ch.name,done,total:citiesLearned.length?total:1};
 })});
 const timeline=items.length?kit('milestone-timeline',{title:'Những bước đã đi qua',items:items.slice(-6).reverse().map(key=>{
  let title=key;
  if(key.startsWith('arrive:')){const [,st,city]=key.split(':');title='Đã mở '+city}
  else if(key.startsWith('section:')){const parts=key.split(':');const chapter=chapters.find(c=>c.id===parts[3]);title='Đã tìm hiểu '+(chapter?chapter.name:'chủ đề')+' · '+parts[2]}
  else if(key.startsWith('school:'))title='Đã mở một ngôi trường';
  else if(key.startsWith('article:'))title='Đã đọc '+key.slice(8);
  return {title,date:'Đã tìm hiểu',done:true};
 }) }):kit('empty-state',{id:'empty-learn',title:'Chưa mở trang nào',message:'Bấm bản đồ, rồi chọn một thành phố.',pose:'map',cta:'Về bản đồ'});
 return pageNav('Đã xem')+pageHead('Kiến thức đã học','Mỗi trang bạn mở đều được ghi lại.')+railLayout(card(sectionTitle('Tiến độ hành trình')+'<div class="stat-num">'+knowledgeCount()+'</div>'+progress(Math.min(knowledgeCount(),12),12)+'<p>Càng xem nhiều, bạn càng nắm rõ nơi mình muốn đến.</p>')+garden+timeline+card(sectionTitle('Những điều đã tìm hiểu')+list)+(cityCards?card(sectionTitle('Thành phố đã mở')+cityCards):''));
}
function assetGallery(){
 const categories=['all',...new Set(manifest.map(x=>x.category))];const items=state.assetFilter==='all'?manifest:manifest.filter(x=>x.category===state.assetFilter);
 return pageHead('Thư viện đồ họa','Tất cả hình minh họa, có thể xem trước hoặc tải từng tệp.')+'<div class="filter-row">'+categories.map(c=>'<button class="filter '+(c===state.assetFilter?'active':'')+'" data-action="asset-filter:'+c+'">'+esc(c==='all'?'Tất cả':c)+'</button>').join('')+'</div>'+grid(items.map(x=>'<div class="asset-tile card"><button data-action="preview:'+x.path+'" class="asset-preview">'+pic('/assets/'+x.path,x.name,'contain')+'</button><h3>'+esc(x.name)+'</h3><small>'+esc(x.kind)+' · '+esc(x.width)+' × '+esc(x.height)+'</small><a class="button secondary" href="/assets/'+attr(x.path)+'" download>Tải xuống</a></div>').join(''),4,'assets-grid');
}
function metricValue(value,suffix=''){return formatMetric(value,suffix)}
function coverageLabel(coverage){
 if(!coverage)return 'Chưa đủ dữ liệu';
 if(coverage.consent==='off'||coverage.status==='consent_off')return 'Chưa có dữ liệu';
 if(coverage.status==='no_data')return 'Chưa đủ dữ liệu';
 if(coverage.gaps)return 'Đã ghi nhận · có khoảng đo bị thiếu';
 return 'Đã ghi nhận';
}
function familySummary(){
 if(!monitorCache||Array.isArray(monitorCache))return null;
 const rows=monitorCache.accounts?.length?monitorCache.accounts:monitorCache.workspaces||[];
 const picked=rows.find(row=>row.id===monitorAccount||row.workspace_id===monitorAccount);
 return picked?.summary||null;
}
function selectedAccount(){
 if(!monitorCache||Array.isArray(monitorCache))return null;
 const rows=monitorCache.accounts||[];
 return rows.find(row=>row.id===monitorAccount)||null;
}
function round2(n){
 return Math.round(Number(n)*100)/100;
}
function shareOf(part,whole){
 if(part==null||!whole)return null;
 return Math.round(1000*part/whole)/10;
}
function idleMinutes(family){
 if(family?.visible_minutes==null||family?.active_minutes==null)return null;
 return round2(Math.max(0,family.visible_minutes-family.active_minutes));
}
function stackedDayChart(days){
 if(!days?.length)return empty('Chưa đủ dữ liệu');
 const rows=days.map(d=>{
  const visible=d.visible_minutes||0;
  const active=d.active_minutes||0;
  const external=d.external_minutes||0;
  return {date:d.date,visible,active,external,idle:round2(Math.max(0,visible-active)),pct:shareOf(active,visible)};
 });
 if(!rows.some(d=>d.visible>0||d.active>0))return empty('Chưa đủ dữ liệu');
 let cumV=0,cumA=0;
 const series=rows.map(d=>{
  cumV=round2(cumV+d.visible);
  cumA=round2(cumA+d.active);
  return {...d,cum_visible:cumV,cum_active:cumA};
 });
 const max=Math.max(...series.map(d=>d.visible),0.1);
 const padL=40,padR=10,padT=12,padB=34;
 const w=Math.max(640,series.length*52+padL+padR),h=228;
 const innerW=w-padL-padR,innerH=h-padT-padB;
 const slot=innerW/series.length;
 const step=series.length>20?7:series.length>10?2:1;
 const axis=[0,1,2,3,4].map(i=>{
  const t=max*i/4;
  const y=padT+innerH-(t/max)*innerH;
  return '<line x1="'+padL+'" y1="'+y+'" x2="'+(w-padR)+'" y2="'+y+'" stroke="#eee7db"/><text class="dash-axis" x="'+(padL-6)+'" y="'+(y+4)+'" text-anchor="end">'+esc(String(round2(t)))+'</text>';
 }).join('');
 const bars=series.map((d,i)=>{
  const x=padL+i*slot;
  const bw=Math.max(8,slot*0.62);
  const bx=x+(slot-bw)/2;
  const idleH=(d.idle/max)*innerH;
  const actH=(d.active/max)*innerH;
  const show=i===0||i===series.length-1||i%step===0;
  const title=d.date+' · visible '+d.visible+' · active '+d.active+' · idle '+d.idle+' · '+(d.pct==null?'—':d.pct+'%');
  return '<g><title>'+esc(title)+'</title><rect x="'+bx+'" y="'+(padT+innerH-idleH-actH)+'" width="'+bw+'" height="'+idleH+'" fill="#c5d7b4"/><rect x="'+bx+'" y="'+(padT+innerH-actH)+'" width="'+bw+'" height="'+actH+'" rx="2" fill="#2b745e"/>'+(show?'<text class="dash-axis" x="'+(x+slot/2)+'" y="'+(h-8)+'" text-anchor="middle">'+esc(d.date.slice(5).replace('-','/'))+'</text>':'')+'</g>';
 }).join('');
 const table='<div class="table-scroll dash-day-table"><table><thead><tr><th>date</th><th>visible_minutes</th><th>active_minutes</th><th>idle_minutes</th><th>external_minutes</th><th>active_proportion</th><th>cum_visible</th><th>cum_active</th></tr></thead><tbody>'+series.map(d=>'<tr><td>'+esc(d.date)+'</td><td>'+esc(String(d.visible))+'</td><td>'+esc(String(d.active))+'</td><td>'+esc(String(d.idle))+'</td><td>'+esc(String(d.external))+'</td><td>'+esc(d.pct==null?'—':d.pct+'%')+'</td><td>'+esc(String(d.cum_visible))+'</td><td>'+esc(String(d.cum_active))+'</td></tr>').join('')+'</tbody></table></div>';
 return '<div class="dash-chart-scroll"><svg class="dash-bars dash-stack" style="min-width:'+w+'px" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Phút hiện trên app và phút chủ động theo ngày">'+axis+bars+'</svg></div><div class="dash-legend-row"><span><i class="dash-swatch active"></i>active_minutes</span><span><i class="dash-swatch visible"></i>idle = visible − active</span></div>'+table;
}
function formatWhen(iso){
 if(!iso)return '—';
 const t=Date.parse(iso);
 if(!Number.isFinite(t))return '—';
 return new Intl.DateTimeFormat('vi-VN',{timeZone:REPORT_TZ,dateStyle:'short',timeStyle:'short'}).format(new Date(t));
}
function sessionTable(rows){
 const list=Array.isArray(rows)?rows:[];
 if(!list.length)return empty('Chưa có phiên đăng nhập trong kỳ này.');
 const fmt=v=>v==null||v===''?'—':String(v);
 return '<div class="table-scroll dash-day-table"><table><thead><tr><th>Thời gian đăng nhập</th><th>Địa chỉ IP</th><th>Vị trí</th><th>Thời gian trên màn hình</th><th>Thời gian chủ động</th><th>Bắt đầu phiên</th><th>Lần cuối</th></tr></thead><tbody>'+
  list.map(row=>'<tr><td>'+esc(formatWhen(row.login_at||row.started_at))+'</td><td>'+esc(fmt(row.ip))+'</td><td>'+esc(fmt(row.location||[row.city,row.region,row.country].filter(Boolean).join(', ')))+'</td><td>'+esc(row.screen_minutes==null?'—':row.screen_minutes+' phút')+'</td><td>'+esc(row.active_minutes==null?'—':row.active_minutes+' phút')+'</td><td>'+esc(formatWhen(row.started_at))+'</td><td>'+esc(formatWhen(row.ended_at||row.last_seen_at))+'</td></tr>').join('')+
  '</tbody></table></div>';
}
function dailyGrainTable(rows){
 const list=Array.isArray(rows)?rows:[];
 if(!list.length)return empty(memberDailyLoading?'Đang tải daily grain…':'Chưa có daily grain. Scheduler ghi một hàng mỗi 24 giờ.');
 const fmt=v=>v==null||v===''?'—':String(v);
 const latest=list[list.length-1]?.calculated_at;
 const note=latest?'snapshot '+latest:'';
 const table='<div class="table-scroll dash-day-table"><table><thead><tr><th>date</th><th>visible_minutes</th><th>active_minutes</th><th>active_proportion</th><th>engaged_sessions</th><th>meaningful_resources</th><th>topics_explored</th><th>cities_explored</th><th>progress_outcomes</th><th>search_count</th><th>events</th></tr></thead><tbody>'+
  list.map(row=>{
   const family=row.family||{};
   const vis=row.visible_minutes??family.visible_minutes;
   const act=row.active_minutes??family.active_minutes;
   const pct=row.active_proportion??family.active_proportion;
   return '<tr><td>'+esc(String(row.date||'').slice(0,10))+'</td><td>'+esc(fmt(vis))+'</td><td>'+esc(fmt(act))+'</td><td>'+esc(pct==null?'—':pct+'%')+'</td><td>'+esc(fmt(row.engaged_sessions??family.engaged_sessions))+'</td><td>'+esc(fmt(row.meaningful_resources??family.meaningful_resources))+'</td><td>'+esc(fmt(row.topics_explored??family.topics_explored))+'</td><td>'+esc(fmt(row.cities_explored??family.cities_explored))+'</td><td>'+esc(fmt(row.progress_outcomes??family.progress_outcomes))+'</td><td>'+esc(fmt(row.search_count??family.search_count))+'</td><td>'+esc(fmt(row.events??row.coverage?.events))+'</td></tr>';
  }).join('')+'</tbody></table></div>';
 return (note?'<p class="dash-status-text">'+esc(note)+'</p>':'')+table;
}
function fmt(value,suffix=''){
 if(value==null)return '—';
 return String(value)+suffix;
}
function compositionBar(family){
 const visible=Number(family?.visible_minutes)||0;
 const active=Number(family?.active_minutes)||0;
 const idle=Math.max(0,visible-active);
 if(!visible&&!active)return empty('Chưa đủ dữ liệu');
 const a=shareOf(active,visible)||0;
 const q=shareOf(idle,visible)||0;
 return '<div class="dash-comp" role="img" aria-label="active vs idle trong visible_minutes"><div class="dash-comp-bar"><span style="width:'+a+'%"></span><i style="width:'+q+'%"></i></div><div class="dash-comp-legend"><span>active '+esc(fmt(round2(active),' min'))+' · '+esc(fmt(family?.active_proportion,'%'))+'</span><span>idle '+esc(fmt(round2(idle),' min'))+' · '+esc(fmt(q,'%'))+'</span><span>visible '+esc(fmt(round2(visible),' min'))+'</span></div></div>';
}
function weekdayBars(days){
 if(!days?.length)return empty('Chưa đủ dữ liệu');
 const names=['CN','T2','T3','T4','T5','T6','T7'];
 const buckets=names.map(name=>({name,visible:0,active:0,n:0}));
 for(const d of days){
  const i=new Date(d.date+'T12:00:00').getDay();
  buckets[i].visible+=d.visible_minutes||0;
  buckets[i].active+=d.active_minutes||0;
  buckets[i].n+=1;
 }
 const max=Math.max(...buckets.map(b=>b.visible),0.1);
 const w=420,h=160,padL=28,padB=24,padT=8,innerH=h-padT-padB,slot=(w-padL-8)/7;
 const bars=buckets.map((b,i)=>{
  const x=padL+i*slot;
  const visH=(b.visible/max)*innerH;
  const actH=(b.active/max)*innerH;
  return '<g><title>'+esc(b.name+' visible '+round2(b.visible)+' active '+round2(b.active)+' n='+b.n)+'</title><rect x="'+(x+6)+'" y="'+(padT+innerH-visH)+'" width="'+Math.max(8,slot*0.28)+'" height="'+visH+'" fill="#b7c4b6"/><rect x="'+(x+8+slot*0.28)+'" y="'+(padT+innerH-actH)+'" width="'+Math.max(8,slot*0.28)+'" height="'+actH+'" fill="#2b745e"/><text class="dash-axis" x="'+(x+slot/2)+'" y="'+(h-6)+'" text-anchor="middle">'+esc(b.name)+'</text></g>';
 }).join('');
 return '<svg class="dash-week" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Phút theo thứ">'+bars+'<line x1="'+padL+'" y1="'+(padT+innerH)+'" x2="'+(w-8)+'" y2="'+(padT+innerH)+'" stroke="#d7d0c1"/></svg><div class="dash-legend-row"><span><i class="dash-swatch visible"></i>visible</span><span><i class="dash-swatch active"></i>active</span></div>';
}
function funnelViz(funnel){
 const steps=[['visited','Đã vào app',funnel?.visited],['active','Có ngày hoạt động',funnel?.active],['meaningful','Tài liệu có ý nghĩa',funnel?.meaningful],['outcome','Có tiến triển',funnel?.outcome]];
 if(steps.every(([, ,val])=>val==null))return empty('Chưa đủ dữ liệu');
 return '<div class="dash-funnel">'+steps.map(([id,label,val],i)=>{
  const prev=i?steps[i-1][2]:null;
  const rate=i===0||val==null||prev==null?null:!prev?0:Math.round(100*Number(val)/Number(prev));
  const width=100-i*16;
  return '<div class="dash-funnel-row"><div class="dash-funnel-bar" style="width:'+width+'%"><code>'+esc(id)+'</code><strong>'+esc(val==null?'—':String(val))+'</strong><span>'+esc(label)+'</span></div>'+(i?'<small>conv '+esc(rate==null?'—':rate+'%')+'</small>':'')+'</div>';
 }).join('')+'</div>';
}
function rankBars(rows,suffix=''){
 if(!rows?.length)return empty('Chưa đủ dữ liệu');
 const total=rows.reduce((n,r)=>n+(Number(r.value)||0),0);
 const max=Math.max(...rows.map(r=>Number(r.value)||0),0.1);
 return '<div class="dash-hbars">'+rows.map(r=>{
  const value=Number(r.value)||0;
  const share=shareOf(value,total);
  return '<div class="dash-hbar"><span>'+esc(r.label)+'</span><div class="chart-track"><span style="width:'+Math.max(value?3:0,value/max*100)+'%"></span></div><strong>'+esc(fmt(r.value,suffix))+'</strong><small>'+esc(share==null?'—':share+'%')+'</small></div>';
 }).join('')+'</div>';
}
function pillarBars(pillars){
 if(!pillars?.length)return empty('Chưa đủ dữ liệu');
 const max=Math.max(...pillars.flatMap(p=>[p.explored||0,p.prepared||0]),1);
 const h=188,padL=8,padB=36,padT=8,w=560,innerH=h-padT-padB,slot=(w-padL)/pillars.length;
 const bars=pillars.map((p,i)=>{
  const x=padL+i*slot;
  const eH=((p.explored||0)/max)*innerH;
  const rH=((p.prepared||0)/max)*innerH;
  const bw=Math.max(8,slot*0.22);
  return '<g><title>'+esc(p.name+' explored '+(p.explored??'null')+' prepared '+(p.prepared??'null'))+'</title><rect x="'+(x+slot*0.22)+'" y="'+(padT+innerH-eH)+'" width="'+bw+'" height="'+eH+'" fill="#2b745e"/><rect x="'+(x+slot*0.48)+'" y="'+(padT+innerH-rH)+'" width="'+bw+'" height="'+rH+'" fill="#7a8b84"/><text class="dash-axis" x="'+(x+slot/2)+'" y="'+(h-16)+'" text-anchor="middle">'+esc(String(p.id))+'</text></g>';
 }).join('');
 return '<svg class="dash-pillar-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="explored vs prepared theo trụ cột">'+bars+'<line x1="'+padL+'" y1="'+(padT+innerH)+'" x2="'+w+'" y2="'+(padT+innerH)+'" stroke="#d7d0c1"/></svg><div class="dash-legend-row"><span><i class="dash-swatch active"></i>explored</span><span><i class="dash-swatch muted"></i>prepared</span></div><table class="dash-plain"><thead><tr><th>pillar</th><th>explored</th><th>prepared</th><th>next</th></tr></thead><tbody>'+pillars.map(p=>'<tr><td>'+esc(String(p.id)+'. '+p.name)+'</td><td>'+esc(fmt(p.explored))+'</td><td>'+esc(fmt(p.prepared))+'</td><td>'+esc(p.next||'')+'</td></tr>').join('')+'</tbody></table>';
}
function placeTable(summary){
 const cityName=id=>String(id).includes(':')?String(id).split(':').slice(1).join(':'):id;
 const groups=[['states',summary?.places?.states||[]],['cities_explored',(summary?.places?.cities||[]).map(cityName)],['cities_compared',(summary?.places?.compared||[]).map(cityName)]];
 if(groups.every(([,items])=>!items.length))return empty('Chưa đủ dữ liệu');
 return '<table class="dash-plain"><thead><tr><th>set</th><th>n</th><th>values</th></tr></thead><tbody>'+groups.map(([label,items])=>'<tr><td><code>'+esc(label)+'</code></td><td>'+items.length+'</td><td>'+esc(items.length?items.join(', '):'∅')+'</td></tr>').join('')+'</tbody></table>';
}
function outcomePanel(outcomes,tz=REPORT_TZ){
 const kinds=[['save','Đã lưu'],['compare','So sánh'],['learn','Đã mở trang']];
 const counts=Object.fromEntries(kinds.map(([id])=>[id,0]));
 for(const o of outcomes||[])if(counts[o.kind]!=null)counts[o.kind]+=1;
 const max=Math.max(...Object.values(counts),1);
 const bars='<div class="dash-hbars">'+kinds.map(([id,label])=>'<div class="dash-hbar"><span>'+esc(id)+'</span><div class="chart-track"><span style="width:'+Math.max(counts[id]?3:0,counts[id]/max*100)+'%"></span></div><strong>'+esc(String(counts[id]))+'</strong><small>'+esc(label)+'</small></div>').join('')+'</div>';
 if(!outcomes?.length)return bars+empty('Chưa có progress_outcomes trong kỳ.');
 return bars+'<table class="dash-plain"><thead><tr><th>at</th><th>kind</th><th>object</th><th>label</th></tr></thead><tbody>'+outcomes.map(o=>'<tr><td>'+esc(o.at?new Date(o.at).toLocaleString('vi-VN',{timeZone:tz}):'')+'</td><td><code>'+esc(o.kind)+'</code></td><td><code>'+esc(o.object||'')+'</code></td><td>'+esc(o.label)+'</td></tr>').join('')+'</tbody></table>';
}
function metricCatalog(summary,account){
 const family=summary?.family||{};
 const coverage=summary?.coverage||{};
 const idle=idleMinutes(family);
 const rows=[
  ['coverage.status',coverage.status,''],
  ['coverage.consent',coverage.consent,''],
  ['coverage.events',coverage.events,'events'],
  ['coverage.gaps',coverage.gaps,'events'],
  ['coverage.rejected',coverage.rejected,''],
  ['coverage.duplicates',coverage.duplicates,''],
  ['enough',summary?.enough,'bool'],
  ['family.visible_minutes',family.visible_minutes,'min'],
  ['family.active_minutes',family.active_minutes,'min'],
  ['family.idle_minutes',idle,'min · visible − active'],
  ['family.active_proportion',family.active_proportion,'%'],
  ['family.active_days',family.active_days,'days'],
  ['family.engaged_sessions',family.engaged_sessions,'sessions'],
  ['family.meaningful_resources',family.meaningful_resources,'resources'],
  ['family.topics_explored',family.topics_explored,'topics'],
  ['family.cities_explored',family.cities_explored,'cities'],
  ['family.cities_compared',family.cities_compared,'cities'],
  ['family.saved_resources',family.saved_resources,'resources'],
  ['family.progress_outcomes',family.progress_outcomes,'outcomes'],
  ['family.search_count',family.search_count,'searches'],
  ['family.search_empty_rate',family.search_empty_rate,'%'],
  ['family.external_opens',family.external_opens,'opens'],
  ['family.external_hosts',family.external_hosts,'hosts'],
  ['family.external_minutes',family.external_minutes,'min'],
  ['portfolio.fmwp',summary?.portfolio?.fmwp,''],
  ['portfolio.fmwp_rate',summary?.portfolio?.fmwp_rate,'%'],
  ['quiz_count',account?.quiz_count??0,'answers'],
  ['window',summary?.window?.label||summary?.period,''],
  ['timezone',summary?.timezone,''],
  ['metric_definition_version',summary?.metric_definition_version,''],
  ['tracking_config_version',summary?.tracking_config_version,''],
  ['calculated_at',summary?.calculated_at,'']
 ];
 return '<div class="table-scroll"><table class="dash-metric-table"><thead><tr><th>metric</th><th>value</th><th>unit / note</th></tr></thead><tbody>'+rows.map(([k,v,note])=>'<tr><td><code>'+esc(k)+'</code></td><td>'+esc(v==null?'null':String(v))+'</td><td>'+esc(note)+'</td></tr>').join('')+'</tbody></table></div>';
}
function scoreTable(title,rows){
 return '<table class="dash-score"><caption>'+esc(title)+'</caption><tbody>'+rows.map(([k,v,u])=>'<tr><th>'+esc(k)+'</th><td>'+esc(v==null?'—':String(v))+'</td><td>'+esc(u||'')+'</td></tr>').join('')+'</tbody></table>';
}
function memberQuizCard(account){
 const items=memberQuizFor===account?.id?memberQuiz:[];
 const body=items.length?items.map(item=>'<div class="shared-answer"><div><strong>'+esc(item.prompt)+'</strong><p>'+esc((item.answer&&item.answer.choice_label)||'Chưa trả lời')+'</p></div></div>').join(''):empty(memberQuizLoading?'Đang tải câu hỏi…':'Chưa có câu hỏi hoặc câu trả lời.');
 return card('<div class="dash-card-head"><h2>Câu hỏi và câu trả lời</h2><p>'+esc(account?.name||'')+'</p></div>'+body);
}
function monitorPage(){
 if(!isAdminUser())return pageHead('Phân tích','Chỉ tài khoản quản trị xem được thành viên.')+(currentUser()?card(button('Về tài khoản','nav:account','primary')):card(button('Đăng nhập','nav:login','primary')));
 const data=monitorCache;
 const summary=familySummary();
 const family=summary?.family;
 const coverage=summary?.coverage;
 const periodBar='<div class="filter-row">'+[['7','7 ngày'],['30','30 ngày'],['all','Từ đầu']].map(([id,label])=>'<button class="filter '+(monitorPeriod===id?'active':'')+'" data-action="monitor-period:'+id+'">'+label+'</button>').join('')+'</div>';
 const consentBar='<div class="button-row">'+button('Làm mới số liệu','monitor-refresh','secondary')+'</div>';
 const account=selectedAccount();
 const accountRows=monitorCache?.accounts||[];
 const maxActive=Math.max(...accountRows.map(row=>row.summary?.family?.active_minutes||0),0.1);
 if(!account){
  const list=accountRows.length?'<div class="dash-accounts">'+accountRows.map(row=>{
   const mins=row.summary?.family?.active_minutes;
   const width=mins==null?0:Math.max(6,mins/maxActive*100);
   return '<button class="dash-account" data-action="monitor-account:'+row.id+'"><div><h3>'+esc(row.name)+'</h3><p>'+esc(row.email||'')+'</p><p>'+esc(metricValue(mins,' phút'))+' · '+esc(String(row.quiz_count||0))+' câu hỏi</p><div class="chart-track"><span style="width:'+width+'%"></span></div></div></button>';
  }).join('')+'</div>':empty(monitorLoading?'Đang tải thành viên…':'Chưa có tài khoản gia đình.');
  const cohort=card(scoreTable('cohort',[
   ['enrolled',data?.enrolled,'accounts'],
   ['observed',data?.observed,'accounts'],
   ['fmwp',data?.fmwp,'accounts'],
   ['fmwp_rate',data?.fmwp_rate==null?null:data.fmwp_rate+'%','']
  ]));
  const apiNote=data?.analytics_unavailable?card('<p>Máy chủ số liệu chưa trả lời. Danh sách thành viên vẫn hiện. Mức dùng sẽ cập nhật khi máy chủ chạy lại.</p>'):'';
  return pageHead('Phân tích','Chọn một thành viên để xem mức dùng, rồi câu hỏi và câu trả lời. Không xếp hạng gia đình.')+apiNote+cohort+card('<div class="dash-card-head"><h2>Thành viên</h2><p>Không xếp hạng gia đình</p></div>'+list);
 }
 const idle=idleMinutes(family);
 const fmwp=(coverage?.consent==='granted'&&(family?.progress_outcomes||0)>0)?1:0;
 const windowNote=[summary?.window?.label||(monitorPeriod==='all'?'Từ đầu':monitorPeriod+' ngày gần nhất'),summary?.timezone||REPORT_TZ,'v'+(summary?.metric_definition_version||1)].join(' · ');
 const toolbar=card('<div class="dash-toolbar"><div><p class="dash-status-text">'+esc(coverageLabel(coverage))+' · '+esc(windowNote)+'</p></div>'+periodBar+consentBar+'</div>');
 const scores=card('<div class="dash-scores">'+
  scoreTable('coverage',[
   ['status',coverage?.status,''],
   ['events',coverage?.events,''],
   ['gaps',coverage?.gaps,''],
   ['rejected',coverage?.rejected,''],
   ['duplicates',coverage?.duplicates,''],
   ['enough',summary?.enough,''],
   ['fmwp',fmwp,'']
  ])+
  scoreTable('time',[
   ['visible_minutes',family?.visible_minutes,'min'],
   ['active_minutes',family?.active_minutes,'min'],
   ['idle_minutes',idle,'min'],
   ['active_proportion',family?.active_proportion==null?null:family.active_proportion+'%',''],
   ['active_days',family?.active_days,'days'],
   ['engaged_sessions',family?.engaged_sessions,'']
  ])+
  scoreTable('exploration',[
   ['meaningful_resources',family?.meaningful_resources,''],
   ['topics_explored',family?.topics_explored,''],
   ['cities_explored',family?.cities_explored,''],
   ['cities_compared',family?.cities_compared,''],
   ['saved_resources',family?.saved_resources,''],
   ['progress_outcomes',family?.progress_outcomes,''],
   ['search_count',family?.search_count,''],
   ['search_empty_rate',family?.search_empty_rate==null?null:family.search_empty_rate+'%',''],
   ['external_opens',family?.external_opens,''],
   ['external_hosts',family?.external_hosts,''],
   ['external_minutes',family?.external_minutes,'min'],
   ['quiz_count',account.quiz_count||0,'']
  ])+
 '</div>'+compositionBar(family));
 const sessions=card('<div class="dash-card-head"><h2>Phiên đăng nhập</h2><p>Mỗi phiên có thời gian đăng nhập, địa chỉ IP, vị trí và thời gian trên màn hình.</p></div>'+sessionTable(summary?.sessions));
 const days=card('<div class="dash-card-head"><h2>Thời gian theo ngày</h2><p>stacked bars: active_minutes + idle_minutes (= visible − active), kèm cumulative</p></div>'+stackedDayChart(summary?.days));
 const grain=card('<div class="dash-card-head"><h2>Daily grain</h2><p>scheduler 24h · America/Chicago · một hàng / ngày</p></div>'+dailyGrainTable(memberDailyFor===account.id?memberDaily:[]));
 const week=card('<div class="dash-card-head"><h2>Theo thứ</h2><p>Tổng visible vs active trong kỳ</p></div>'+weekdayBars(summary?.days));
 const funnelCard=card('<div class="dash-card-head"><h2>Phễu 0/1</h2><p>visited → active → meaningful → outcome</p></div>'+funnelViz(summary?.funnel));
 const topics=card('<div class="dash-card-head"><h2>Chủ đề</h2><p>active_minutes theo topic_id</p></div>'+rankBars((summary?.topics||[]).map(t=>({label:(t.id||'')+' · '+t.name,value:t.minutes})),' phút'));
 const pillars=card('<div class="dash-card-head"><h2>Năm trụ cột</h2><p>explored vs prepared</p></div>'+pillarBars(summary?.pillars));
 const places=card('<div class="dash-card-head"><h2>Nơi đã mở</h2><p>states · cities_explored · cities_compared</p></div>'+placeTable(summary));
 const outcomes=card('<div class="dash-card-head"><h2>progress_outcomes</h2><p>kind: save · compare · learn</p></div>'+outcomePanel(summary?.outcomes,summary?.timezone));
 const routeNames={home:'Bản đồ',city:'Thành phố',section:'Chủ đề',housing:'Nhà ở',cars:'Xe',school:'Trường',resource:'Bài đọc',compare:'So sánh',journey:'Kiến thức',backpack:'Hành trang',quiz:'Câu hỏi'};
 const routes=card('<div class="dash-card-head"><h2>route_viewed</h2><p>count và share</p></div>'+rankBars((summary?.routes||[]).map(r=>({label:(r.id||'')+' · '+(routeNames[r.id]||r.id),value:r.count}))));
 const catalog=card('<div class="dash-card-head"><h2>Bảng metric</h2><p>Mọi field family / coverage / portfolio</p></div>'+metricCatalog(summary,account));
 return pageNav(account.name)+pageHead('Phân tích · '+account.name,esc(account.email||'')+' · workspace '+esc(account.workspace_id||''))+toolbar+scores+sessions+days+grain+grid(week+funnelCard,2,'mentor-grid')+grid(topics+routes,2,'mentor-grid')+grid(pillars+places,2,'mentor-grid')+outcomes+catalog+memberQuizCard(account);
}
function authErrorText(code){
 if(code==='name')return 'Cần tên đăng nhập.';
 if(code==='email')return 'Tên chưa đúng.';
 if(code==='password')return 'Mật khẩu cần ít nhất 8 ký tự.';
 if(code==='exists')return 'Tên này đã có tài khoản.';
 if(code==='invalid')return 'Tên hoặc mật khẩu chưa đúng.';
 if(code==='unavailable')return 'Máy chủ chưa trả lời. Thử lại sau.';
 return 'Không đăng nhập được. Thử lại.';
}
function loginPage(){
 if(currentUser())return accountPage();
 return '<section class="login-card">'+mascot('wave','login-may')+'<h1>Xin chào</h1><p>Đăng nhập để xem bản đồ và thành phố.</p><form class="auth-form" data-auth-form="login" novalidate><label>Tên<input id="auth-user" name="username" type="text" inputmode="text" autocapitalize="none" autocomplete="username" required></label><label>Mật khẩu<input id="auth-password" name="password" type="password" autocomplete="current-password" required></label>'+(authError?'<p class="auth-error">'+esc(authError)+'</p>':'')+'<div class="button-row"><button type="submit" class="button primary">Đăng nhập</button></div></form></section>';
}
function accountPage(){
 const user=currentUser();
 if(!user)return loginPage();
 return pageHead('Tài khoản',isAdminUser()?'Bạn đang dùng tài khoản quản trị. Có thêm trang Phân tích.':'Những gì gia đình xem được lưu lại.')+card('<div class="goal-row">'+mascot('avatar')+'<div><h3>'+esc(user.name)+'</h3><p>'+esc(user.email)+'</p><p>'+esc(isAdminUser()?'Quản trị viên':'Gia đình')+'</p></div></div><p>'+(user.role==='family'?'Những gì bạn xem được ghi cho tài khoản này.':'Tài khoản quản trị không tính vào số liệu của gia đình.')+'</p><div class="button-row">'+(isAdminUser()?button('Phân tích','nav:monitor','primary'):'')+button('Đăng xuất','auth-logout','secondary')+'</div>');
}
function view(){
 if(!signedIn())return loginPage();
 if(state.route==='home'||state.route==='states')return home();
 if(state.route==='city')return cityPage();
 if(state.route==='section')return sectionPage();
 if(state.route==='school')return withNext(schoolPage());
 if(state.route==='housing')return withNext(housingPage());
 if(state.route==='cars')return withNext(carsPage());
 if(state.route==='resource')return withNext(resourcePage());
 if(state.route==='compare'||state.route==='backpack')return home();
 if(state.route==='journey')return journey();
 if(state.route==='quiz')return quizPage();
 if(state.route==='monitor'||adminRoutes.has(state.route))return monitorPage();
 if(state.route==='assets')return assetGallery();
 if(state.route==='login')return loginPage();
 if(state.route==='account')return accountPage();
 return home();
}
function hashFor(){
 if(state.route==='city')return 'city:'+state.selectedState+':'+state.selectedCity;
 if(state.route==='section')return 'section:'+state.selectedState+':'+state.selectedCity+':'+state.section;
 if(state.route==='school')return 'school:'+state.selectedState+':'+state.selectedCity+':'+state.schoolKind+':'+state.schoolId;
 if(state.route==='housing')return 'housing:'+state.selectedState+':'+state.selectedCity;
 if(state.route==='cars')return 'cars:'+state.selectedState+':'+state.selectedCity;
 if(state.route==='resource')return 'resource';
 return state.route;
}
function bindMap(){
 if(typeof document.querySelector!=='function')return;
 const map=document.querySelector('hello-america-map');
 if(!map)return;
 map.addEventListener('state-select',e=>{state.mapState=e.detail?.code||'';if(e.detail?.code)analytics.mapSelect(e.detail.code);});
 map.addEventListener('city-select',e=>{if(!e.detail)return;state.mapState=e.detail.state;navigate('city:'+e.detail.state+':'+e.detail.name);});
 map.addEventListener('pointerenter',()=>{
  clearTimeout(map._previewTimer);
  map._previewTimer=setTimeout(()=>{if(map.hovered)analytics.mapPreview(map.hovered)},800);
 });
}
function resetScroll(){
 const main=byId('main');
 if(main)main.scrollTop=0;
 if(typeof window.scrollTo==='function')window.scrollTo({top:0,behavior:'instant'});
}
export function render(){byId('app').innerHTML=shell(view());bindMap();document.querySelectorAll?.('.dash-chart-scroll').forEach(el=>{el.scrollLeft=el.scrollWidth});if(quizBlocking)renderQuizDialog()}
function pageUrl(hash){
 const next=String(hash||'').startsWith('#')?String(hash):'#'+String(hash||'');
 if(typeof location==='undefined')return next;
 const path=typeof location.pathname==='string'?location.pathname:'';
 const search=typeof location.search==='string'?location.search:'';
 return path+search+next;
}
function hashToLogin(){
 const next='#login';
 if(typeof location!=='undefined'&&location.hash!==next&&typeof history!=='undefined'&&history.replaceState)history.replaceState(null,'',pageUrl(next));
}
function navigate(route){
 if(!signedIn()&&String(route).split(':')[0]!=='login'){state.route='login';hashToLogin();render();resetScroll();return}
 if(quizBlocking&&!quizAllowNav)return;
 if(!quizAllowNav&&quizShouldAsk({learner:quizLearner()&&quizGate,fromRoute:state.route,dest:route,pagesSinceAsk:quizPagesSinceAsk,lastAskAt:quizLastAskAt,askedOnce:quizAskedOnce})&&String(route)!==hashFor()&&String(route)!==state.route){
  quizPendingRoute=route;
  openQuizPopup();
  return;
 }
 quizAllowNav=false;
 const parts=String(route).split(':');
 state.route=parts[0];
 if(parts[0]==='city'){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else state.route='city'}
 if(parts[0]==='section'){if(!adoptCatalogCity(parts[1],parts[2])){state.route='home';state.cityChosen=false}else{state.section=parts[3]||'education';state.route='section'}}
 if(parts[0]==='school'){if(!adoptCatalogCity(parts[1],parts[2])){state.route='home';state.cityChosen=false}else{state.schoolKind=parts[3];state.schoolId=parts.slice(4).join(':');state.section='education';state.route='school'}}
 if(parts[0]==='housing'){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else{state.section='living';state.route='housing'}}
 if(parts[0]==='cars'){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else{state.section='living';state.route='cars'}}
 if(adminRoutes.has(state.route))state.route='monitor';
 state.answerStatus=null;state.choice=null;markLearned(true);
 const next='#'+encodeURIComponent(hashFor());
 if(location.hash!==next){
  if(typeof history.pushState==='function')history.pushState(null,'',pageUrl(next));
  else history.replaceState(null,'',pageUrl(next));
 }
 render();resetScroll();byId('main').focus({preventScroll:true});
 analytics.setContext(state);
 if(quizLearnRoutes.has(state.route)&&quizLearner()){
  quizGate=true;
  quizPagesSinceAsk+=1;
  saveQuizPace();
  prefetchQuiz();
 }
 if(state.route==='monitor'){loadMonitor();if(monitorAccount){loadMemberQuiz();loadMemberDaily()}}
 if(state.route==='quiz')loadQuiz();
}
function toast(text){clearTimeout(timer);let t=byId('toast');t.textContent=text;t.classList.add('visible');timer=setTimeout(()=>t.classList.remove('visible'),2600);}
function dialog(title,body,imagePath=''){
 byId('preview-content').innerHTML='<h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'+(imagePath?pic('/assets/'+imagePath,title,'preview-image')+'<a class="button primary" href="/assets/'+attr(imagePath)+'" download>Tải hình</a>':'');byId('preview').showModal();
}
function action(a){
 const parts=a.split(':'),name=parts.shift(),value=parts.join(':');
 if(name==='nav'){if(value==='resource')state.articleTitle='Công việc trong nhà máy';navigate(value);return}
 if(name==='state'){state.selectedState=value;if(state.route!=='home')navigate('home');else render();return}
 if(name==='city'){navigate('city:'+parts[0]+':'+parts.slice(1).join(':'));return}
 if(name==='section'){navigate(a);return}
 if(name==='school'){navigate(a);return}
 if(name==='housing'){navigate(a);return}
 if(name==='cars'){navigate(a);return}
 if(name==='finance-cars'){state.financeCars=Math.max(0,Math.min(2,Number(value)||0));render();return}
 if(name==='jump'){const el=byId(value);if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(name==='save-city'){let key='city:'+state.selectedState+':'+state.selectedCity;state.saved.set(key,{key,kind:'city',name:state.selectedCity,state:state.selectedState});analytics.save(key,true);toast('Đã lưu trong phiên mẫu.');render();return}
 if(name==='save-school'){const school=schoolById(state.selectedState,state.selectedCity,state.schoolKind,state.schoolId);if(!school)return;let key='school:'+school.id;state.saved.set(key,{key,kind:'school',name:school.name,state:state.selectedState,city:state.selectedCity,level:state.schoolKind,id:school.id});analytics.save(key,true);toast('Đã lưu trường trong phiên mẫu.');return}
 if(name==='save-resource'){const title=state.articleTitle;state.saved.set('resource:'+title,{key:'resource:'+title,kind:'resource',name:title});analytics.save('resource:'+title,true);toast('Đã lưu tài liệu trong phiên mẫu.');return}
 if(name==='unsave'){state.saved.delete(value);analytics.save(value,false);render();return}
 if(name==='toggle-compare'){let idx=state.comparison.findIndex(x=>x.state===state.selectedState&&x.name===state.selectedCity);if(idx>=0)state.comparison.splice(idx,1);else if(state.comparison.length<3)state.comparison.push({name:state.selectedCity,state:state.selectedState});else toast('Chọn tối đa 3 thành phố.');analytics.compare(state.comparison.map(c=>c.state+':'+c.name));render();return}
 if(name==='monitor-period'){monitorPeriod=value||'7';loadMonitor();return}
 if(name==='monitor-refresh'){loadMonitor();if(monitorAccount){loadMemberQuiz();loadMemberDaily()}return}
 if(name==='monitor-account'){monitorAccount=value;memberQuiz=[];memberQuizFor='';memberDaily=[];memberDailyFor='';navigate('monitor');loadMemberQuiz();loadMemberDaily();return}
 if(name==='monitor-back'){monitorAccount='';memberQuiz=[];memberQuizFor='';memberDaily=[];memberDailyFor='';navigate('monitor');return}
 if(name==='viewer-close'){analytics.closeViewer();return}
 if(name==='viewer-newtab'){analytics.openViewerTab();return}
 if(name==='auth-login'){submitAuth('login');return}
 if(name==='auth-logout'){submitLogout();return}
 if(name==='start-journey'){state.journeyStarted=true;saveJourney();render();toast('Bấm một bang trên bản đồ, rồi chọn thành phố.');return}
 if(name==='home-step'){
  const map=()=>document.querySelector?.('hello-america-map')?.scrollIntoView({behavior:'smooth',block:'start'});
  if(value==='map'){if(!state.journeyStarted){state.journeyStarted=true;saveJourney();render();toast('Bấm một bang trên bản đồ, rồi chọn thành phố.');}map();return}
  if(value==='city'){if(state.cityChosen)navigate('city:'+state.selectedState+':'+state.selectedCity);else map();return}
  if(value==='stops'){const next=nextStop();if(next)navigate(next.action);else if(state.cityChosen)navigate('city:'+state.selectedState+':'+state.selectedCity);else map();return}
  if(value==='learn'){navigate('journey');return}
  return;
 }
 if(name==='mission'){let i=Number(value);state.completed.has(i)?state.completed.delete(i):state.completed.add(i);render();return}
 if(name==='choice'){state.choice=Number(value);render();return}
 if(name==='quiz-choice'){quizChoice=Number(value);if(quizBlocking)renderQuizDialog();else render();saveQuizAnswer();return}
 if(name==='quiz-next'){nextQuiz();return}
 if(name==='quiz-answer'){saveQuizAnswer();return}
 if(name==='answer'){if(value!=='skip'&&state.choice===null)return;if(value==='share')state.sharedSample.push(questionOptions[state.choice].label);state.answerStatus=value;render();return}
 if(name==='reset-question'){state.answerStatus=null;state.choice=null;render();return}
 if(name==='asset-filter'){state.assetFilter=value;render();return}
 if(name==='preview'){let item=manifest.find(x=>x.path===value);if(item)dialog(item.name,item.kind+' · '+item.width+' × '+item.height,value);return}
 if(name==='menu'){byId('sidebar')?.classList.toggle('open');return}
 if(name==='profile'){navigate(currentUser()?'account':'login');return}
 if(name==='source'){const item=articleByTitle(state.articleTitle);dialog(item?item.title:'Nguồn chính thức',item?item.sources.map(s=>s.label+' — '+s.url).join(' · '):'Chưa có nguồn.');return}
 if(name==='topic'){if(value==='Nhà ở'&&state.cityChosen){navigate('housing:'+state.selectedState+':'+state.selectedCity);return}if(value==='Nhà ở HUD'){state.articleTitle='Nhà ở';navigate('resource');return}if(['Đi chợ','Đi lại','Di chuyển','Thời tiết','Y tế và bảo hiểm'].includes(value)&&state.cityChosen){navigate('section:'+state.selectedState+':'+state.selectedCity+':living');return}if(['Chi phí sinh hoạt','Thu nhập và ngân sách','Chi phí sở hữu xe','Ngân hàng và tín dụng'].includes(value)&&state.cityChosen){navigate('section:'+state.selectedState+':'+state.selectedCity+':finance');return}if(!articleByTitle(value)){dialog(value,'Chưa có bài cho chủ đề này.');return}state.articleTitle=value;navigate('resource');return}
}
function kitAction(kind,detail){
 if(kind!=='action'||!detail)return;
 const actionName=detail.action,value=String(detail.value||'');
 if(actionName==='roadmap-step'){
  const [road,step]=value.split(':');
  if(road==='city-stops'&&chapters.some(ch=>ch.id===step)&&state.cityChosen){navigate('section:'+state.selectedState+':'+state.selectedCity+':'+step);return}
 }
 if(actionName==='open'){
  if(value==='hero-home'){if(!state.journeyStarted){state.journeyStarted=true;saveJourney();render();toast('Bấm một bang trên bản đồ, rồi chọn thành phố.');}const map=document.querySelector?.('hello-america-map');if(map&&typeof map.scrollIntoView==='function')map.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(chapters.some(ch=>ch.id===value)&&state.cityChosen){navigate('section:'+state.selectedState+':'+state.selectedCity+':'+value);return}
  if(value==='city-may'){navigate('journey');return}
  if(value==='living-may'){navigate('housing:'+state.selectedState+':'+state.selectedCity);return}
  if(value==='finance-may'){navigate('section:'+state.selectedState+':'+state.selectedCity+':living');return}
  if(['pack-may','empty-saves','empty-learn','learn-may','english-may','career-may','compare-may'].includes(value)){navigate('home');return}
  if(value==='compare-city'){navigate('compare');return}
 }
 if(actionName==='complete-step'&&value==='city-next'){const next=nextStop();if(next)navigate(next.action);return}
 if(actionName==='remove-shortlist'){
  const id=value.split(':').slice(1).join(':');
  const key='city:'+id;
  if(state.saved.has(key)){state.saved.delete(key);analytics.save(key,false);render()}
  return;
 }
 if(actionName==='add-shortlist'){navigate('home');return}
 if(actionName==='toggle-save'&&value==='english-online'){
  const key='resource:USA Learns';
  if(state.saved.has(key))state.saved.delete(key);
  else state.saved.set(key,{key,kind:'resource',name:'USA Learns'});
  analytics.save(key,state.saved.has(key));
  toast(state.saved.has(key)?'Đã lưu tài liệu trong phiên mẫu.':'Đã bỏ lưu.');
  render();
 }
}
document.addEventListener('click',e=>{const searchBtn=e.target.closest('.search-results [data-action]');if(searchBtn)analytics.searchSelect(searchBtn.dataset.action);const b=e.target.closest('[data-nav],[data-action]');if(b){if(b.dataset.nav){const dest=b.dataset.nav;if(['career','education','living','english','finance'].includes(dest)){needCity(dest);return}if(dest==='states'){navigate('home');return}if(dest==='city'){if(state.cityChosen)navigate('city:'+state.selectedState+':'+state.selectedCity);else navigate('home');return}if(dest==='monitor'){monitorAccount='';memberQuiz=[];memberQuizFor='';memberDaily=[];memberDailyFor=''}if(dest==='resource')state.articleTitle='Công việc trong nhà máy';navigate(dest)}else action(b.dataset.action)}else if(!e.target.closest('.search')){const el=byId('search-results');if(el)el.hidden=true}});
document.addEventListener('change',e=>{if(e.target.id==='state-select'){state.selectedState=e.target.value;render()}});
document.addEventListener('submit',e=>{
 const form=e.target.closest?.('[data-auth-form]');
 if(!form)return;
 e.preventDefault();
 submitAuth('login',new FormData(form));
});
function normalize(x){return x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d')}
function schoolSearchIndex(){
 const out=[];
 for(const city of cities){const pack=schoolsFor(city.state,city.name);if(!pack)continue;for(const [level] of schoolLevels){for(const school of pack[level]||[])out.push({name:school.name+' · '+city.name,action:'school:'+city.state+':'+city.name+':'+level+':'+school.id})}}
 return out;
}
const schoolIndex=schoolSearchIndex();
document.addEventListener('input',e=>{
 if(e.target.id==='school-filter'){state.schoolQuery=e.target.value;render();const el=byId('school-filter');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}return}
 if(e.target.id!=='search-input')return;const value=normalize(e.target.value.trim());const r=byId('search-results');if(!value){r.hidden=true;return}
 const matches=[...appNav().map(([id,ic,name])=>({name,action:id==='city'&&state.cityChosen?'city:'+state.selectedState+':'+state.selectedCity:'nav:'+id})),...chapters.map(ch=>({name:ch.name,action:state.cityChosen?'section:'+state.selectedState+':'+state.selectedCity+':'+ch.id:'nav:home'})),...cities.map(c=>({name:c.name,action:'city:'+c.state+':'+c.name})),...articleList.filter(a=>a.chapter!=='finance').map(a=>({name:a.title,action:a.title==='Nhà ở'&&state.cityChosen?'housing:'+state.selectedState+':'+state.selectedCity:'topic:'+a.title})),...schoolIndex].filter(x=>normalize(x.name).includes(value)).slice(0,10);
 r.innerHTML=matches.length?matches.map(x=>'<button data-action="'+attr(x.action)+'">'+esc(x.name)+'</button>').join(''):empty('Không tìm thấy chủ đề.');
 r.hidden=false;
 clearTimeout(searchTimer);
 searchTimer=setTimeout(()=>analytics.search(matches.length),400);
});
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.dataset.fallback){let f=t.dataset.fallback;delete t.dataset.fallback;t.src=f}},true);
const journeyStore='hello-america-journey';
function saveJourney(){
 try{sessionStorage.setItem(journeyStore,JSON.stringify({learned:[...state.learned],journeyStarted:state.journeyStarted,cityChosen:state.cityChosen,selectedState:state.selectedState,selectedCity:state.selectedCity}))}catch{}
}
function loadJourney(){
 try{
  const data=JSON.parse(sessionStorage.getItem(journeyStore)||'null');
  if(!data)return;
  state.learned=new Set(data.learned||[]);
  state.journeyStarted=!!data.journeyStarted;
  if(data.cityChosen){if(!adoptCatalogCity(data.selectedState,data.selectedCity)){state.cityChosen=false}else state.mapState=state.selectedState}
 }catch{}
}
function applyHash(){
 const initial=decodeURIComponent((typeof location!=='undefined'?location.hash.slice(1):'')||'home');
 const parts=initial.split(':');
 if(parts[0]==='city'&&parts.length>=3){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else state.route='city'}
 else if(parts[0]==='section'&&parts.length>=4){if(!adoptCatalogCity(parts[1],parts[2])){state.route='home';state.cityChosen=false}else{state.section=parts[3];state.route='section'}}
 else if(parts[0]==='school'&&parts.length>=5){if(!adoptCatalogCity(parts[1],parts[2])){state.route='home';state.cityChosen=false}else{state.schoolKind=parts[3];state.schoolId=parts.slice(4).join(':');state.section='education';state.route='school'}}
 else if(parts[0]==='housing'&&parts.length>=3){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else{state.section='living';state.route='housing'}}
 else if(parts[0]==='cars'&&parts.length>=3){if(!adoptCatalogCity(parts[1],parts.slice(2).join(':'))){state.route='home';state.cityChosen=false}else{state.section='living';state.route='cars'}}
 else if(['home','states','compare','backpack','journey','quiz','mentor','monitor','assets','resource','members','shared','admin','login','account'].includes(parts[0]))state.route=['states','compare','backpack'].includes(parts[0])?'home':parts[0];
 if(adminRoutes.has(state.route))state.route='monitor';
 if(state.route==='resource')state.articleTitle='Công việc trong nhà máy';
 if(!signedIn()){state.route='login';hashToLogin()}
 syncRoleToRoute();
 markLearned(false);
 saveJourney();
 if(['city','section','school','housing','cars'].includes(state.route)){
  const next='#'+encodeURIComponent(hashFor());
  if(typeof location!=='undefined'&&location.hash!==next&&typeof history!=='undefined'&&history.replaceState)history.replaceState(null,'',pageUrl(next));
 }
}
function placeholderPortfolio(){
 const families=fallbackFamilyUsers();
 const accounts=families.map(user=>{
  const summary=summarizeWorkspace(blankWorkspace(user.workspace_id),{period:monitorPeriod});
  return {id:user.id,name:user.name,email:user.email,role:user.role,workspace_id:user.workspace_id,consent:false,summary,quiz_count:0};
 });
 return {enrolled:families.length,consented:0,observed:0,fmwp:0,fmwp_rate:null,analytics_unavailable:true,accounts};
}
async function loadMonitor(){
 if(monitorLoading)return;
 monitorLoading=true;
 if(!monitorCache?.accounts?.length)monitorCache=placeholderPortfolio();
 if(state.route==='monitor'||adminRoutes.has(state.route))render();
 try{
  const next=await fetchPortfolio(monitorPeriod);
  if(next?.accounts?.length)monitorCache=next;
 }catch{
  if(!monitorCache?.accounts?.length)monitorCache=placeholderPortfolio();
 }
 monitorLoading=false;
 if(state.route==='monitor'||adminRoutes.has(state.route))render();
}
async function loadQuiz(){
 if(quizLoaded)return;
 try{
  const data=await fetch('/api/quiz/history',{credentials:'same-origin'}).then(r=>r.ok?r.json():{items:[]});
  quizHistory=data.items||[];
 }catch{quizHistory=[]}
 if(!quizHistory.length&&currentUser()?.id)quizHistory=await localHistory({user_id:currentUser().id});
 quizLoaded=true;
 if(state.route==='quiz')render();
}
async function loadMemberQuiz(){
 if(!isAdminUser()||!monitorAccount){memberQuiz=[];memberQuizFor='';return}
 if(memberQuizLoading)return;
 memberQuizLoading=true;
 try{
  const data=await fetch('/api/quiz/history?user_id='+encodeURIComponent(monitorAccount),{credentials:'same-origin'}).then(r=>r.ok?r.json():{items:[]});
  memberQuiz=data.items||[];
  memberQuizFor=monitorAccount;
 }catch{memberQuiz=[];memberQuizFor=monitorAccount}
 if(!memberQuiz.length)memberQuiz=await localHistory({user_id:monitorAccount});
 memberQuizLoading=false;
 if(state.route==='monitor')render();
}
async function loadMemberDaily(){
 if(!isAdminUser()||!monitorAccount){memberDaily=[];memberDailyFor='';return}
 if(memberDailyLoading)return;
 memberDailyLoading=true;
 const workspace_id=selectedAccount()?.workspace_id||('journey:'+monitorAccount);
 try{memberDaily=await fetchDaily(workspace_id);memberDailyFor=monitorAccount}
 catch{memberDaily=[];memberDailyFor=monitorAccount}
 memberDailyLoading=false;
 if(state.route==='monitor')render();
}
function saveQuizPace(){
 try{sessionStorage.setItem(quizPaceStore,JSON.stringify({pagesSinceAsk:quizPagesSinceAsk,lastAskAt:quizLastAskAt,askedOnce:quizAskedOnce}))}catch{}
}
function loadQuizPace(){
 try{
  const data=JSON.parse(sessionStorage.getItem(quizPaceStore)||'null');
  if(!data)return;
  quizPagesSinceAsk=Number(data.pagesSinceAsk)||0;
  quizLastAskAt=Number(data.lastAskAt)||0;
  quizAskedOnce=!!data.askedOnce;
 }catch{}
}
function quizContext(){
 return {city:state.cityChosen?state.selectedCity:'',state:state.cityChosen?state.selectedState:'',route:state.route,section:state.section,learned:[...state.learned].slice(0,12),document:quizDocumentText()};
}
async function prefetchQuiz(){
 if(!quizLearner()||quizQuestion||quizBusy||quizPrefetching)return;
 quizPrefetching=true;
 try{
  const response=await fetch('/api/quiz/next',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(quizContext())});
  const data=await response.json().catch(()=>({}));
  if(response.ok&&data.question)quizQuestion=data.question;
  else quizQuestion=await nextLocalQuestion({user:currentUser(),context:quizContext(),history:quizHistory});
 }catch{
  quizQuestion=await nextLocalQuestion({user:currentUser(),context:quizContext(),history:quizHistory});
 }
 quizPrefetching=false;
}
async function openQuizPopup(){
 quizBlocking=true;
 quizChoice=null;
 quizError='';
 showQuizDialog();
 if(!quizQuestion)await nextQuiz();
}
function quizDocumentText(){
 const main=byId('main');
 if(!main)return '';
 let text=String(main.innerText||main.textContent||'');
 if(typeof main.querySelector==='function'){
  const footer=main.querySelector('.app-footer');
  if(footer)text=text.replace(String(footer.innerText||footer.textContent||''),'');
 }
 return text.replace(/\s+/g,' ').trim().slice(0,6000);
}
async function nextQuiz(){
 if(quizBusy)return;
 if(!quizLearner()){navigate('login');return}
 quizBusy=true;quizError='';quizChoice=null;if(quizBlocking)renderQuizDialog();else render();
 try{
  const response=await fetch('/api/quiz/next',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(quizContext())});
  const data=await response.json().catch(()=>({}));
  if(response.ok&&data.question)quizQuestion=data.question;
  else quizQuestion=await nextLocalQuestion({user:currentUser(),context:quizContext(),history:quizHistory});
  quizLoaded=false;
  await loadQuiz();
 }catch{
  quizQuestion=await nextLocalQuestion({user:currentUser(),context:quizContext(),history:quizHistory});
 }
 if(!quizQuestion)quizError='Chưa tạo được câu hỏi. Thử lại.';
 quizBusy=false;
 if(quizBlocking)renderQuizDialog();else render();
}
async function saveQuizAnswer(){
 if(quizBusy||!quizQuestion||quizChoice===null)return;
 quizBusy=true;quizError='';if(quizBlocking)renderQuizDialog();else render();
 let saved=false;
 try{
  const response=await fetch('/api/quiz/answer',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({question_id:quizQuestion.id,choice_index:quizChoice})});
  const data=await response.json().catch(()=>({}));
  saved=response.ok&&!data.error;
 }catch{saved=false}
 if(!saved){
  const local=await saveLocalAnswer({user:currentUser(),question:quizQuestion,choice_index:quizChoice});
  saved=!local.error;
 }
 if(!saved){
  quizError='Chưa lưu được câu trả lời.';
  quizBusy=false;
  if(quizBlocking)renderQuizDialog();else render();
  return;
 }
 quizQuestion=null;quizChoice=null;quizLoaded=false;
 await loadQuiz();
 if(quizBlocking){
  const next=quizPendingRoute;
  quizBlocking=false;quizPendingRoute='';quizGate=true;
  quizPagesSinceAsk=0;quizLastAskAt=Date.now();quizAskedOnce=true;saveQuizPace();
  hideQuizDialog();
  quizBusy=false;
  prefetchQuiz();
  if(next){quizAllowNav=true;navigate(next)}
  else render();
  return;
 }
 quizBusy=false;
 render();
}
function syncRoleToRoute(){
 state.role=isAdminUser()?'admin':'family';
}
async function applyUser(user){
 bindWorkspace(user?.role==='family'?user.workspace_id:'');
 syncRoleToRoute();
 analytics.stop({clear:true});
 if(user?.role==='family')analytics.hydrate().catch(()=>{});
 if(state.route==='monitor'&&!isAdminUser())monitorAccount='';
}
function fieldValue(id){
 return String(byId(id)?.value||'').trim();
}
function formField(data,key,id){
 const fromForm=data&&typeof data.get==='function'?String(data.get(key)||'').trim():'';
 return fromForm||fieldValue(id);
}
async function submitAuth(mode,formData){
 if(authBusy)return;
 authBusy=true;authError='';
 const submitBtn=document.querySelector?.('[data-auth-form] button[type="submit"]');
 if(submitBtn){submitBtn.disabled=true;submitBtn.textContent='Đang vào...'}
 try{
  const name=formField(formData,'username','auth-user');
  const password=formField(formData,'password','auth-password');
  const user=await login(name,password);
  await applyUser(user);
  navigate('home');
 }catch(err){
  authError=authErrorText(err?.data?.error);
  render();
 }finally{authBusy=false}
}
async function submitLogout(){
 await logout();
 await applyUser(null);
 navigate('login');
}
loadJourney();
loadQuizPace();
applyHash();
render();
loadSession().then(async user=>{
 await applyUser(user);
 render();
 if(quizLearnRoutes.has(state.route)&&quizLearner()){quizGate=true;if(!quizPagesSinceAsk){quizPagesSinceAsk=1;saveQuizPace()}prefetchQuiz()}
 if(state.route==='monitor'||adminRoutes.has(state.route)){loadMonitor();if(monitorAccount){loadMemberQuiz();loadMemberDaily()}}
 if(state.route==='quiz')loadQuiz();
});
if(state.route==='monitor'||adminRoutes.has(state.route)){loadMonitor();if(monitorAccount){loadMemberQuiz();loadMemberDaily()}}
if(state.route==='quiz')loadQuiz();
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 window.addEventListener('hashchange',()=>{if(quizBlocking){const next='#'+encodeURIComponent(hashFor());if(location.hash!==next)history.replaceState(null,'',pageUrl(next));return}applyHash();render();resetScroll();const main=byId('main');if(main)main.focus({preventScroll:true});analytics.setContext(state);if(state.route==='monitor'||adminRoutes.has(state.route)){loadMonitor();if(monitorAccount){loadMemberQuiz();loadMemberDaily()}}if(state.route==='quiz')loadQuiz();});
}
if(typeof document!=='undefined'){
 const quizDialog=byId('quiz-dialog');
 if(quizDialog&&typeof quizDialog.addEventListener==='function')quizDialog.addEventListener('cancel',event=>{if(quizBlocking)event.preventDefault()});
 const appRoot=byId('app');
 if(appRoot&&typeof appRoot.addEventListener==='function')bindUI(appRoot,kitAction);
}
fetch('/assets/manifest.json').then(r=>r.ok?r.json():[]).then(m=>{manifest=m;if(state.route==='assets')render()}).catch(()=>{});
