import assert from 'node:assert/strict';
import {buildHarborSeawalls,harborSeawallsNear} from './frostglass-harbor-seawalls.mjs';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {frostSkiffHull} from './frostglass-inlet-skiff-route.mjs';
const [a,b,c]=[[656,-619],[473,-618],[454,-641]].map(([s,v])=>frostglassSeat(s,v));
const o=buildHarborSeawalls(),q=o.receipt,g=o.root.children[0].geometry;
assert(q.foundationSections===5&&q.buttresses>=4&&q.coping>=135&&q.saltDrains>=12&&q.courses>=1400&&q.tiers===2&&q.draws===1&&q.offFootpath);
assert(g.attributes.position.array.every(Number.isFinite)&&g.attributes.normal.array.every(Number.isFinite));
assert(harborSeawallsNear(a.x,a.z)&&!harborSeawallsNear(a.x+5000,a.z-7000));
for(const [p,t] of [[a,b],[b,c]])for(let i=0;i<=30;i++){
 const x=(p.x*(30-i)+t.x*i)/30,z=(p.z*(30-i)+t.z*i)/30;
 assert(frostSkiffHull(x,z,Math.atan2(t.x-p.x,t.z-p.z)));
}
o.dispose();
console.log('Lower harbor: two landward retaining tiers, five contiguous founded wall sections, intact skiff approach.');
