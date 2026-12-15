import assert from 'node:assert/strict';
import {gradedRoutes} from './frontier-graded-routes.mjs';
import {morrowTarnEntry} from './morrowpine-headwater-field.mjs';
const routes=gradedRoutes.filter(r=>r.id.startsWith('atlas-morrow-')),gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
assert.equal(routes.length,3);
for(const r of routes){
 let dist=0;for(let i=1;i<r.points.length;i++)dist+=gap(r.points[i-1],r.points[i]);
 assert(dist>r.length*.97&&dist<r.length*1.01);
}
const gaps=routes.slice(1).map((r,i)=>gap(routes[i].points.at(-1),r.points[0]));
assert(gaps.every(g=>g<19)&&gap(routes.at(-1).points.at(-1),morrowTarnEntry())<.06);
console.log(JSON.stringify({chartedM:routes.reduce((a,r)=>a+r.length,0),junctionGapsM:gaps,headwaterAligned:true}));
