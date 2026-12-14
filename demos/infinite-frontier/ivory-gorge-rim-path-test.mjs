import assert from 'node:assert/strict';
import {ivoryGorgeRimPath,ivoryRimTracker} from './ivory-gorge-rim-path.mjs';
import {buildIvoryRimMarks} from './ivory-gorge-rim-marks.mjs';
const p=ivoryGorgeRimPath(),m=buildIvoryRimMarks(p);
assert(p.length>1300&&p.ascent>169&&p.maxGrade<.441);
assert(m.cairns>53&&m.root.children.length===2);
let floor=Infinity;
for(const p of m.root.children)for(let j=0;j<p.count;j++)floor=Math.min(floor,p.instanceMatrix.array[16*j+13]);
assert(Number.isFinite(floor));m.dispose();
console.log(JSON.stringify({metres:p.length,ascent:p.ascent,steeredLegs:p.points.length,maxGrade:p.maxGrade,cairns:m.cairns,errors:[]}));

const walk=ivoryRimTracker(p);assert(!walk(p.points.at(-1),true));walk(p.points[0],true);
assert(!walk(p.points.at(-1),true));
let completed=0;
for(let j=1;j<p.points.length;j++){
 const a=p.points[j-1],b=p.points[j],n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/2.5);
 for(let i=0;i<=n;i++){
  const t=i/n;completed+=walk({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t},true)?1:0;
 }
}
assert.equal(completed,1);
