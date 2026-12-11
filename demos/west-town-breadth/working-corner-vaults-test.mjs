import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {cutServiceVaults,fitPumpPressureGallery,fitServiceCanopy} from './working-corner-vaults.mjs';
import {drafter,frontWall} from './rebuilt-block.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb', import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const scene=new T.Scene(),V=(...a)=>new T.Vector3(...a),ray=new T.Raycaster();
scene.add(base);scene.updateMatrixWorld(true);
const source=[];base.traverse(o=>{if(o.isMesh)source.push([o,o.geometry,o.material,o.matrixWorld.toArray(),o.visible]);});
const floor=source.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(floor,false)[0]?.point.y??null;};
const seats={};
for(const k of ['lot-21-south-west','lot-34-south-east','w278-25-south-east']){
 const {eye,aim}=poses[k], ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.09,[k,eye,ground]);seats[k]={eye,aim,ground};
}
const lot=lots[20], t=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(lot.x0+.44,0,(lot.z0+lot.z1)/2);
const s={id:21,wall:'#b8ab91',base:'#8d8875',oak:'#524637',roof:'#845e4a',trim:'#b7a687',door:'#615345',sets:[4.19,7.39,10.28],bay:3};
const d=drafter(),vaultScene=new T.Group(),vaults=cutServiceVaults({d,t,w:10.62,h:12,s,frontWall});
d.attach(vaultScene);scene.add(vaultScene);scene.updateMatrixWorld(true);
const box=new T.Box3().setFromObject(vaultScene,true);
assert(box.min.x>=lot.x0-.016&&box.max.z<=lot.z1+.016);
let vaultRays=0;
for(const u of [-3.27,.018,3.26])for(const y of [.82,1.13,1.55,1.80,2.06])for(const k of [-.41,0,.41]){
 const from=V(u+k,y,1.5).applyMatrix4(t);
 ray.set(from,V(1,0,0));ray.far=3;const near=ray.intersectObject(vaultScene,true)[0];
 assert(near&&near.distance>2.0&&near.distance<2.23,[u,y,k,near?.distance]);vaultRays++;
}
const pump=fitPumpPressureGallery({scene,lots,floorY}),fittings=scene.children.at(-1);scene.updateMatrixWorld(true);
let clearDoorRays=0;
for(const [x,z,dx,dz] of [[-49,34,0,-1],[-40.1,28.576,-1,0],[-40.1,23.3008,-1,0]])
 for(const dx2 of [-.68,-.34,0,.34,.68])for(const y of [.38,.7,1.03,1.36,1.69,1.99]){
  ray.set(V(x+dz*dx2,y,z-dx*dx2),V(dx,0,dz));ray.far=2.85;
  assert.equal(ray.intersectObject(fittings,true).length,0,[x,y,z]);clearDoorRays++;
 }
for(const [o,g,m,w,visible] of source){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.deepEqual(o.matrixWorld.toArray(),w);assert.equal(o.visible,visible);
}
const canopy=fitServiceCanopy({scene,lots,floorY});
assert(canopy.standingPosts===0&&canopy.landingPieces>=20);
scene.updateMatrixWorld(true);
for(const x of [-60.68,-60,-59.32])for(const y of [.41,.92,1.41,1.91,2.31,2.58]){
 ray.set(V(x,y,-34.36),V(0,0,-1));ray.far=2.2;
 assert.equal(ray.intersectObject(scene.children.at(-1),true).length,0);clearDoorRays++;
}
console.log(JSON.stringify({vaults,pump,canopy,vaultRays,clearDoorRays,seats,sourceMeshes:source.length}));
