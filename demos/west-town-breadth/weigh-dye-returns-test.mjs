import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {rebuildWeighDyeReturns,seatWeighDyeAprons} from './weigh-dye-returns.mjs';

const bytes=await readFile(new URL('../baseline/range-landscape-WIP.glb', import.meta.url)), V=(...a)=>new T.Vector3(...a);
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const scene=new T.Scene(),ray=new T.Raycaster();scene.add(base);scene.updateMatrixWorld(true);
const source=[];base.traverse(o=>{if(o.isMesh)source.push([o,o.geometry,o.material,o.matrixWorld.toArray(),o.visible]);});
const floors=source.map(s=>s[0]);
const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(floors,false)[0]?.point.y??null;};
const seats={};
for(const k of ['corner-lot-05-north-west','corner-lot-28-south-east','w278-25-south-east']){
 const {eye,aim}=poses[k],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.09,[k,eye,ground]);seats[k]={eye,aim,ground};
}
const updated=rebuildWeighDyeReturns({scene,lots,floorY}),newGeometry=scene.children.at(-1);
assert(updated.loft.nativeRoofRetained&&updated.loft.ridge<9.8&&updated.dye.slabs>=12&&updated.dye.parts.length===2);
assert(updated.triangles<12000);scene.updateMatrixWorld(true);
let clearDoorRays=0;
for(const [x,z,dx,dz] of [[-112,3.52,0,1],[-105.5,34.03,0,-1],[-105.5,16.88,0,1]])
 for(const dx2 of [-.65,-.325,0,.325,.65])for(const y of [.41,.70,1.15,1.48,1.83]){
  ray.set(V(x+dz*dx2,y,z-dx*dx2),V(dx,0,dz));ray.far=2.6;
  assert.equal(ray.intersectObject(newGeometry,true).length,0,[x,y,z]);clearDoorRays++;
 }
for(const [o,g,m,w,v] of source){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.deepEqual(o.matrixWorld.toArray(),w);assert.equal(o.visible,v);
}
// Mixed-mesh fixtures ensure an apron material never repaints a gate pier.
const materialScene=new T.Scene(),m=new T.MeshStandardMaterial();
const fixture=(name,x,y,z,h)=>{
 const q=new T.Mesh(new T.BoxGeometry(2,h,2),m);q.name=name;q.position.set(x,y,z);materialScene.add(q);return q;
};
const good=[fixture('Road at Weigh House',-119,.04,5,.05),fixture('Road at Dye Court',-99,.04,33,.05),fixture('Dye Court frontage apron',-96,.04,35,.05)];
const wall=fixture('Street pier',-121,2,5,4),remote=fixture('Market road',-42,.04,-20,.05);
materialScene.updateMatrixWorld(true);
const materialFit=seatWeighDyeAprons(materialScene);
assert.equal(materialFit.slots,3);assert.equal(wall.material,m);assert.equal(remote.material,m);
assert(good.every(q=>q.material!==m&&q.material===good[0].material));
const shader={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#define BASE_FLOOR 1\n#include <roughnessmap_fragment>'};
good[0].material.onBeforeCompile(shader);
assert(shader.fragmentShader.includes('}\n#define BASE_FLOOR 1'));
console.log(JSON.stringify({updated,clearDoorRays,seats,materialFixture:materialFit,sourceMeshes:source.length}));
