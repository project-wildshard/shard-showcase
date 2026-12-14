import assert from 'node:assert/strict';
import {height,land,groundAtWalk,latticeHeightStats} from './world.mjs';
const scenes=[[300,3490],[-1285,19244],[-19000,-10000],[31400,11800],[102725,142384],[-92325,64022]];
const samples=[];
for(const [cx,cz] of scenes)for(let i=-16;i<=16;i++)for(let j=-14;j<=14;j++){
 const x=Math.round(cx/2)*2+i*2,z=Math.round(cz/2)*2+j*2;samples.push({x,z,y:land(x,z).y});
}
const start=latticeHeightStats();for(const q of samples)assert.equal(height(q.x,q.z),q.y);
const after=latticeHeightStats();for(const q of samples)assert.equal(height(q.x,q.z),q.y);
const again=latticeHeightStats();assert.equal(again.hits-after.hits,samples.length);
for(const [x,z] of scenes){assert.equal(height(x+.21,z-.57),land(x+.21,z-.57).y);assert(Number.isFinite(groundAtWalk(x,z)));}
assert(again.misses>start.misses&&again.samples<=again.limit);
console.log(JSON.stringify({samples:samples.length,repeatedExactHits:again.hits-after.hits,offGridEvaluatedExactly:true,boundedCacheLimit:again.limit}));
