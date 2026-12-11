import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {seatWorkStreets} from './seated-work-streets.mjs';

const file=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const mesh=[];base.traverse(o=>{if(o.isMesh)mesh.push(o);});
const saved=mesh.map(o=>[o,o.geometry,o.material,o.matrixWorld.elements.slice(),o.visible]);
const ray=new T.Raycaster(),v=new T.Vector3(0,-1,0);
const floorY=(x,z)=>{ray.set(new T.Vector3(x,.63,z),v);ray.far=1;return ray.intersectObjects(mesh,false)[0]?.point.y??null;};
const probe=[];
for(const [x0,x1,z0,z1] of [[-56,-36,-20.14,-16],[-127,-107,-33.5,-26.08]])
 for(let i=0;i<21;i++)for(let j=0;j<15;j++)probe.push([T.MathUtils.lerp(x0,x1,i/20),T.MathUtils.lerp(z0,z1,j/14)]);
const a=probe.map(p=>floorY(...p));
const result=seatWorkStreets({scene,base,floorY});
assert.deepEqual(probe.map(p=>floorY(...p)),a);
assert.equal(result.support.reduce((n,q)=>n+q.samples,0),306);
assert.equal(result.native.length,8);
for(const [o,g,m,x,visible] of saved){
 assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,x);assert.equal(o.visible,visible);
 assert.equal(o.material!==m,result.native.includes(o.name));
}
const seats={};
for(const k of ['w278-25-south-east','w278-06-north-west','w278-03-north-east']){
 const {eye,aim}=poses[k],y=floorY(eye[0],eye[2]);
 assert(y!==null&&Math.abs(eye[1]-y-1.7)<.105,[k,eye,y]);
 seats[k]={eye,aim,ground:y};
}
console.log(JSON.stringify({nativeMeshes:mesh.length,nativeSurfaceProbes:a.length,seats,materialDonors:result.native}));
