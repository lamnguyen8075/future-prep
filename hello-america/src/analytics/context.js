import {TOPICS,EXCLUDED_ROUTES} from './config.js';

export function routeContext(state={}){
 const route=state.route||'home';
 const excluded=EXCLUDED_ROUTES.has(route);
 let topic='discovery';
 let resourceId='route:'+route;
 let surface='owned_navigation';
 if(route==='city'){topic='discovery';resourceId='city:'+state.selectedState+':'+state.selectedCity;surface='owned_content'}
 else if(route==='compare'){topic='discovery';resourceId='compare';surface='owned_content'}
 else if(route==='section'){
  const map={living:'housing',english:'esl',education:'school',career:'jobs',finance:'finance'};
  topic=map[state.section]||'discovery';
  resourceId='section:'+state.selectedState+':'+state.selectedCity+':'+state.section;
  surface='owned_content';
 }else if(route==='housing'){topic='housing';resourceId='housing:'+state.selectedState+':'+state.selectedCity;surface='owned_content'}
 else if(route==='cars'){topic='commute';resourceId='cars:'+state.selectedState+':'+state.selectedCity;surface='owned_content'}
 else if(route==='school'){topic='school';resourceId='school:'+state.schoolId;surface='owned_content'}
 else if(route==='resource'){topic=articleTopic(state.articleTitle);resourceId='article:'+state.articleTitle;surface='owned_content'}
 else if(route==='journey'||route==='backpack'){topic='discovery';resourceId='route:'+route;surface='owned_navigation'}
 const meta=TOPICS[topic]||TOPICS.discovery;
 return {
  route_id:route,
  surface_type:surface,
  topic_id:meta.id,
  pillar_id:meta.pillar,
  resource_id:resourceId,
  revision_id:'v1',
  state_code:state.cityChosen?state.selectedState||'':'',
  city_id:state.cityChosen?(state.selectedState+':'+state.selectedCity):'',
  excluded
 };
}

function articleTopic(title=''){
 if(/nhà ở|housing/i.test(title))return 'housing';
 if(/đi chợ|grocery/i.test(title))return 'groceries';
 if(/đi lại|xe|giao thông/i.test(title))return 'commute';
 if(/esl|tiếng anh|english/i.test(title))return 'esl';
 if(/học|school|college|fafsa/i.test(title))return 'school';
 if(/việc|nghề|nhà máy|kho/i.test(title))return 'jobs';
 if(/chi phí|thu nhập|ngân/i.test(title))return 'finance';
 if(/y tế|bảo hiểm|health/i.test(title))return 'health';
 return 'discovery';
}

export function resultBucket(count){
 if(count<=0)return '0';
 if(count<=3)return '1-3';
 if(count<=10)return '4-10';
 return '10+';
}
