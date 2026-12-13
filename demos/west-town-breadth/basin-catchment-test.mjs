import * as T from 'three';
import assert from 'node:assert/strict';
import {buildBasinCatchment,catchmentHeight,insideSource} from './basin-catchment.mjs';
import {terrain as eastTerrain,groundY} from '../east-gate-verge/terrain.mjs';
const scene=new T.Scene(),east=eastTerrain();east.rotation.y=-Math.PI/2;scene.add(east);
const keep=east.geometry,material=east.material,rotation=east.rotation.y;
const r=buildBasinCatchment({scene});scene.updateMatrixWorld(true);
const grid=scene.getObjectByName('Continuous underlay and Shardbreak foothills');
const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
const at=(object,x,z)=>{ray.set(p.set(x,110,z),down);ray.far=130;return ray.intersectObject(object,false)[0]?.point.y??null;};
let samples=0,clear=Infinity;
for(let i=0;i<=47;i++)for(const z of [-6.18,-5.4,-4.1,-2,0,1.7,3.99,5.89,6.19]){
 const x=3.09+106.6*i/47,native=at(east,x,z),back=at(grid,x,z);
 assert(insideSource(x,z)&&native!==null&&back!==null);
 assert(back<native-.095,[x,z,native,back].join(','));
 assert(Math.abs(native-groundY(z,-x)+.014)<.030);
 clear=Math.min(clear,native-back);samples++;
}
let lateral=0;
for(const x of [3.0,7.5,14,26,39,55,71,90,104,110,134,160,189,225,281,350,421])
 for(const z of [-401,-275,-207,-164,-119,-77,-65,-62,62,63,75,105,151,198,270,404]){
  const y=at(grid,x,z);assert(y!==null);assert(Math.abs(y-catchmentHeight(x,z))<.95);
  lateral++;
 }
assert(r.triangles>40000&&r.woodland.trees>=220&&!r.collisionChanged&&!r.usesNewFog);
for(const [x,y,z] of r.woodland.rootPoints){assert(!insideSource(x,z));assert(Math.abs(at(grid,x,z)-y)<.002);}
assert.equal(east.geometry,keep);assert.equal(east.material,material);assert.equal(east.rotation.y,rotation);
console.log(JSON.stringify({samples,underlapMin:+clear.toFixed(4),lateral,rooted:r.woodland.trees,triangles:r.triangles,bounds:r.bounds}));
