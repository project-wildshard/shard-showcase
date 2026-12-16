import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFileSync} from 'node:fs';
import {forearmTuckWeight} from './executioner-mantle-motion.mjs';
// Diagnostic only: decode geometry/animation, not the material images.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
const posePaths=process.argv.slice(2);
if(!posePaths.length)throw Error('Supply one or more generated Executioner GLBs.');
const results=[];
const right=['upperR','foreR','handR'];
const tracked=[
 'Executioner Closed Guard','Executioner Stalk','Executioner Planted Strike and Return',
 'Executioner Bellows Break','Executioner Step Turn L','Executioner Step Turn R',
];
const pt=new T.Vector3();
const seg=new T.Line3(),near=new T.Vector3();
for(const path of posePaths){
 const raw=readFileSync(path);
 const {scene,animations}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
 const skeleton=right.map(n=>scene.getObjectByName(n));
 let mantle;
 scene.traverse(o=>{
  if(o.isMesh&&/wrapped_weighted_diagonal_cape/.test(o.name)&&!mantle)mantle=o;
 });
 if(!mantle||skeleton.some(x=>!x))throw Error('Required garment and joints');
 const counts=mantle.geometry.attributes.position.count;
 const mix=new T.AnimationMixer(scene),rollup={};
 for(const name of tracked){
  const clip=animations.find(c=>c.name===name);
  const action=mix.clipAction(clip).reset().play(), samples=[];
  for(let j=0;j<18;j++){
   const sampleTime=(1/30)+(clip.duration-(1/30)-.001)*j/17;
   mix.setTime(sampleTime);
   const tuck=mantle.morphTargetDictionary?.ForearmTuck;
   if(Number.isInteger(tuck)){
    mantle.morphTargetInfluences[tuck]=name==='Executioner Planted Strike and Return'
     ?forearmTuckWeight('active',{strikeTime:sampleTime}):0;
   }
   scene.updateMatrixWorld(true);
   const ends=skeleton.map(o=>o.getWorldPosition(new T.Vector3()));
   let inside=0;
   for(let i=0;i<counts;i+=11){
    mantle.getVertexPosition(i,pt).applyMatrix4(mantle.matrixWorld);
    seg.set(ends[0],ends[1]).closestPointToPoint(pt,true,near);
    const upper=near.distanceToSquared(pt);
    seg.set(ends[1],ends[2]).closestPointToPoint(pt,true,near);
    const fore=near.distanceToSquared(pt);
    if(upper<.077**2||fore<.055**2)inside++;
   }
   samples.push(inside);
  }
  rollup[name]={n:18,max:Math.max(...samples),mean:Math.round(10*samples.reduce((a,b)=>a+b,0)/samples.length)/10};
  action.stop();
 }
 results.push({path,proxyOnly:true,vertexSampleCount:Math.ceil(counts/11),rollup});
}
console.log(JSON.stringify(results,null,2));
