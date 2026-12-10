import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {buildStableWestVentilation} from './stable-west-ventilation.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const glb=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
glb.scene.updateMatrixWorld(true);
const out=[];
for(const name of ['Stable_lime_plaster_wall','Stable_lime_plaster_wall001']){
 const original=glb.scene.getObjectByName(name);
 assert(original.isMesh&&original.visible);
 const native=new T.Box3().setFromObject(original),p=native.getCenter(new T.Vector3());
 const w=native.max.z-native.min.z;
 const d=drafter(),g=new T.Group();
 const receipt=buildStableWestVentilation({d,t:new T.Matrix4(),w,h:native.max.y,prism,surf});
 const triangles=d.attach(g);
 g.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g);
 assert(receipt.courses>=27&&receipt.slats>=10);
 assert(b.min.x>=-w/2-.002&&b.max.x<=w/2+.002);
 assert(b.min.y>=.949&&b.max.y<=native.max.y+.001);
 assert(b.max.z<=.255&&b.min.z>=-.515);
 const ray=(x,y)=>new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1)).intersectObject(g,true)[0]?.point.z;
 for(const v of receipt.vents){
  for(const x of [v.center-v.width*.22,v.center+v.width*.22])
   for(const f of [.33,.53,.69]){
    const z=ray(x,v.bottom+f*(v.top-v.bottom));
    assert(z<-.220&&z>=-.52,[name,x,f,z]);
   }
 }
 for(const x of [-w*.427,w*.427]){
  assert(ray(x,2.36)>-.018);
  assert(ray(x,4.43)>-.069);
 }
 assert(native.equals(new T.Box3().setFromObject(original)));
 assert(original.visible);
 out.push({name,nativeCenter:p.toArray(),nativeBounds:[native.min.toArray(),native.max.toArray()],renderBounds:[b.min.toArray(),b.max.toArray()],receipt,triangles});
}
assert.equal(out.reduce((s,p)=>s+p.receipt.vents.length,0),3);
const [south,north]=[...out].sort((a,b)=>b.nativeCenter[2]-a.nativeCenter[2]);
const gap=south.nativeBounds[0][2]-north.nativeBounds[1][2];
assert(gap>3.59&&gap<3.61);
for(const p of out){
 const [min,max]=p.renderBounds;
 assert(p.nativeCenter[2]+min[0]>=p.nativeBounds[0][2]-.002);
 assert(p.nativeCenter[2]+max[0]<=p.nativeBounds[1][2]+.002);
}

console.log(JSON.stringify(out,null,2));
