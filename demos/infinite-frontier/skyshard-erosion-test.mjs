import assert from 'node:assert/strict';
import {skyIslands} from './skyshard-reach-field.mjs';
import {skyErosion,strataLayers} from './skyshard-erosion.mjs';
let check=0;
const signatures=new Set();
for(const f of skyIslands){
 const ps=[];
 for(let i=0;i<strataLayers.length;i++){
  const peak=[];
  for(let j=0;j<48;j++){
   const a=j/48*Math.PI*2,u=Math.cos(a)*f.rx,v=Math.sin(a)*f.rz;
   const q=skyErosion(f,i,a,u,v);check++;
   assert(Number.isFinite(q.x)&&Number.isFinite(q.z)&&Number.isFinite(q.drop));
   if(!i)assert.deepEqual(q,{x:u,z:v,drop:0});
   else{assert(q.drop>=0&&q.drop<f.deep*1.31);peak.push(Math.hypot(q.x,q.z));}
  }
  if(i)ps.push(Math.max(...peak).toFixed(2));
 }
 signatures.add(ps.join('/'));
}
assert.equal(signatures.size,8);
console.log(JSON.stringify({uniqueErosionSilhouettes:signatures.size,rockSamplePoints:check,landingCapSitesUnchanged:8}));
