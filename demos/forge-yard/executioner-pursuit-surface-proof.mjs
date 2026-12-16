import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {AnimationMixer,Vector3} from 'three';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {STALK_STEP} from './executioner-spar.mjs';
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
if(process.argv.length!==6)throw Error('Usage: executioner-pursuit-surface-proof.mjs earlier.glb earlier-body.mjs candidate.glb candidate-body.mjs');
const point=new Vector3(),std=[['L',.5],['R',0]];
const reports=[];
for(const [asset,bodyModule] of [
 [process.argv[2],process.argv[3]],[process.argv[4],process.argv[5]],
]){
 const bytes=readFileSync(asset);
 const {scene,animations}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const {buildFurnaceExecutioner}=await import(pathToFileURL(resolve(bodyModule)));
 const shape=buildFurnaceExecutioner(scene);
 const mix=new AnimationMixer(scene);
 const action=mix.clipAction(animations.find(x=>x.name==='Executioner Stalk')).play();
 action.paused=true;
 const measure={};
 for(const [side,offset] of std){
  const supports=[],foot=scene.getObjectByName('foot'+side),pieces=[];
  foot.traverse(o=>{if(o.isMesh&&o.visible)pieces.push(o);});
  for(let i=0;i<21;i++){
   const plant=(.58*i/20+offset)%1;
   action.time=STALK_STEP.firstKey+STALK_STEP.seconds*plant;
   mix.update(0);shape.update(0,0,false,.8);scene.updateMatrixWorld(true);
   let ground=Infinity;
   for(const o of pieces){
    const attr=o.geometry.attributes.position;
    for(let j=0;j<attr.count;j++)ground=Math.min(ground,point.fromBufferAttribute(attr,j).applyMatrix4(o.matrixWorld).y);
   }
   supports.push(ground);
  }
  measure[side]={soleY:[Math.min(...supports),Math.max(...supports)],visiblePieces:pieces.length};
 }
 reports.push(measure);
}
console.log(JSON.stringify(reports,null,2));
for(const [side] of std)if(reports[1][side].soleY[0]<-.014||reports[1][side].soleY[1]>.029)process.exitCode=1;
