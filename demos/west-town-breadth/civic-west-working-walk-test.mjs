import {stepWatercourtFrame,watercourtStep} from "./watercourt-walk.mjs";
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolveWildshardWorkingDistricts} from './wildshard-working-district-presets.mjs';
import {resolveCivicPlayablePreset} from './civic-playable-preset.mjs';
const query=await readFile(new URL('./working-watercourt-query.txt',import.meta.url),'utf8');
const apply=x=>resolveCivicPlayablePreset(resolveWildshardWorkingDistricts(x),async()=>query);
const newRoute=await apply('?preset=civic-west-working-walk'),previous=await apply('?preset=civic-west-living-trades');
for(const q of [newRoute,previous]){
 assert.equal(q.get('batch'),'west-envelopes');assert.equal(q.get('block-study'),'town-walk');
 for(const x of ['civic-west-gate-prologue','west-street-working-porches','west-living-trades','working-watercourt','watercourt-play','arrival-play'])assert(q.has(x));
}
assert(newRoute.has('west-living-walk')&&!previous.has('west-living-walk'));
console.log('Named West working walk preserves original scene and controller flags; default and art-only presets stay independent.');

const floor=()=>.07, start={x:-122,z:0,y:.07,yaw:Math.PI/2,pitch:0},input={forward:true,fast:true,dx:0,dy:0};
const slow=stepWatercourtFrame(start,input,.16,floor,true,true,false);
const adaptive=stepWatercourtFrame(start,input,.16,floor,true,true,true);
for(const [x,z] of Object.entries(slow))assert.equal(z,watercourtStep(start,input,.16,floor,true,true)[x]);
let exact=start;
for(let i=0;i<4;i++)exact=watercourtStep(exact,input,.04,floor,true,true);
assert.deepEqual(adaptive,exact);
assert(adaptive.x-start.x>.65&&slow.x-start.x<.23);
console.log('Low-rate production arrival frames reuse four collision-checked substeps; defaults untouched');
