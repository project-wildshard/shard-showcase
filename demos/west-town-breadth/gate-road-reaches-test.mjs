import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildGateRoadReaches} from './gate-road-reaches.mjs';
import {poses} from './poses.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
import {giveWestOutworksSurface} from './west-outworks-surface.mjs';
const base=original,scene=new T.Group(),native=[],seats={};
scene.add(base);scene.updateMatrixWorld(true);
giveWestOutworksSurface({base});
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true),o.material,o.visible]);});
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster(),down=V(0,-1,0);
const floor=(x,z)=>{
 ray.set(V(x,.63,z),down);ray.far=1;
 return ray.intersectObjects(native.filter(([, , , b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0]??null;
};
const floorY=(x,z)=>floor(x,z)?.point.y??null;
for(const key of ['west-exterior-onward','park-exterior-onward','w278-25-south-east']){
 const p=poses[key],h=floor(p.eye[0],p.eye[2]);assert(h&&Math.abs(p.eye[1]-h.point.y-1.7)<.025,[key,h?.point.y]);
 if(key==='west-exterior-onward')assert(p.eye[0]<-130&&p.aim[0]<p.eye[0]&&/West_Gate_exterior_approach/.test(h.object.name));
 if(key==='park-exterior-onward')assert(p.eye[2]>62&&p.aim[2]>p.eye[2]&&/Park_Gate_route/.test(h.object.name));
 seats[key]={...p,ground:h.point.y,groundName:h.object.name};
}
const proof=buildGateRoadReaches({scene,base,floorY});scene.updateMatrixWorld(true);
const root=scene.children.at(-1);
let materialSwaps=0,chained=0;
for(const [o,g,m,box,mat,vis] of native){
 assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);assert.equal(o.visible,vis);
 if(mat===o.material)continue;
 materialSwaps++;
 const s={vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <color_fragment>\n#include <alphamap_fragment>'};
 o.material.onBeforeCompile(s,{});
 assert(s.vertexShader.includes('grWorld=')&&s.fragmentShader.includes('GR_TRACK'));
 if(mat.customProgramCacheKey().includes('wild-west-outworks')){assert(s.fragmentShader.includes('wildWestPoint'));chained++;}
}
assert(materialSwaps===proof.painted.length&&chained>=3);
const route=/West_Gate_exterior_approach|two_West_Gate_branches|precise_footprint_and_Park_Gate_route/;
let clearRoute=0,meshChecks=0;
for(const [west,min,max,offset] of [[true,153,209,27],[false,99,150,28]]){
 for(let a=min;a<max;a+=.34)for(let b=-offset;b<=offset;b+=.43){
  const [x,z]=west?[-a,b]:[-95+b,a];
  const h=floor(x,z);
  const exactRoute=h&&route.test(h.object.name);
  if(!exactRoute&&Math.abs(b)>6.62)continue;
  ray.set(V(x,7,z),down);ray.far=7.4;
  assert.equal(ray.intersectObject(root,true).length,0,[west,x,z]);clearRoute++;
 }
}
for(const [i,part] of proof.sections.entries()){
 const o=root.children[i];
 for(const [x,y,z] of part.support){
  assert(Math.abs(floorY(x,z)-y)<.000005);
  ray.set(V(x,7,z),down);ray.far=7.4;
  const h=ray.intersectObject(o,false)[0];
  assert(h&&h.point.y>=y-.004,[part.id,x,y,z,h?.point.y]);meshChecks++;
 }
}
assert(proof.sections.length===2&&clearRoute>7600&&meshChecks>=35);
console.log(JSON.stringify({seats,proof,materialSwaps,chained,clearRoute,meshChecks,nativeMeshes:native.length},null,2));
