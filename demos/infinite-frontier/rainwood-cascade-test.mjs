import assert from 'node:assert/strict';
import {buildRainwoodCascade} from './rainwood-cascade.mjs';
const a=buildRainwoodCascade();assert(a.root.children.length===2&&a.receipt.channels===2);
const r=a.receipt;assert(r.particleCount===350);
for(let i=0;i<r.startsGaugedToTerrain.length;i+=2){
 const [start,end]=r.startsGaugedToTerrain.slice(i,i+2);
 assert(!start.end&&end.end&&start.h-end.h>60&&end.h<r.riverElevation);
}
assert(a.receipt.visualOnly);
console.log(JSON.stringify(r));
