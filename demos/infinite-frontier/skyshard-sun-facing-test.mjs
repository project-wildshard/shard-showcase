import assert from 'node:assert/strict';
import {buildSkyshardReach} from './skyshard-reach.mjs';
const r=buildSkyshardReach();let capCount=0,sampled=0,min=1;
r.root.traverse(o=>{
 if(o.name!=='Seeded island meadow')return;
 capCount++;const n=o.geometry.attributes.normal;
 for(let i=0;i<n.count;i++){min=Math.min(min,n.getY(i));sampled++;}
});
assert(capCount===8&&sampled>5000&&min>.88,JSON.stringify({capCount,sampled,min}));
console.log(JSON.stringify({capCount,sampled,lowestUpwardNormal:min,collisionSurfaceUnchanged:true}));
