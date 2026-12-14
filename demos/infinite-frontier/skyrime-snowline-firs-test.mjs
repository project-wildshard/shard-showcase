import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {makeSkyrimeFirGrove,skyrimeFirSeats} from './skyrime-snowline-firs.mjs';
import {planSkyrimeMoraine} from './skyrime-moraine-trail.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
const g=makeSkyrimeFirGrove(),t=planSkyrimeMoraine(),p=skyrimeFirSeats();let count=0;
assert(p.length>179&&g.stats.batches===2);
for(const a of p){assert(a.y===groundAtWalk(a.x,a.z));}
for(let d=1;d<t.length;d+=2){
 const a=cliffPathSeat(t,d),b=cliffPathSeat(t,d+.12);
 assert(g.clear(a,b.x,b.z)&&p.every(t=>Math.hypot(a.x-t.x,a.z-t.z)>6.55));count++;
}
g.dispose();console.log(JSON.stringify({nativeFirSites:p.length,trailClearanceSamples:count,batches:2}));
