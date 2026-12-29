import {locations,locationsByCode,allCities,matches} from './cities.js';
import {geometry} from './geometry.js';
export const statesByCode=new Map(geometry.states.map(s=>[s.code,s]));
export function getState(code){return statesByCode.get(code)??null;}
export function searchCities(query){return allCities.filter(c=>matches(query,c.name+' '+c.stateName+' '+c.state));}
export function getCities(code){return locationsByCode.get(code)?.cities??[];}
export function stateDetail(code){const state=getState(code);return state?{...state,...locationsByCode.get(code),cities:getCities(code)}:null;}
export function cityDetail(code,id){const state=stateDetail(code);const c=state?.cities.find(city=>city.id===id);return c?{...c,state:code,stateName:state.name}:null;}
// Separate close city pins for readability while retaining true coordinates via leader lines.
export function markerPositions(code){
 const data=getCities(code).map((c,i)=>{const point=geometry.cityPoints[c.id];if(!point)return null;const [x,y]=point;return {...c,i:i+1,x,y,mx:x,my:y};}).filter(Boolean);
 const min=26;
 for(let pass=0;pass<30;pass++){
  for(let a=0;a<data.length;a++)for(let b=a+1;b<data.length;b++){
   const p=data[a],q=data[b];let dx=q.mx-p.mx,dy=q.my-p.my;let d=Math.hypot(dx,dy);
   if(d<0.1){dx=1;dy=0;d=1;}
   if(d<min){const s=(min-d)*0.52;p.mx-=dx/d*s;p.my-=dy/d*s;q.mx+=dx/d*s;q.my+=dy/d*s;}
  }
 }
 return data;
}
export {locations,geometry};
