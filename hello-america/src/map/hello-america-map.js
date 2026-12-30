import {locations,geometry,statesByCode,stateDetail,cityDetail,getCities,markerPositions} from './model.js';
import {cityPhotos,statePhotos} from '../place-photos.js';
const css=new URL('./map.css',import.meta.url).href;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(folder,name)=>'/assets/'+folder+'/'+name+'.png';
const SVG='http://www.w3.org/2000/svg';
const shortlist=new Map(locations.map(s=>[s.code,s]));
const typeIcon='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 21s-7-7-7-12a7 7 0 1 1 14 0c0 5-7 12-7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9" r="2.5" fill="currentColor"/></svg>';
class HelloAmericaMap extends HTMLElement{
 static get observedAttributes(){return ['selected-state'];}
 constructor(){super();this.attachShadow({mode:'open'});this.selected=null;this.hovered=null;this.leaveTimer=null;this.selectedCity=null;this.previewEnabled=true;this.destroyed=false;}
 connectedCallback(){
  if(this.initialized){this.resizeObserver?.observe(this.$('.map-stage'));return;}this.initialized=true;this.selected=statesByCode.has(this.getAttribute('selected-state'))?this.getAttribute('selected-state'):null;
  this.render();this.updateSelected();this.bind();
 }
 disconnectedCallback(){clearTimeout(this.leaveTimer);this.resizeObserver?.disconnect();}
 attributeChangedCallback(name,old,val){if(this.initialized&&!this.reflecting&&old!==val){this.selectState(statesByCode.has(val)?val:null,{emit:false,writeAttr:false});}}
 $(s){return this.shadowRoot.querySelector(s);}
 render(){
  this.shadowRoot.innerHTML=`<link rel="stylesheet" href="${css}">
  <section class="map-component" aria-label="Bản đồ khám phá nước Mỹ">
   <div class="header">
     <div class="heading"><span class="eyebrow">Bản đồ hành trình</span><h2>Chọn tiểu bang</h2><p>Chọn một tiểu bang trên bản đồ để xem các thành phố.</p></div>
     <div class="stats" aria-label="Phạm vi nghiên cứu"><span><strong>${locations.length}</strong>tiểu bang</span><span class="stats-divider"></span><span><strong>${locations.reduce((n,s)=>n+s.cities.length,0)}</strong>thành phố & vùng đô thị</span></div>
   </div>
   <div class="map-layout">
    <div class="map-card">
     <div class="map-tools">
      <button class="reset-button" type="button" title="Bỏ chọn tiểu bang">↺ Đặt lại</button>
     </div>
     <div class="map-stage">
      <svg class="us-map" viewBox="${geometry.viewBox.join(' ')}" xmlns="${SVG}" aria-label="Bản đồ 50 tiểu bang và Washington, DC">
       <g class="state-shapes">${geometry.states.map(s=>`<path class="state ${shortlist.has(s.code)?'candidate':''}" data-state="${s.code}" d="${s.d}" fill="${shortlist.get(s.code)?.color??'#ede9df'}" fill-rule="evenodd" role="button" tabindex="0" aria-label="${esc(s.name)}: ${getCities(s.code).length?getCities(s.code).length+' thành phố trong danh sách':'chưa có trong danh sách nghiên cứu'}" aria-pressed="false"><title>${esc(s.name)}</title></path>`).join('')}</g>
       <g class="labels" aria-hidden="true">${geometry.states.filter(s=>s.showLabel).map(s=>`<text x="${s.anchor[0]}" y="${s.anchor[1]}" class="state-label ${shortlist.has(s.code)?'candidate-label':''}">${s.code}</text>`).join('')}</g>
       <g class="pins"></g>
      </svg>
      <div class="hover-popup" role="tooltip" hidden></div>
     </div>
     <div class="legend"><span><i class="legend-dot short"></i>Trong danh sách nghiên cứu</span><span><i class="legend-dot other"></i>Chưa nghiên cứu</span><span class="legend-note">Alaska & Hawaii: bản đồ thu nhỏ</span></div>
     <div class="state-chips" role="group" aria-label="Tiểu bang trong danh sách nghiên cứu">${locations.map(s=>`<button class="state-chip" type="button" data-chip="${s.code}" style="--state-color:${s.color}" aria-pressed="false"><i></i>${esc(s.name)}</button>`).join('')}</div>
    </div>
    <aside class="detail-card" aria-label="Danh sách thành phố"><div class="detail-content"></div></aside>
   </div>
   <div class="footnote">Danh sách gợi ý để tìm hiểu, không phải xếp hạng hay đánh giá khả năng định cư. Bản đồ: Natural Earth; điểm thành phố mang tính minh họa.</div>
   <div class="sr-only live" aria-live="polite"></div>
  </section>`;
 }
 bind(){
  const root=this.shadowRoot;
  root.querySelectorAll('[data-state]').forEach(p=>{
   p.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')this.showHover(p.dataset.state);});
   p.addEventListener('pointerleave',()=>this.queueHideHover());
   p.addEventListener('focus',()=>{if(!this.suppressFocus)this.showHover(p.dataset.state);});
   p.addEventListener('blur',()=>this.queueHideHover());
   p.addEventListener('click',()=>this.selectState(p.dataset.state));
   p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this.selectState(p.dataset.state);} });
  });
  root.querySelectorAll('[data-chip]').forEach(b=>{b.addEventListener('click',()=>this.selectState(b.dataset.chip));});
  this.$('.reset-button').addEventListener('click',()=>this.selectState(null));
  root.addEventListener('keydown',e=>{if(e.key==='Escape'){this.hideHover();}});
  this.$('.detail-content').addEventListener('click',e=>{const el=e.target.closest('[data-city]');if(el)this.selectCity(el.dataset.city,this.selected);});
  this.$('.pins').addEventListener('click',e=>{const el=e.target.closest('[data-pin]');if(el)this.selectCity(el.dataset.pin,el.dataset.code);});
  this.$('.pins').addEventListener('keydown',e=>{const el=e.target.closest('[data-pin]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();this.selectCity(el.dataset.pin,el.dataset.code);}});
  this.$('.pins').addEventListener('pointerenter',()=>clearTimeout(this.leaveTimer),true);
  this.$('.pins').addEventListener('pointerleave',()=>this.queueHideHover());
  if(globalThis.ResizeObserver){this.resizeObserver=new ResizeObserver(()=>{if(this.hovered)this.positionPopup(this.hovered);});this.resizeObserver.observe(this.$('.map-stage'));}
 }
 queueHideHover(){clearTimeout(this.leaveTimer);this.leaveTimer=setTimeout(()=>this.hideHover(),140);}
 hideHover(){clearTimeout(this.leaveTimer);this.hovered=null;this.$('.hover-popup').hidden=true;this.updateMap();}
 showHover(code){clearTimeout(this.leaveTimer);if(this.hovered===code)return;this.hovered=code;const s=stateDetail(code), popup=this.$('.hover-popup');if(!s)return;
  popup.innerHTML=`<div class="popup-heading" style="--state-color:${s.color??'#ede9df'}"><i></i><strong>${esc(s.name)}</strong><span>${s.cities.length?s.cities.length+' nơi':''}</span></div>${s.cities.length?`<ol>${s.cities.map((c,i)=>`<li><span>${i+1}</span>${esc(c.name)}</li>`).join('')}</ol><small>Bấm tiểu bang để xem chi tiết</small>`:'<p>Chưa có trong danh sách nghiên cứu.</p>'}`;
  popup.hidden=false;this.updateMap();this.positionPopup(code);
 }
 positionPopup(code){
  const s=statesByCode.get(code);if(!s)return;const stage=this.$('.map-stage'),svg=this.$('.us-map'),popup=this.$('.hover-popup');
  const pt=svg.createSVGPoint();pt.x=s.anchor[0];pt.y=s.anchor[1];const matrix=svg.getScreenCTM();if(!matrix)return;
  const global=pt.matrixTransform(matrix),r=stage.getBoundingClientRect(),x=global.x-r.left,y=global.y-r.top;
  const w=popup.offsetWidth,h=popup.offsetHeight;const maxX=Math.max(4,r.width-w-4),maxY=Math.max(4,r.height-h-4);
  let left=x+w+22<r.width?x+22:x-w-22;popup.style.left=Math.min(maxX,Math.max(4,left))+'px';popup.style.top=Math.min(maxY,Math.max(4,y-h/2))+'px';
 }
 selectState(code,{emit=true,writeAttr=true}={}){
  if(code!==null&&!statesByCode.has(code))return;this.selected=code;this.selectedCity=null;
  if(writeAttr){this.reflecting=true;try{if(code===null)this.removeAttribute('selected-state');else if(this.getAttribute('selected-state')!==code)this.setAttribute('selected-state',code);}finally{this.reflecting=false;}}
  this.hideHover();this.updateSelected();if(emit)this.dispatchEvent(new CustomEvent('state-select',{detail:code?stateDetail(code):null,bubbles:true,composed:true}));
 }
 selectCity(id,code){
  const city=cityDetail(code,id);if(!city)return;
  if(this.selected!==code)this.selectState(code);
  const focused=this.shadowRoot.activeElement;const restoreCard=focused?.dataset?.city===id;const restorePin=focused?.dataset?.pin===id;this.selectedCity=id;this.hideHover();this.updateSelected();if(restoreCard)this.$('[data-city="'+id+'"]')?.focus({preventScroll:true});if(restorePin)this.$('[data-pin="'+id+'"]')?.focus({preventScroll:true});
  this.$('.live').textContent='Đã chọn '+city.name;
  this.dispatchEvent(new CustomEvent('city-select',{detail:city,bubbles:true,composed:true}));
 }
 updateSelected(){
  this.updateMap();this.updateDetail();
  this.$('.map-component')?.classList.toggle('has-state',Boolean(this.selected));
  this.shadowRoot.querySelectorAll('[data-chip]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.chip===this.selected));});
  if(this.selected&&typeof matchMedia==='function'&&matchMedia('(max-width:780px)').matches){
   this.$('.detail-card')?.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
 }
 updateMap(){
  const active=this.hovered||this.selected;
  this.shadowRoot.querySelectorAll('[data-state]').forEach(p=>{const code=p.dataset.state;p.classList.toggle('active',code===active);p.classList.toggle('selected',code===this.selected);p.setAttribute('aria-pressed',String(code===this.selected));});
  const pins=this.$('.pins');const data=markerPositions(active);
  // Skip replacing marker nodes when focus/selection has not changed.
  const key=active+':'+this.selectedCity;if(pins.dataset.key===key)return;pins.dataset.key=key;
  pins.innerHTML=data.map(c=>`<g class="map-pin ${c.id===this.selectedCity?'chosen':''}" data-pin="${c.id}" data-code="${active}" role="button" tabindex="0" aria-label="${esc(c.name)}"><title>${esc(c.name)}</title><circle class="true-dot" cx="${c.x}" cy="${c.y}" r="2.6"/><line class="leader" x1="${c.x}" y1="${c.y}" x2="${c.mx}" y2="${c.my}"/><circle class="pin-hit" cx="${c.mx}" cy="${c.my}" r="14"/><circle class="pin-circle" cx="${c.mx}" cy="${c.my}" r="10.8"/><text class="pin-number" x="${c.mx}" y="${c.my}">${c.i}</text></g>`).join('');
 }
 updateDetail(){
  const target=this.$('.detail-content'),s=stateDetail(this.selected);
  if(!s){target.innerHTML=`<div class="empty-state"><img src="${img('characters','may-map')}" alt="Mít đang xem bản đồ"/><h3>Cùng Mít khám phá!</h3><p>Chọn một tiểu bang trên bản đồ để xem danh sách các thành phố.</p></div>`;return;}
  if(!s.cities.length){target.innerHTML=`<div class="empty-state"><div class="empty-icon">${typeIcon}</div><h3>${esc(s.name)}</h3><p>Tiểu bang này chưa có trong danh sách nghiên cứu của gia đình.</p><button class="outline-button" data-clear type="button">Xem các tiểu bang gợi ý</button></div>`;target.querySelector('[data-clear]').addEventListener('click',()=>this.selectState(null));return;}
  const stateShot=statePhotos[s.code];
  const art=stateShot?.src||img('states',s.art);
  target.innerHTML=`<div class="detail-header"><div class="detail-title">${typeIcon}<h3>${esc(s.name)}</h3></div><span class="city-count">${s.cities.length} nơi</span></div>
  <div class="state-art"><img src="${art}" alt="${esc(stateShot?.landmark||s.name)}"/><span style="--state-color:${s.color}">${esc(s.name)}</span></div>
  <h4>Những nơi bạn có thể tìm hiểu</h4>
  <div class="city-list">${s.cities.map((c,i)=>{const shot=cityPhotos[c.id];return `<button type="button" class="city-card ${this.selectedCity===c.id?'chosen':''}" data-city="${c.id}" aria-pressed="${this.selectedCity===c.id}"><div class="city-illustration"><img src="${shot?.src||art}" alt="${esc(shot?.landmark||c.name)}"/><span class="city-index">${i+1}</span></div><div class="city-caption"><strong>${esc(c.name)}</strong><small>${esc(shot?.landmark||'Khám phá thành phố')}</small></div><span class="arrow" aria-hidden="true">›</span></button>`}).join('')}</div>`;
 }
}
if(!customElements.get('hello-america-map'))customElements.define('hello-america-map',HelloAmericaMap);
export {HelloAmericaMap};
