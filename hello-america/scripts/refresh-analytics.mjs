import {refreshSnapshots} from '../src/analytics/table-store.js';

try{
 const result=await refreshSnapshots();
 console.log(JSON.stringify(result,null,2));
}catch(err){
 const code=err?.data?.code||err?.data?.message||'';
 if(err?.status===404||String(code).includes('PGRST205')||/journey_analytics_daily/i.test(JSON.stringify(err?.data||{}))){
  console.error('Missing table journey_analytics_daily. Run hello-america/supabase/journey_analytics_daily.sql in Supabase SQL, then rerun.');
 }
 console.error(err);
 process.exit(1);
}
