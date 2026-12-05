import assert from 'node:assert/strict';
import * as T from 'three';
import {buildServiceArcade,serviceOpening as o} from './service-arcade.mjs';
const g=buildServiceArcade();
g.updateMatrixWorld(true);
const box=new T.Box3().setFromObject(g,true);
assert.ok(box.min.x>=1.045&&box.max.x<=3.415);
assert.ok(box.max.z<=.45&&box.min.z>=-3.56);
assert.ok(box.min.y>=0&&box.max.y<=2.70);
const shot=(x,y)=>{
 const ray=new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1));
 return ray.intersectObject(g,true)[0]?.point.z;
};
let deep=0;
for(let y=1.13;y<=2.04;y+=.11)for(let x=1.57;x<2.90;x+=.13){
 const back=shot(x,y);
 assert.ok(back<.01&&back> -3.56,[x,y,back]);
 if(back< -2.18)deep++;
}
assert.ok(deep>=87,deep);
for(const x of [1.24,3.20])assert.ok(shot(x,1.2)>0);
for(const x of [1.57,2.23,2.87])assert.ok(shot(x,2.34)>0);
const materials=g.children.map(v=>({name:v.name,triangles:v.geometry.attributes.position.count/3,casts:v.castShadow}));
assert.ok(materials.length===6);
console.log(JSON.stringify({opening:o,low:box.min.toArray(),high:box.max.toArray(),deep,materials},null,2));
