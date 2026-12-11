import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {rebuildAlleyWorkEdges,fitAlleyStreetFabric} from './alley-work-edges.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const scene=new T.Scene(), V=(...a)=>new T.Vector3(...a), cast=new T.Raycaster();
scene.add(base);scene.updateMatrixWorld(true);
const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.toArray(),o.visible]);});
const floors=native.map(s=>s[0]);
const floorY=(x,z)=>{cast.set(V(x,.63,z),V(0,-1,0));cast.far=1;return cast.intersectObjects(floors,false)[0]?.point.y??null;};
const result=rebuildAlleyWorkEdges({scene,lots,floorY}),g=scene.children.at(-1);
scene.updateMatrixWorld(true);
assert.deepEqual(result.edges.map(e=>e.lot),[14,23,30]);
assert(result.collisionUnchanged&&result.streetPosts===0&&result.triangles<12000);
assert(result.edges.every(e=>(e.lowestOverhead===null||e.lowestOverhead>2.3)&&e.stonePavingSlabs===8&&e.support.length===6));
let finiteVertices=0,clearanceRays=0;
g.traverse(o=>{
 if(o.isMesh)for(const f of o.geometry.getAttribute('position').array){assert(Number.isFinite(f));finiteVertices++;}
});
for(const [cx,z,dir] of [[-105.5,-34,1],[-84,-34,-1],[-106.5,34,-1]]){
 for(const s of [-.68,-.34,0,.34,.68])for(const height of [.23,.59,1.04,1.56,2.19]){
  cast.set(V(cx+s,height,z),V(0,0,-dir));cast.far=2.69;
  assert.equal(cast.intersectObject(g,true).length,0,[cx+s,height,z]);clearanceRays++;
 }
}
// Preserve the usable strip down both lanes at eye level; roofs have no
// supports in this space, and no native triangle/transform was edited.
for(const zz of [-34.25,-34,-33.74,33.5,33.8,34,34.3]){
 for(const y of [.11,.75,1.7,2.14]){
  cast.set(V(-117,y,zz),V(1,0,0));cast.far=66;
  assert.equal(cast.intersectObject(g,true).length,0,[y,zz]);clearanceRays++;
 }
}
const seats={};
for(const key of ['alley-n','alley-n-reverse','south-blind-turn','w278-25-south-east']){
 const pose=poses[key],ground=floorY(pose.eye[0],pose.eye[2]);
 assert(ground!==null&&Math.abs(pose.eye[1]-1.7-ground)<.10,[key,ground]);seats[key]={...pose,ground};
}
for(const [o,geom,world,visible] of native){
 assert.equal(o.geometry,geom);assert.deepEqual(o.matrixWorld.toArray(),world);assert.equal(o.visible,visible);
}
const ground=new Map();
const wall=new T.Mesh(new T.BoxGeometry(2,3,2),new T.MeshStandardMaterial());
wall.position.set(-102,1.5,34);wall.name='Rebuilt block road';scene.add(wall);
const untouched=wall.material;
scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh&&/R02_source_north_back_alley|source_ground_plane_and_added_circulation_2/.test(o.name))ground.set(o,o.material);});
const street=fitAlleyStreetFabric({base,scene});
assert.equal(street.northDonors.length,2);
assert.equal(wall.material,untouched);
assert.equal(ground.size,3);
for(const [o,old] of ground){
 assert(o.material!==old);
 const vertexShader='#include <worldpos_vertex>',fragmentShader='#define BEFORE 1\n#include <alphamap_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>';
 const s={vertexShader,fragmentShader};o.material.onBeforeCompile(s);
 assert(s.fragmentShader.includes('}\n\n#define BEFORE 1'));
 assert(s.fragmentShader.includes('roughnessFactor-=min(max(roughnessFactor-.43,0.),aweShine)'));
}
console.log(JSON.stringify({result,street,finiteVertices,clearanceRays,seats,nativeMeshCount:native.length}));
