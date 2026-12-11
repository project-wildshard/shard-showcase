import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)), V=(...p)=>new T.Vector3(...p);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const scene=new T.Scene(),ray=new T.Raycaster();scene.add(base);scene.updateMatrixWorld(true);
const src=[];base.traverse(o=>{if(o.isMesh)src.push([o,o.geometry,o.material,o.matrixWorld.elements.slice(),o.visible]);});const meshes=src.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
import {rebuildCurtainHouses,buildCurtainWorkLanes} from './curtain-houses.mjs';
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));

const baseline=rebuildCurtainHouses({scene,base,lots,floorY,cooperGallery:true,tradeArcades:true});
const before=scene.children.at(-1);scene.remove(before);
const updated=rebuildCurtainHouses({scene,base,lots,floorY,cooperGallery:true,tradeArcades:true,serviceEnds:true});
const end=scene.children.at(-1);scene.updateMatrixWorld(true);
let sideFaces=0,boxes=0,alleys=0;
for(const [i,b] of baseline.rebuilt.entries()){
 const a=updated.rebuilt[i];
 assert.equal(a.id,b.id);assert.equal(a.masked,b.masked);
 assert.equal(a.faces.filter(f=>f.streetDoor).length,b.faces.filter(f=>f.streetDoor).length);
 for(const [k,f] of a.faces.entries()){
  if(!f.serviceEnd){assert.deepEqual(f,b.faces[k]);continue;}
  const t=f.serviceEnd;
  assert.equal(t.lot,a.id);assert.equal(t.openingCount,6);assert(t.footingBlocks>50&&t.maximumProjection<.22);
  assert.equal(t.doorsAdded,0);assert.equal(t.collisionChanged,false);sideFaces++;
 }
 const l=lots[a.id-1],g=end.children[i],q=new T.Box3().setFromObject(g,true);
 assert(q.min.x>=l.x0-.02&&q.max.x<=l.x1+.02&&q.min.z>=l.z0-.02&&q.max.z<=l.z1+.02);
 boxes++;
 const is16=a.id===16,x=is16?l.x0-.10:l.x1+.10;
 for(let j=1;j<22;j++){
  const z=T.MathUtils.lerp(l.z0,l.z1,j/22);
  for(const y of [.13,.80,1.70,2.20]){
   ray.set(V(x,y,z),V(is16?-1:1,0,0));ray.far=.25;
   assert.equal(ray.intersectObject(g,true).length,0,[x,y,z]);alleys++;
  }
 }
}
updated.surface=buildCurtainWorkLanes({scene,floorY});
assert(updated.surface.nativeRouteHeightUnchanged&&updated.surface.phases.length===3);
assert(updated.surface.phases.every(p=>p.maxLift<=.025&&p.flags>=12));
assert.equal(sideFaces,2);assert.equal(boxes,2);
assert.deepEqual(updated.samples,baseline.samples);
assert.deepEqual(updated.keptDeck,baseline.keptDeck);
for(const [o,geometry,m,w] of src){assert.equal(o.geometry,geometry);assert.equal(o.material,m);assert.deepEqual(o.matrixWorld.elements,w);}
const seats={};
for(const key of ['w290-10-south','w290-16-west','w290-31-north','w290-31-east','w278-25-south-east']){
 const p=poses[key],g=floorY(p.eye[0],p.eye[2]);
 assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.003,[key,g]);seats[key]={...p,ground:g};
}
console.log(JSON.stringify({baseline,updated,sideFaces,boxes,alleys,seats,nativeSourceMeshes:src.length}));
