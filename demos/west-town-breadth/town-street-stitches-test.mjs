import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {fitTownStreetStitches} from './town-street-stitches.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
import {fitCrossAndParkStonework} from './cross-and-park-stonework.mjs';
import {rebuildAlleyWorkEdges,fitAlleyStreetFabric} from './alley-work-edges.mjs';
const base=original,scene=new T.Group(),native=[];
scene.add(base);scene.updateMatrixWorld(true);
base.traverse(o=>{if(o.isMesh)native.push([o,new T.Box3().setFromObject(o,true)]);});
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster();
const floorHit=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;
 return ray.intersectObjects(native.filter(([o,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]??null;
};
const floorY=(x,z)=>floorHit(x,z)?.point.y??null;
fitCrossAndParkStonework({scene,floorY});
rebuildAlleyWorkEdges({scene,lots,floorY});
scene.updateMatrixWorld(true);
fitAlleyStreetFabric({base,scene});
const all=new Map(),seats={};
scene.traverse(o=>{if(o.isMesh)all.set(o,{g:o.geometry,m:o.material,t:o.matrixWorld.elements.slice(),v:o.visible});});
const keys=['cross-town-junction','south-blind-turn','w278-25-south-east'];
for(const key of keys){
 const p=poses[key],g=floorY(p.eye[0],p.eye[2]);assert(g!==null&&Math.abs(p.eye[1]-g-1.7)<.12,[key,g]);
 seats[key]={...p,ground:g};
}
const route=[];
for(let z=-5.1;z<=17.5;z+=.45)for(let x=-100.3;x<=-89.7;x+=.60)route.push([x,z]);
for(let x=-111.15;x<=-96.7;x+=.38)for(let z=32.26;z<=35.65;z+=.44)route.push([x,z]);
const spots=route.map(([x,z])=>floorHit(x,z));
assert(spots.every(q=>q&&q.point.y>=-.08&&q.point.y<=.22));
const proof=fitTownStreetStitches({base,scene,floorY});
assert(proof.materialOnly&&proof.routeSupportSamples===143&&proof.dressed>=1);
let paths=0,materialChanges=0,chained=0,count=0;
for(let i=0;i<route.length;i++){
 const h=floorHit(...route[i]);assert.equal(h.object,spots[i].object);assert.deepEqual(h.point,spots[i].point);paths++;
}
scene.traverse(o=>{
 if(!o.isMesh)return;count++;
 const orig=all.get(o);
 assert(o.geometry===orig.g&&o.visible===orig.v);assert.deepEqual(o.matrixWorld.elements,orig.t);
 if(o.material===orig.m)return;materialChanges++;
 const s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <alphamap_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(s,{});
 assert(s.vertexShader.includes('stitchWorld=')&&s.fragmentShader.includes('stitchWet')&&s.fragmentShader.includes('stGrad'));
 if(orig.m.customProgramCacheKey().includes('alley-work-edges')){assert(s.fragmentShader.includes('aweRelief'));chained++}
 assert(o.material.customProgramCacheKey().startsWith(orig.m.customProgramCacheKey()+'|town-street-stitches'));
});
assert.equal(count,all.size);assert.equal(materialChanges,proof.changed.length);assert(chained>=1);
console.log(JSON.stringify({paths,materialChanges,chained,seats,proof},null,2));
