import assert from 'node:assert/strict';
import {russetFootprint,russetRelief} from './russet-escarpment-field.mjs';
import {marketWorld,fieldMarket} from './frontier-market-field.mjs';
import {marketRoad} from './frontier-market-road.mjs';
import {russetEscarpmentSeat} from './russet-escarpment-entry.mjs';
import {groundAtWalk,noise} from './world.mjs';
const m=fieldMarket(11,7),oldY=29.796236439333562;
assert(m.x===73044&&m.z===47366&&Math.abs(m.y-oldY)<1e-10);
const r=marketRoad(m);assert(Math.abs(r.pathMetres-322.08150011732596)<1e-7);
for(const n of [...r.points,m,{x:0,z:0},{x:-1200,z:19450},{x:8943,z:-13}])assert(russetRelief(n.x,n.z,noise)===0);
let high=0,edge=0,peak=0,total=0;
for(let v=100;v<=1300;v+=13)for(let u=-735;u<=735;u+=13){
 const q=marketWorld(m,u,v),h=russetRelief(q.x,q.z,noise);assert(h>=0&&h<330&&russetFootprint(q.x,q.z)<=1);
 if(Math.abs(u)>724||v>=1276){assert(h===0);edge++;}
 if(h>100)high++;peak=Math.max(peak,h);total++;
}
const s=russetEscarpmentSeat('russet-overlook');assert(groundAtWalk(s.x,s.z)>250&&s.pitch<-.21);
assert(edge>290&&peak>260&&high>1400);
console.log(JSON.stringify({gridSamples:total,over100MetreHeights:high,peakRelief:peak,oldExchangeSeatExact:true,oldCairnRoadExact:true,edgeSamples:edge}));
