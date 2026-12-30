import test from 'node:test';
import assert from 'node:assert/strict';
import {blankWorkspace,ingestOn,registerClockOn,setConsentOn,MAX_EVENTS} from '../src/analytics/log.js';

function slice(id){
 return {
  schema_version:1,event_id:id,event_name:'time_slice',client_occurred_at:'2026-12-27T18:00:15.000Z',
  visit_id:'v1',view_id:'view-1',clock_id:'',seq:1,tracking_config_version:1,
  context:{route_id:'resource',surface_type:'owned_content',topic_id:'jobs',resource_id:'article:jobs'},
  properties:{checkpoint_id:'c1',start_offset_ms:0,end_offset_ms:15000,kind:'active_estimate',last_intent_offset_ms:0}
 };
}

test('shared log matches Mongo consent, clock, duplicate, and cap rules',()=>{
 const ws=blankWorkspace('ws-1');
 assert.equal(registerClockOn(ws,{visit_id:'v1'}).error,'consent_off');
 setConsentOn(ws,true);
 const clock=registerClockOn(ws,{visit_id:'v1'});
 assert.ok(clock.clock_id&&clock.token&&clock.utc_anchor);
 const first=ingestOn(ws,{clock_id:clock.clock_id,token:clock.token,events:[slice('e1')]});
 assert.deepEqual(first.accepted,['e1']);
 assert.equal(first.inserted[0].workspace_id,'ws-1');
 assert.ok(first.inserted[0].received_at);
 assert.ok(first.inserted[0].started_at);
 const second=ingestOn(ws,{clock_id:clock.clock_id,token:clock.token,events:[slice('e1')]});
 assert.deepEqual(second.duplicate,['e1']);
 const badClock=ingestOn(ws,{clock_id:'nope',token:'nope',events:[slice('e2')]});
 assert.equal(badClock.rejected[0].reason,'clock');
 const sensitive=ingestOn(ws,{clock_id:clock.clock_id,token:clock.token,events:[{...slice('e3'),event_name:'search_performed',properties:{query:'houston jobs',result_bucket:'1-3'}}]});
 assert.equal(sensitive.rejected[0].reason,'sensitive');
 setConsentOn(ws,false);
 assert.equal(ws.events.length,0);
 const off=ingestOn(ws,{clock_id:clock.clock_id,token:clock.token,events:[slice('e4')]});
 assert.equal(off.rejected[0].reason,'consent_off');
 setConsentOn(ws,true);
 const clock2=registerClockOn(ws,{visit_id:'v2'});
 for(let i=0;i<MAX_EVENTS+5;i++)ingestOn(ws,{clock_id:clock2.clock_id,token:clock2.token,events:[slice('cap-'+i)]});
 assert.equal(ws.events.length,MAX_EVENTS);
});
