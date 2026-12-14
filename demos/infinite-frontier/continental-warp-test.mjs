import assert from 'node:assert/strict';
import {geomorphKey,unchartedMix} from './continental-warp.mjs';
import {outerEntry} from './outer-entry.mjs';
import {height,noise,TILE,NEAR,FAR,tileHeight} from './world.mjs';
let protectedViews=0;
for(const p of Object.values(outerEntry)){
 const q=geomorphKey(p.x,p.z,noise);
 assert.deepEqual(q,{x:p.x,z:p.z,m:0});
 assert.equal(unchartedMix(p.x+840,p.z+840),0);
 protectedViews++;
}
let points=0,maxWarp=0,movePastKm=0,maxNeighbourDisplacement=0;
for(let z=-78000;z<78000;z+=1799)for(let x=-81000;x<81000;x+=1667){
 const a=geomorphKey(x,z,noise),b=geomorphKey(x+.1,z-.12,noise);
 const delta=Math.hypot(a.x-b.x,a.z-b.z),d=Math.hypot(x-a.x,z-a.z);
 assert(delta<2&&d<4050&&Number.isFinite(height(a.x,a.z)));
 maxNeighbourDisplacement=Math.max(maxNeighbourDisplacement,delta);
 maxWarp=Math.max(maxWarp,d);if(d>1000)movePastKm++;
 points++;
}
assert(movePastKm>2500&&maxWarp>1850);
let edges=0;
for(const [x,z] of [[120,61],[-64,39],[-273,422],[629,-674]]){
 for(let j=0;j<=FAR;j++){
  assert.equal(tileHeight(x,z,NEAR,4*j,NEAR),tileHeight(x+1,z,0,j,FAR));
  assert.equal(tileHeight(x,z,4*j,NEAR,NEAR),tileHeight(x,z+1,j,0,FAR));
  edges+=2;
 }
}
console.log(JSON.stringify({points,protectedViews,maxWarp,movePastKm,maxNeighbourDisplacement,sharedEdges:edges}));
