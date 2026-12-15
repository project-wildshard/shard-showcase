import assert from 'node:assert/strict';
import {frostSkiffDocks,FROST_SKIFF_COURSE,frostSkiffHull,frostSkiffMoor,frostSkiffCanBoard,frostSkiffPassage} from './frostglass-inlet-skiff-route.mjs';
import {frostQuayFloor} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildFrostglassSkiff} from './frostglass-inlet-skiff.mjs';
for(let i=0;i<2;i++){
 const d=frostSkiffDocks[i],f=d.foot;
 assert(frostSkiffCanBoard({...f,y:frostQuayFloor(f.x,f.z,groundAtWalk(f.x,f.z),d.deck)},i));
 assert(frostSkiffMoor({...d,vesselSpeed:.9})===i&&frostSkiffMoor({...d,vesselSpeed:6})===-1);
}
const a=frostSkiffPassage(0);let n=0;
for(let i=1;i<FROST_SKIFF_COURSE.length;i++){
 const s=FROST_SKIFF_COURSE[i-1],e=FROST_SKIFF_COURSE[i],head=Math.atan2(e.x-s.x,e.z-s.z),d=Math.hypot(e.x-s.x,e.z-s.z);
 for(let t=0;t<=1;t+=.018){
  const p={x:s.x+t*(e.x-s.x),z:s.z+t*(e.z-s.z)};assert(frostSkiffHull(p.x,p.z,head),JSON.stringify({i,t,p,head}));a.advance(p);n++;
 }
}
assert(a.state().metres>450&&a.reached(1)&&!a.reached(0));
const model=buildFrostglassSkiff();model.update(frostSkiffDocks[0].x,frostSkiffDocks[0].z,frostSkiffDocks[0].bearing,0,0,0);model.dispose();
console.log(JSON.stringify({...a.state(),samples:n,realDocking:true,boat:model.receipt}));
