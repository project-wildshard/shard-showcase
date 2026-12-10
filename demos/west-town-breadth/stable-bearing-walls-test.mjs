import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {bearingPlans,buildStableBearings} from './stable-bearing-walls.mjs';

const model=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const glb=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(model.buffer.slice(model.byteOffset,model.byteOffset+model.byteLength),'');
glb.scene.updateMatrixWorld(true);
const stable=glb.scene.getObjectByName('Stable_rear_plaster');
assert(stable.isMesh&&stable.visible);
const box=new T.Box3().setFromObject(stable);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const lot=(Array.isArray(lots)?lots:lots.lots)[25];
const w={rear:box.max.x-box.min.x,weigh:lot.x1-lot.x0-.8};
const make=(side,width)=>{
 const d=drafter(),g=new T.Group();
 const result=buildStableBearings({d,t:new T.Matrix4(),w:width,side,prism,surf});
 const triangles=d.attach(g);
 g.updateMatrixWorld(true);
 return {g,result,triangles};
};
const open={
 rear:[[-5.37,2.48,1.20,2.69],[.18,4.92,1.14,3.95],[5.58,2.17,1.24,2.65]],
 weigh:[[-5.62,2.44,1.20,2.27],[0,3.55,.19,2.90],[5.83,2.63,1.26,2.27],
  [-5.34,1.92,4.19,5.22],[0,2.46,3.96,5.26],[5.34,1.92,4.19,5.22]],
};
const out=[];
for(const side of ['rear','weigh']){
 const p=bearingPlans[side],{g,result,triangles}=make(side,w[side]);
 const bounds=new T.Box3().setFromObject(g);
 assert(bounds.min.x>=-w[side]/2-.01&&bounds.max.x<=w[side]/2+.01);
 assert(bounds.max.z<=.50&&bounds.min.z>=-.125, [side,bounds.min.toArray(),bounds.max.toArray()]);
 assert(bounds.min.y>=p.base-.03&&bounds.max.y< (side==='rear'?4.095:4.005));
 assert(result.blocks>=70&&result.returns>=52);
 const ray=(x,y)=>new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1),0,2).intersectObject(g,true)[0]?.point.z;
 let bearingRays=0,apertureRays=0;
 for(const [x,aw,lo,hi] of open[side]){
  for(const f of [-.47,-.26,0,.26,.47])for(const t of [.11,.42,.68,.89]){
   assert.equal(ray(x+f*aw,lo+(hi-lo)*t),undefined,'original opening overlapped: '+[side,x,f,t]);apertureRays++;
  }
 }
 for(const [x,span] of p.bearings){
  const height=p.cap-p.base;
  for(const f of [.19,.46,.74])for(const q of [-.30,0,.3]){
   const z=ray(x+span*q,p.base+height*f);
   assert(z>.13&&z<.435,[side,x,q,f,z]);bearingRays++;
  }
 }
 out.push({side,width:w[side],bounds:[bounds.min.toArray(),bounds.max.toArray()],bearingRays,apertureRays,result,triangles});
}
assert(stable.visible&&box.equals(new T.Box3().setFromObject(stable)));
assert.throws(()=>make('weigh',19.7),/donor width changed/);
console.log(JSON.stringify(out,null,2));
