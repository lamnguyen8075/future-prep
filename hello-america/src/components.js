import {artwork, iconArt, iconRef} from './assets.js';
export function plainVi(text){
 let s=String(text??'');
 if(!s)return s;
 const rules=[
  [/Ước tính BLS(?: toàn quốc tháng 5\/2025)?/g,'Ước tính lương trung bình'],
  [/U\.S\. Census Bureau ACS 2024 5-year/g,'Cục điều tra dân số Mỹ 2024'],
  [/U\.S\. Census Bureau ACS/g,'Cục điều tra dân số Mỹ'],
  [/Census ACS 2024 5-year/g,'Điều tra dân số Mỹ 2024'],
  [/Census ACS 2024/g,'Điều tra dân số Mỹ 2024'],
  [/Census ACS/g,'Điều tra dân số Mỹ'],
  [/\bACS 2024\b/g,'điều tra dân số 2024'],
  [/\bACS\b/g,'điều tra dân số'],
  [/NCES Common Core of Data(?: \(CCD\))? 2024–25/g,'Danh mục trường phổ thông liên bang 2024–25'],
  [/NCES College Navigator/g,'Trang so sánh trường của Bộ Giáo dục'],
  [/\bNCES\b/g,'cơ quan thống kê giáo dục'],
  [/IPEDS Directory and Institutional Characteristics 2024/g,'Danh mục trường cao đẳng và đại học 2024'],
  [/IPEDS Student Financial Aid 2023–24/g,'Số liệu hỗ trợ học phí trường 2023–24'],
  [/\bIPEDS(?: 2024)?\b/g,'danh mục trường cao đẳng'],
  [/\bCCD\b/g,'danh mục trường phổ thông'],
  [/College Scorecard/g,'bảng điểm trường đại học'],
  [/College Navigator/g,'trang so sánh trường'],
  [/Net Price Calculator/g,'công cụ ước tính học phí thực trả'],
  [/Federal Work-Study/g,'việc làm hỗ trợ học phí liên bang'],
  [/Federal Student Aid/g,'hỗ trợ học phí liên bang'],
  [/\bFAFSA\b/g,'đơn xin tiền học liên bang'],
  [/\bTASFA\b/g,'đơn xin tiền học bang Texas'],
  [/\bCADAA\b/g,'đơn xin tiền học California'],
  [/\bPell Grant\b/g,'học bổng Pell'],
  [/National Weather Service/g,'Cơ quan thời tiết Mỹ'],
  [/\bNOAA\b/g,'cơ quan khí tượng Mỹ'],
  [/USDA Moderate-Cost Food Plan/g,'kế hoạch ăn uống mức trung bình của Bộ Nông nghiệp Mỹ'],
  [/USDA Food Plans(?: November 2026)?/g,'kế hoạch ăn uống của Bộ Nông nghiệp Mỹ'],
  [/USDA National School Lunch Program/g,'chương trình bữa trưa trường học'],
  [/National School Lunch Program/g,'chương trình bữa trưa trường học'],
  [/\bUSDA\b/g,'Bộ Nông nghiệp Mỹ'],
  [/HUD FY2026 Fair Market Rents/g,'giá thuê nhà chuẩn của chính phủ năm 2026'],
  [/Fair Market Rents?/g,'giá thuê nhà chuẩn của chính phủ'],
  [/\bHUD\b/g,'cơ quan nhà ở liên bang'],
  [/AAA Your Driving Costs(?: calculator)?(?: 2026)?/g,'chi phí lái xe trung bình 2026'],
  [/AAA fuel cost 2026/g,'chi phí xăng 2026'],
  [/\bAAA\b/g,'hiệp hội ô tô Mỹ'],
  [/\bFICA\b/g,'thuế lương hưu và y tế'],
  [/\bIRS\b/g,'cơ quan thuế Mỹ'],
  [/\bSSA\b/g,'cơ quan an sinh xã hội'],
  [/thuế Social Security và Medicare/g,'thuế lương hưu và y tế người lớn tuổi'],
  [/\bSDI\b/g,'bảo hiểm khuyết tật tiểu bang'],
  [/\bSNAP\b/g,'trợ cấp thực phẩm'],
  [/\bWIC\b/g,'hỗ trợ dinh dưỡng bà mẹ và trẻ nhỏ'],
  [/\bCHIP\b/g,'bảo hiểm y tế trẻ em'],
  [/\bLIHEAP\b/g,'hỗ trợ tiền điện'],
  [/\bHRSA\b/g,'cơ quan y tế cộng đồng'],
  [/EIA Electric Power Annual(?: Table [\d.]+)?/g,'thống kê điện năng Mỹ'],
  [/trung bình EIA toàn bang/g,'trung bình điện toàn bang'],
  [/\bEIA\b/g,'cơ quan năng lượng Mỹ'],
  [/HealthCare\.gov/g,'trang bảo hiểm y tế liên bang'],
  [/Medicare\.gov/g,'trang Medicare'],
  [/InsureKidsNow(?: CHIP)?/g,'bảo hiểm y tế trẻ em'],
  [/CrimeGrade/g,'bảng điểm an toàn'],
  [/\bESOL\b/g,'lớp tiếng Anh'],
  [/\bESL\b/g,'lớp tiếng Anh'],
  [/\bGED\b/g,'bằng trung học'],
  [/\bADA\b/g,'người khuyết tật'],
  [/học sinh K-12/g,'học sinh phổ thông'],
  [/\bK-12\b/g,'phổ thông'],
  [/\bHMFA\b/g,'khu vực'],
  [/Adult Education/g,'giáo dục người lớn'],
  [/Continuing Education/g,'học bổ sung'],
  [/National Literacy Directory/g,'Danh mục lớp đọc viết toàn quốc'],
  [/\bUSCIS\b/g,'cơ quan nhập cư Mỹ'],
  [/\bUSAGov\b/g,'cổng thông tin chính phủ Mỹ'],
  [/OpenStreetMap/g,'bản đồ mở'],
  [/Wikimedia Commons/g,'kho ảnh công cộng'],
  [/Craigslist cars and trucks/g,'tin bán xe Craigslist'],
  [/Experian (?:auto finance )?Q3 2026/g,'số liệu vay mua xe quý 3/2026'],
  [/Insure\.com/g,'trang bảo hiểm xe'],
  [/CareerOneStop/g,'cổng việc làm của Bộ Lao động'],
  [/Title IV/g,'được hỗ trợ học phí liên bang'],
  [/financial aid/gi,'hỗ trợ học phí'],
  [/employment services/g,'dịch vụ việc làm'],
  [/academic\/career counseling/g,'tư vấn học tập và nghề nghiệp'],
  [/placement services/g,'hỗ trợ tìm việc sau tốt nghiệp'],
  [/Careers \/ Employment/g,'Tuyển dụng'],
  [/Moderate-Cost Food Plan/g,'kế hoạch ăn uống mức trung bình'],
  [/Moderate-Cost/g,'mức trung bình'],
  [/Vocational training/g,'Học nghề'],
  [/special education/g,'giáo dục đặc biệt'],
  [/Download graphic/g,'Tải hình'],
  [/\bartwork\b/g,'hình minh họa'],
  [/BLS Occupational Outlook Handbook/g,'Sổ tay nghề nghiệp'],
  [/Occupational Outlook Handbook/g,'Sổ tay nghề nghiệp'],
  [/\bBLS\b/g,'thống kê việc làm Mỹ']
 ];
 for(const [re,to] of rules)s=s.replace(re,to);
 s=s.replace(/Lớp lớp tiếng Anh/g,'Lớp tiếng Anh').replace(/lớp lớp tiếng Anh/g,'lớp tiếng Anh');
 return s;
}
export function jobBlurb(text){
 const s=String(text||'').replace(/\s*Mô tả gốc:[\s\S]*$/i,'').trim();
 return s||'Mở tin gốc để đọc mô tả đầy đủ.';
}
export const esc=(x='')=>String(x).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
export const attr=esc;
export const vi=(x='')=>esc(plainVi(x));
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
export const button=(label,action,kind='primary',extra='')=>'<button class="button '+kind+'" data-action="'+attr(action)+'" '+extra+'>'+vi(label)+'</button>';
export const card=(content,cls='')=>'<section class="card '+cls+'">'+content+'</section>';
export const sectionTitle=(name,subtitle='')=>'<header class="section-title"><h2>'+vi(name)+'</h2>'+(subtitle?'<p>'+vi(subtitle)+'</p>':'')+'</header>';
export const pageHead=(title,desc='',actions='')=>'<header class="page-heading"><div><h1>'+vi(title)+'</h1>'+(desc?'<p>'+vi(desc)+'</p>':'')+'</div>'+(actions?'<div class="page-actions">'+actions+'</div>':'')+'</header>';
export const crumb=(text)=>'<div class="breadcrumb"><button class="text-button" data-nav="home">Bản đồ</button><span aria-hidden="true">›</span><span>'+vi(text)+'</span></div>';
export const tile=(title,desc,action,graphic,theme='sage',image=false)=>'<button class="card tile '+theme+'" data-action="'+attr(action)+'"><div class="tile-art">'+(image?pic(graphic,'','cover'):icon(graphic,'large'))+'</div><div class="tile-content"><h3>'+vi(title)+'</h3><p>'+vi(desc)+'</p>'+arrow+'</div></button>';
export const postcard=(title,desc,src,action,selected=false)=>'<button class="postcard '+(selected?'selected':'')+'" data-action="'+attr(action)+'" aria-pressed="'+selected+'">'+pic(src,'','cover')+'<div class="postcard-label"><div><strong>'+vi(title)+'</strong>'+(desc?'<small>'+vi(desc)+'</small>':'')+'</div>'+arrow+'</div></button>';
export const mascot=(pose='wave',cls='')=>pic(artwork[pose]||artwork.wave,'Mít, bạn đồng hành','mascot '+cls);
export const companion=(text,action='nav:home',label='Khám phá tiếp',pose='wave')=>card('<div class="companion-portrait">'+mascot(pose)+'</div><h2>Mít cùng bạn!</h2><p>'+vi(text)+'</p>'+button(label,action),'companion');
export const sourceStatus=(sources=[],date='')=>{
 if(!sources.length)return '<div class="source-status"><p>Nguồn đang chờ bổ sung.</p></div>';
 return '<details class="source-status"><summary>Nguồn tham khảo · '+esc(date)+'</summary><p>Mở từng nguồn để đọc bản gốc.</p><ul class="source-list">'+sources.map(s=>'<li><a href="'+attr(s.url)+'" target="_blank" rel="noopener noreferrer">'+vi(s.label)+'</a></li>').join('')+'</ul></details>';
};
export const empty=(text)=>'<div class="empty">'+vi(text)+'</div>';
export const progress=(n,max)=>'<div class="progress-track" role="progressbar" aria-label="Tiến độ kiến thức" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+(max?Math.round(n/max*100):0)+'%"></span></div>';
export const grid=(children,n=3,cls='')=>'<div class="grid cols-'+n+' '+cls+'">'+children+'</div>';
export const imageCard=(label,src,desc='')=>'<figure class="asset-card">'+pic(src,label,'cover')+'<figcaption><strong>'+vi(label)+'</strong><small>'+vi(desc)+'</small></figcaption></figure>';
