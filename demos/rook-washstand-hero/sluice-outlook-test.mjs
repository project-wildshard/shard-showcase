import assert from 'node:assert/strict';
import * as T from 'three';
import {buildSluiceOutlook,laneZ,outline} from './sluice-outlook.mjs';

const view=buildSluiceOutlook(),again=buildSluiceOutlook();
const p=view.userData.outlook,t=view.children[0];
assert.deepEqual(p,again.userData.outlook);
assert.equal(p.trees.length,17);
assert.ok(p.triangles<45000);
assert.ok(p.blades>=3500&&p.blades<3750);
assert.equal(view.children.length,4);
assert.deepEqual([p.bounds[0][0],p.bounds[1][0],p.bounds[0][2],p.bounds[1][2]],outline);
assert.ok(p.bounds[0][0]>p.originalGateEndX+.8&&p.bounds[0][0]>p.originalRouteEndX+18);
assert.ok(p.bounds[1][1]>=8&&p.bounds[1][1]<12);
const cast=new T.Raycaster();
function ground(x,z){
 cast.set(new T.Vector3(x,13,z),new T.Vector3(0,-1,0));
 const h=cast.intersectObject(t)[0];
 assert.ok(h,'Continuous outlook surface');
 return h.point.y;
}
for(const [x,y,z] of p.trees){
 assert.ok(Math.abs(y-ground(x,z))<.055,'Tree footing seated on the actual mesh');
 assert.ok(Math.abs(z-laneZ(x))>2.3,'No tree on the cart path');
}
for(let x=27;x<=64;x+=.35){
 assert.ok(ground(x,laneZ(x))<(x<43?.54:2.8),'Cart path stays in the saddle');
 assert.ok(Math.abs(ground(x,laneZ(x))-ground(x+.2,laneZ(x+.2)))<.13,'No slab steps on the path');
}
let first=0;
for(const x of [30.6,31,31.45]){
 for(const z of [-9.5,-8.6,8.6,9.5])assert.ok(ground(x,z)<=.057,'Original cottage plinth is not buried');
}
for(let i=0;i<view.children.length;i++){
 const a=view.children[i].geometry.attributes,b=again.children[i].geometry.attributes;
 assert.deepEqual(a.position.array,b.position.array);
 assert.deepEqual(a.color.array,b.color.array);
 assert.ok(a.position.array.every(Number.isFinite));
 first+=a.position.count;
}
console.log(JSON.stringify({outlook:p,checkedTreeFootings:p.trees.length,
 checkedCottagePads:12,lanewayVisibleAndClear:true,deterministicVertexCount:first}));
