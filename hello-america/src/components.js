import {artwork, iconArt, iconRef} from './assets.js';
export const esc=(x='')=>String(x).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
export const attr=esc;
export function displayTitle(title=''){
 const raw=String(title).replace(/\s+/g,' ').trim();
 const letters=[...raw].filter(ch=>/\p{L}/u.test(ch));
 if(letters.length<6)return raw;
 const cased=letters.filter(ch=>ch.toLocaleLowerCase('vi')!==ch.toLocaleUpperCase('vi'));
 if(!cased.length)return raw;
 const upper=cased.filter(ch=>ch===ch.toLocaleUpperCase('vi')).length;
 let leading=0;
 for(const ch of raw){
  if(!/\p{L}/u.test(ch))continue;
  if(ch.toLocaleLowerCase('vi')===ch.toLocaleUpperCase('vi'))continue;
  if(ch===ch.toLocaleUpperCase('vi'))leading++;
  else break;
 }
 if(upper/cased.length>=0.72)return raw.toLocaleLowerCase('vi').replace(/^([^\p{L}]*)(\p{L})/u,(_,pre,ch)=>pre+ch.toLocaleUpperCase('vi'));
 if(leading<8)return raw;
 const chars=[...raw];
 const nextCased=i=>{
  for(let j=i+1;j<chars.length;j++){
   const ch=chars[j];
   if(/\p{L}/u.test(ch)&&ch.toLocaleLowerCase('vi')!==ch.toLocaleUpperCase('vi'))return ch;
  }
  return '';
 };
 let started=false,out='';
 for(let i=0;i<chars.length;i++){
  const ch=chars[i];
  const letter=/\p{L}/u.test(ch);
  const cased=letter&&ch.toLocaleLowerCase('vi')!==ch.toLocaleUpperCase('vi');
  const shout=cased&&ch===ch.toLocaleUpperCase('vi')&&(!nextCased(i)||nextCased(i)===nextCased(i).toLocaleUpperCase('vi'));
  if(shout){
   const low=ch.toLocaleLowerCase('vi');
   out+=started?low:low.toLocaleUpperCase('vi');
   started=true;
  }else out+=ch;
 }
 return out;
}
export function displayName(name=''){
 const raw=String(name).replace(/\s+/g,' ').trim();
 const letters=[...raw].filter(ch=>/\p{L}/u.test(ch));
 if(letters.length<4)return raw;
 const cased=letters.filter(ch=>ch.toLocaleLowerCase('vi')!==ch.toLocaleUpperCase('vi'));
 if(!cased.length)return raw;
 const upper=cased.filter(ch=>ch===ch.toLocaleUpperCase('vi')).length;
 if(upper/cased.length<0.72)return raw;
 let shown=raw.toLocaleLowerCase('vi').replace(/(^|[^\p{L}])(\p{L})/gu,(_,pre,ch)=>pre+ch.toLocaleUpperCase('vi'));
 shown=shown.replace(/(^|[^\p{L}])(Of|And|The|For|At|In)(?=[^\p{L}]|$)/g,(_,pre,word)=>pre+(pre?word.toLowerCase():word));
 const acronyms=new Set(['ISD','CTE','USA','HVAC','GED','ESL','ESOL','STEM','HRV','BMW','GMC','SUV']);
 for(const acr of raw.match(/(?:^|[^\p{L}])([A-Z]{2,4})(?=[^\p{L}]|$)/gu)||[]){
  const token=acr.replace(/[^\p{L}]/gu,'');
  if(!acronyms.has(token))continue;
  const titled=token[0]+token.slice(1).toLowerCase();
  shown=shown.replace(new RegExp('(?<![\\p{L}])'+titled+'(?![\\p{L}])','g'),token);
 }
 return shown;
}
export const arrow='<span class="arrow" aria-hidden="true">›</span>';
export const pic=(src,alt='',cls='')=>'<img class="'+attr(cls)+'" src="'+attr(src)+'" alt="'+attr(alt)+'" loading="lazy" decoding="async">';
export const icon=(key,cls='')=>'<img class="art-icon '+attr(cls)+'" src="'+attr(iconArt(key))+'" data-fallback="'+attr(iconRef(key))+'" alt="" aria-hidden="true" decoding="async">';
export const button=(label,action,kind='primary',extra='')=>'<button class="button '+kind+'" data-action="'+attr(action)+'" '+extra+'>'+esc(label)+'</button>';
export const card=(content,cls='')=>'<section class="card '+cls+'">'+content+'</section>';
export const sectionTitle=(name,subtitle='')=>'<header class="section-title"><h2>'+esc(name)+'</h2>'+(subtitle?'<p>'+esc(subtitle)+'</p>':'')+'</header>';
export const pageHead=(title,desc='',actions='')=>'<header class="page-heading"><div><h1>'+esc(title)+'</h1>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div>'+(actions?'<div class="page-actions">'+actions+'</div>':'')+'</header>';
export const crumb=(text)=>'<div class="breadcrumb"><button class="text-button" data-nav="home">Hành trình</button><span aria-hidden="true">›</span><span>'+esc(text)+'</span></div>';
export const tile=(title,desc,action,graphic,theme='sage',image=false)=>'<button class="card tile '+theme+'" data-action="'+attr(action)+'"><div class="tile-art">'+(image?pic(graphic,'','cover'):icon(graphic,'large'))+'</div><div class="tile-content"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p>'+arrow+'</div></button>';
export const postcard=(title,desc,src,action,selected=false)=>'<button class="postcard '+(selected?'selected':'')+'" data-action="'+attr(action)+'" aria-pressed="'+selected+'">'+pic(src,'','cover')+'<div class="postcard-label"><div><strong>'+esc(title)+'</strong>'+(desc?'<small>'+esc(desc)+'</small>':'')+'</div>'+arrow+'</div></button>';
export const mascot=(pose='wave',cls='')=>pic(artwork[pose]||artwork.wave,'Mít, bạn đồng hành','mascot '+cls);
export const companion=(text,action='nav:home',label='Khám phá tiếp',pose='wave')=>card('<div class="companion-portrait">'+mascot(pose)+'</div><h2>Mít cùng bạn!</h2><p>'+esc(text)+'</p>'+button(label,action),'companion');
export const sourceStatus=(sources=[],date='')=>{
 if(!sources.length)return '<div class="source-status"><p>Nguồn đang chờ bổ sung.</p></div>';
 return '<details class="source-status"><summary>Nguồn tham khảo · '+esc(date)+'</summary><p>Mở từng nguồn để đọc bản gốc.</p><ul class="source-list">'+sources.map(s=>'<li><a href="'+attr(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+'</a></li>').join('')+'</ul></details>';
};
export const empty=(text)=>'<div class="empty">'+esc(text)+'</div>';
export const progress=(n,max)=>'<div class="progress-track" role="progressbar" aria-label="Tiến độ kiến thức" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+(max?Math.round(n/max*100):0)+'%"></span></div>';
export const grid=(children,n=3,cls='')=>'<div class="grid cols-'+n+' '+cls+'">'+children+'</div>';
export const imageCard=(label,src,desc='')=>'<figure class="asset-card">'+pic(src,label,'cover')+'<figcaption><strong>'+esc(label)+'</strong><small>'+esc(desc)+'</small></figcaption></figure>';
