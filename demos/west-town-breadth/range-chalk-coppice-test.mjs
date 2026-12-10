import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitRangeBerm} from './range-berm.mjs';

const file=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength);
async function build(chalkCoppice){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'mockTexture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 const scene=new T.Group(),native=[];
 base.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.geometry.attributes.position,o.geometry.index,o.material]);});
 const proof=fitRangeBerm({scene,base,floorY:()=>.028,chalkCoppice});
 assert(native.every(([o,g,p,i,m])=>o.geometry===g&&g.attributes.position===p&&g.index===i&&o.material===m));
 scene.updateMatrixWorld(true);
 return {scene,proof};
}
const a=await build(false),b=await build(true);
const {coppice,...retained}=b.proof;
assert.deepEqual(retained,a.proof);
assert.equal(coppice.scars,4);assert(coppice.stems>65);assert.equal(coppice.crowns,coppice.stems*3);
const donor=b.scene.children[0].children[0];
assert.deepEqual(donor.geometry.attributes.position.array,a.scene.children[0].children[0].geometry.attributes.position.array);
assert.deepEqual(donor.geometry.index.array,a.scene.children[0].children[0].geometry.index.array);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
for(const [x,y,z] of coppice.rootSamples){
 ray.set(new T.Vector3(x,20,z),down);
 const p=ray.intersectObject(donor)[0]?.point;
 assert(p&&Math.abs(y-p.y)<.15,[x,y,z,p?.y]);
}
for(const m of b.scene.children[0].children.slice(2)){
 const g=m.geometry,p=g.attributes.position,n=g.attributes.normal;
 for(let i=0;i<p.count;i++){
  assert(Number.isFinite(n.getX(i)+n.getY(i)+n.getZ(i)));
  assert(p.getX(i)>=-92&&p.getX(i)<=-14&&p.getZ(i)>156.75&&p.getZ(i)<168);
 }
 assert(!m.castShadow&&!m.receiveShadow);
}
const c=await build(true);assert.deepEqual(b.proof,c.proof);
for(let i=2;i<5;i++)assert.deepEqual(b.scene.children[0].children[i].geometry.attributes.position.array,c.scene.children[0].children[i].geometry.attributes.position.array);
console.log(JSON.stringify({scars:coppice.scars,stems:coppice.stems,crowns:coppice.crowns,triangles:coppice.triangles,
 bounds:coppice.bounds,measuredRootContacts:coppice.rootSamples.length,nativeExact:true,donorMeshExact:true,deterministic:true}));
