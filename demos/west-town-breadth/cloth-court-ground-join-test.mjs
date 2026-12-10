import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {joinClothCourtGround} from './cloth-court-ground-join.mjs';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'local-test-map',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
const snapshot=[];base.traverse(o=>{if(o.isMesh)snapshot.push([o,o.geometry,o.material,o.visible]);});
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),top=new T.Vector3(),original=snapshot.map(q=>q[0]);
const floorY=(x,z)=>{ray.set(top.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(original,false)[0]?.point.y??null;};
const p=joinClothCourtGround({scene,base,lots,floorY});
scene.updateMatrixWorld(true);
assert(snapshot.every(([o,g,m,v])=>o.geometry===g&&o.visible===v&&(o.material!==m)===(o.name===p.blendedGround)));
assert(!p.nativeGeometryChanged&&!p.nativeCollisionChanged);
const additions=scene.getObjectByName('Cloth and Dyers footways set into battered wall bases');
const bounds=new T.Box3().setFromObject(additions,true);
assert(bounds.min.x>=-126.58&&bounds.max.x<=-102.34&&bounds.max.z<=20.401&&bounds.max.y<.96&&bounds.min.z>=15.6,JSON.stringify([bounds.min.toArray(),bounds.max.toArray()]));
let contacts=0,entry=0;
for(const phase of p.aprons){
 for(const [x,y,z] of phase.supports){
  assert(Math.abs(floorY(x,z)-y)<1e-7);
  ray.set(new T.Vector3(x,.255,z),down);
  const hit=ray.intersectObject(additions,true)[0];
  if(hit){assert(hit.point.y-y<=.075&&hit.point.y-y>=.015,[phase.id,x,z,hit.point.y-y]);contacts++;}
 }
}
for(const x of [-120.32,-120.1,-119.7,-119.5,-119.2,-119,-118.68])for(const y of [.25,.45,.63]){
 ray.set(new T.Vector3(x,y,19.7),new T.Vector3(0,0,1));ray.far=.71;
 assert(!ray.intersectObject(additions,true).length,[x,y]);entry++;
}
assert(contacts>=23&&entry===21,[contacts,entry]);
console.log(JSON.stringify({originalMeshIdentities:snapshot.length,contactRays:contacts,unobstructedDoorRays:entry,aprons:p.aprons.map(o=>({id:o.id,flags:o.flags,runoff:o.runoff,skipped:o.skipped})),plinths:p.plinths.map(x=>x.pieces)}));
