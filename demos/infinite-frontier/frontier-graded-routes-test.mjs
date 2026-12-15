import assert from 'node:assert/strict';
import {gradedRoutes,arcRoadLandmarks} from './frontier-graded-routes.mjs';
import {atlasToPixel,atlasToWorld} from './frontier-atlas-model.mjs';
assert(gradedRoutes.length===2&&arcRoadLandmarks.length===2);
for(const route of gradedRoutes){
 let dist=0;
 for(let i=1;i<route.points.length;i++)dist+=Math.hypot(route.points[i].x-route.points[i-1].x,route.points[i].z-route.points[i-1].z);
 assert(Math.abs(dist-route.length)<30);
 const [pos]=route.points,frame={x:pos.x,z:pos.z,span:16000,width:298,height:180};
 const points=route.points.map(p=>atlasToPixel(frame,p.x,p.z));
 for(const [i,q] of points.entries()){
  const p=atlasToWorld(frame,q.u,q.v);
  assert(Math.hypot(p.x-route.points[i].x,p.z-route.points[i].z)<.0001);
 }
}
console.log(JSON.stringify({routes:gradedRoutes.map(x=>[x.id,x.length,x.points.length]),realWorldOverlay:true}));
