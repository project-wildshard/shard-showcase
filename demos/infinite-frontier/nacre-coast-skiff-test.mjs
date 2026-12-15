import assert from 'node:assert/strict';
import {nacreSkiffDocks,nacreSkiffCanBoard,nacreSkiffHull,nacreSkiffMoor,NACRE_COAST_COURSE,nacreCoastPassage} from './nacre-coast-skiff-route.mjs';
const a=nacreCoastPassage(0);let sites=0;
for(const [i,d] of nacreSkiffDocks.entries()){
 assert(nacreSkiffCanBoard({...d.foot,y:d.deck},i)&&nacreSkiffMoor(d)===i&&nacreSkiffHull(d.x,d.z,d.bearing));
}
for(let j=1;j<NACRE_COAST_COURSE.length;j++){
 const p=NACRE_COAST_COURSE[j-1],q=NACRE_COAST_COURSE[j],az=Math.atan2(q.x-p.x,q.z-p.z),count=Math.ceil(Math.hypot(q.x-p.x,q.z-p.z)/4);
 for(let k=0;k<=count;k++){
  const x=p.x+(q.x-p.x)*k/count,z=p.z+(q.z-p.z)*k/count;
  assert(nacreSkiffHull(x,z,az),JSON.stringify({j,k,x,z}));a.advance({x,z});sites++;
 }
}
assert(a.passed(1));
const hop=nacreCoastPassage(0);for(const p of NACRE_COAST_COURSE)hop.advance(p);assert(!hop.passed(1));
console.log(JSON.stringify({depthStations:sites,...a.state()}));
