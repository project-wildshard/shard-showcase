import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFileSync} from 'node:fs';
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
const point=new T.Vector3(),near=new T.Vector3();
const rollup=[];
for(const path of process.argv.slice(2)){
 const b=readFileSync(path);
 const {scene,animations}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const cloth=[];
 scene.traverse(o=>{if(o.isMesh&&/^Weighted_split-front_cloth/.test(o.name))cloth.push(o);});
 if(!cloth.length)throw Error('Expected both apron drapes');
 const m=new T.AnimationMixer(scene),info={};
 for(const c of animations.filter(a=>!a.name.endsWith('Defeat'))){
  const h=m.clipAction(c).reset().play(),samples=[];
  for(let i=0;i<24;i++){
   m.setTime(.03333+(c.duration-.03344)*i/23);
   scene.updateMatrixWorld(true);
   const segments=[];
   for(const side of ['L','R']){
    const xyz=['thigh','shin','foot'].map(n=>scene.getObjectByName(n+side).getWorldPosition(new T.Vector3()));
    segments.push([new T.Line3(xyz[0],xyz[1]),.079**2],[new T.Line3(xyz[1],xyz[2]),.054**2]);
   }
   let n=0;
   for(const o of cloth)for(let j=0;j<o.geometry.attributes.position.count;j+=9){
    o.getVertexPosition(j,point).applyMatrix4(o.matrixWorld);
    if(segments.some(([line,r])=>{line.closestPointToPoint(point,true,near);return point.distanceToSquared(near)<r}))n++;
   }
   samples.push(n);
  }
  info[c.name]={max:Math.max(...samples),mean:Math.round(samples.reduce((a,b)=>a+b,0)*10/samples.length)/10};
  h.stop();
 }
 rollup.push({path,proxyOnly:true,info});
}
console.log(JSON.stringify(rollup,null,2));
