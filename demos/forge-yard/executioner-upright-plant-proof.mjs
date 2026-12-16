import assert from 'node:assert/strict';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {AnimationMixer,Vector3} from 'three';
import {readFileSync} from 'node:fs';
import {STALK_STEP} from './executioner-spar.mjs';

globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
const paths=process.argv.slice(2);
if(paths.length!==2)throw Error('Provide the earlier and candidate Featured Executioner models.');
const output=[];
for(const path of paths){
 const raw=readFileSync(path);
 const {scene,animations}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
 const clip=animations.find(x=>x.name==='Executioner Stalk'),mix=new AnimationMixer(scene),action=mix.clipAction(clip).play();
 action.paused=true;
 const foot={L:scene.getObjectByName('footL'),R:scene.getObjectByName('footR')},heels={L:[],R:[]};
 scene.traverse(o=>{
  if(!o.isMesh)return;
  for(const side of ['L','R']){
   let p=o.parent;
   while(p&&p!==foot[side])p=p.parent;
   if(p)heels[side].push(o);
  }
 });
 assert(heels.L.length&&heels.R.length);
 const r={},v=new Vector3(),p=new Vector3();
 const pose=f=>{
  action.time=STALK_STEP.firstKey+STALK_STEP.seconds*f;
  mix.update(0);scene.updateMatrixWorld(true);
 };
 const hip=scene.getObjectByName('pelvis'),heights=[];
 for(let i=0;i<21;i++){pose(i/21);heights.push(hip.getWorldPosition(new Vector3()).y);}
 for(const [side,offset] of [['R',0],['L',.5]]){
  const support=[],ankle=[];
  for(let j=0;j<=36;j++){
   const q=.006+j*(.574-.006)/36,phase=(q+offset)%1;
   pose(phase);
   const mat=foot[side].getWorldQuaternion(foot[side].quaternion.clone());
   let floor=Infinity;
   for(const n of heels[side])for(let k=0;k<n.geometry.attributes.position.count;k++)
    floor=Math.min(floor,n.getVertexPosition(k,v).applyMatrix4(n.matrixWorld).y);
   support.push({q,floor,pitchRef:mat.toArray()});
  }
  for(let j=0;j<=18;j++){
   const q=.117+j*(.352-.117)/18,phase=(q+offset)%1;
   pose(phase);foot[side].getWorldPosition(p);
   ankle.push([p.x,p.z+q*STALK_STEP.stride]);
  }
  const rang=i=>Math.max(...ankle.map(x=>x[i]))-Math.min(...ankle.map(x=>x[i]));
  const supportRange=[Math.min(...support.map(x=>x.floor)),Math.max(...support.map(x=>x.floor))];
  r[side]={plantDriftMetres:+Math.hypot(rang(0),rang(1)).toFixed(6),
   soleHeightMetres:supportRange.map(x=>+x.toFixed(6)),
   landingPitchDeltaDegrees:+(2*Math.acos(Math.min(1,Math.abs(support[0].pitchRef.reduce((a,x,i)=>a+x*support[16].pitchRef[i],0))))*180/Math.PI).toFixed(2)};
 }
 output.push({path,roomStrideMetres:STALK_STEP.stride,clip:'Executioner Stalk',hipMean:heights.reduce((a,b)=>a+b,0)/heights.length,supports:r});
}
for(const side of ['L','R']){
 const early=output[0].supports[side],late=output[1].supports[side];
 assert(late.plantDriftMetres<.002&&Math.abs(late.plantDriftMetres-early.plantDriftMetres)<.0008,'The flat sole should anchor to the floor');
 assert(Math.abs(late.soleHeightMetres[0]-early.soleHeightMetres[0])<.004&&Math.abs(late.soleHeightMetres[1]-early.soleHeightMetres[1])<.011,'The roll must keep a sensible support height');
 assert(late.landingPitchDeltaDegrees>=5,'The boot should visibly roll out of heel strike');
}
assert(output[1].hipMean-output[0].hipMean>.039,'a visibly taller approach without lifting either planted sole');
console.log(JSON.stringify(output,null,2));
