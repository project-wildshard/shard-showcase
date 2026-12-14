import assert from 'node:assert/strict';
import {resolveStableBreadthPreset,trackOrigin,stableTrackCenter,stableTrackSurface,stableTrackExperience,verifyStableTrack} from './stable-breadth-preset.mjs';
import {stepNativeWalk,watercourtStep} from './watercourt-walk.mjs';
const floor=()=>.059,calls=[];const base=async()=>{calls.push(1);return 'batch=west-envelopes&block-study=town-walk&stable-paddock-approach&market-basin&arrival-play';};
assert.equal(String(await resolveStableBreadthPreset('?preset=civic-watercourse&older',base)),'preset=civic-watercourse&older=');
assert.equal(calls.length,0);
const opt=await resolveStableBreadthPreset('?preset=north-stable&extra=1&watercourt-play&review-controls',base);
assert.equal(calls.length,1);assert.equal(opt.get('extra'),'1');
for(const f of ['stable-play','stable-field-commons','harvest-terraces','stable-pasture-sightlines','stable-dressed-threshold-piers','rounded-verge-planting','shardbreak-dolomite']) assert(opt.has(f));
for(const f of ['arrival-play','review-controls','watercourt-play']) assert(!opt.has(f));
await assert.rejects(()=>resolveStableBreadthPreset('?preset=north-stable&block-study=range',base),/requires its original geometry/);
assert.equal(stableTrackSurface(-41,-99,floor),null);assert.equal(stableTrackSurface(-37.6,-116,floor),null);
const p=verifyStableTrack(floor);assert.equal(p.groundSamples,549);assert(p.nativeFloorOnly);
const e=stableTrackExperience(floor);const restore=()=>({...trackOrigin,y:e.surface(trackOrigin.x,trackOrigin.z)});
let state=restore();
for(let i=0;i<412;i++){
 const z=state.z+1, x=stableTrackCenter(z), wanted=Math.atan2(x-state.x,z-state.z);
 state=stepNativeWalk(state,{dx:(wanted-state.yaw)/.0042,forward:true},.041,e.surface,restore);
}
assert(state.z>=-67.35&&state.z<=-66.7&&Math.abs(state.x-stableTrackCenter(state.z))<=1.92);
assert.deepEqual(stepNativeWalk({...state,z:-180},{forward:true},.05,e.surface,restore),restore());
const previous=watercourtStep({x:-130.27,z:.21,yaw:Math.PI/2,pitch:0},{forward:true},.05,floor,true,true);
assert(previous.x>-130.20&&previous.z===.21);
console.log(JSON.stringify({originalQueriesUnchanged:true,newWalkControls:'optional',nativeSupport:p,fullSyntheticSolver:true,oldWatercourtForwardPreserved:true}));
