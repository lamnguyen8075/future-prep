const LOOKUP_URL='https://get.geojs.io/v1/ip/geo.json';

function clean(value){
 return String(value||'').replace(/\s+/g,' ').trim().slice(0,80);
}

export function locationLabel(place={}){
 return [place.city,place.region,place.country].map(clean).filter(Boolean).join(', ');
}

export async function lookupSessionPlace(){
 const timeout=typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(6000):undefined;
 try{
  const response=await fetch(LOOKUP_URL,{headers:{Accept:'application/json'},signal:timeout});
  const data=await response.json().catch(()=>null);
  if(!response.ok||!data||typeof data!=='object')return emptyPlace();
  const place={
   ip:clean(data.ip),
   city:clean(data.city),
   region:clean(data.region),
   country:clean(data.country)
  };
  place.location=locationLabel(place);
  return place;
 }catch{
  return emptyPlace();
 }
}

function emptyPlace(){
 return {ip:'',city:'',region:'',country:'',location:''};
}
