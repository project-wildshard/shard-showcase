import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,surf,tag} from './rebuilt-block.mjs';
import {mainStreetCorner,clipArmsNativeCorner,closeMainStreetCorner} from './main-street-corner-cuts.mjs';

const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const ab=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
const {scene:base}=await new GLTFLoader().register(()=>({name:'testTexture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(ab,'');
base.updateMatrixWorld(true);
const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push({o,g:o.geometry,lot:tag(o,base),shown:o.visible});});
const trace=(list,x,y,z,dx=1,dz=1)=>new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(dx,0,dz).normalize(),0,12).intersectObjects(list,false)[0];
const shape=mainStreetCorner(2,lots[1]);
const stock=meshes.find(o=>o.lot===2&&o.g.attributes.position.count===24&&/lime$/.test(o.o.material.name)).o;
const axes=[-69,-66,-64.5,-62,-60].flatMap(x=>[.37,1.4,2.85,6.3].map(y=>[x,y]));
const window=meshes.find(o=>o.lot===2&&/glass$/.test(o.o.material.name)).o;
const lights=[3.81,6.44,7.10].flatMap(y=>[-70.97,-70.57,-70.25].map(x=>[x,y]));
const lightHits=lights.map(([x,y])=>trace([window],x,y,4,0,1)?.point.z);
assert(lightHits.every(Number.isFinite));
const hits=axes.map(([x,y])=>trace([stock],x,y,4,0,1)?.point.z);
assert(hits.every(x=>Number.isFinite(x)));
const nativeMeshes=clipArmsNativeCorner({base,tag,shape});
assert(meshes.every(v=>v.shown===v.o.visible));
assert.equal(meshes.filter(v=>v.g!==v.o.geometry).length,nativeMeshes);
for(const q of meshes.filter(v=>v.g!==v.o.geometry))assert.equal(q.lot,2);
assert(lights.every(([x,y],i)=>Math.abs(trace([window],x,y,4,0,1)?.point.z-lightHits[i])<.00002));
const after=axes.map(([x,y])=>trace([stock],x,y,4,0,1)?.point.z);
assert(after.every((v,i)=>Math.abs(v-hits[i])<.00002));
const cases=[];
for(const id of [2,4]){
 const make=()=>{const s=mainStreetCorner(id,lots[id-1]),g=new T.Group(),d=drafter();
  const proof=closeMainStreetCorner({d,shape:s,surf,floorY:()=>.056});d.attach(g);g.updateMatrixWorld(true);return {s,g,proof};};
 const a=make(),b=make();
 assert.deepEqual(a.proof,b.proof);
 for(const [i,o] of a.g.children.entries())assert.deepEqual(o.geometry.attributes.position.array,b.g.children[i].geometry.attributes.position.array);
 const {s,g,proof}=a;let n=0,r=0;
 const [lo,hi]=proof.worklight;
 for(const f of [.09,.31,.49,.69,.92])for(const y of [.22,.88,1.66,2.39,lo-.22,lo+.22,hi-.22,hi+.15,s.h-.10]){
  const p=s.point(f,y),v=s.point(f,y,1.5);
  const ins=trace(g.children,...v);
  assert(ins,[id,f,y]);const g0=s.signed(...ins.point.toArray());
  if(f>.27&&f<.72&&y>lo&&y<hi){assert(g0/(1+s.Zscale)>.110&&g0/(1+s.Zscale)<.22,[id,f,y,g0]);r++;}
  else{assert(Math.abs(g0)<.18,[id,f,y,g0]);n++;}
  assert(Math.abs(s.signed(...p))<1e-6);
 }
 cases.push({lot:id,solidRayHits:n,recessRayHits:r,proof});
}
console.log(JSON.stringify({repeatable:true,nativeMeshes,unchangedMainFrontTraces:axes.length,unchangedNorthWindowTraces:lights.length,faces:cases}));
