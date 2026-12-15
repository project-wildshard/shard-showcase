import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const [module='./world.mjs']=process.argv.slice(2);
const {windowPlan,tileHeight,latticeHeightStats}=await import(module);
const h=createHash('sha256');
const f=new Float64Array(1024);let next=0,samples=0;
const start=performance.now(),probes=[];
for(const [x,z] of [[447598.923,69476.487],[447859.827,69476.487],[447858.523,69216.492],[447598.923,69476.487]]){
 const plan=windowPlan(x,z);
 assert.equal(plan.tiles.length,121);
 for(const a of plan.tiles){
  for(let j=0;j<=a.n;j++)for(let i=0;i<=a.n;i++){
   f[next++]=tileHeight(a.x,a.z,i,j,a.n);samples++;
   if(next===f.length){h.update(new Uint8Array(f.buffer));next=0;}
  }
 }
 probes.push(latticeHeightStats());
}
h.update(new Uint8Array(f.buffer,0,next*8));
console.log(JSON.stringify({samples,checksum:h.digest('hex'),cache:latticeHeightStats(),plans:probes,elapsedMs:Math.round(performance.now()-start)}));
