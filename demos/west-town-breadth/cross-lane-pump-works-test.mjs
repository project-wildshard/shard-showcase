import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {drafter,prism} from './rebuilt-block.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {buildPumpWestWorks,fitCrossLanePumpWorks} from './cross-lane-pump-works.mjs';
import {poses} from './poses.mjs';

const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
scene.updateMatrixWorld(true);
const native=[];
scene.traverse(o=>{if(o.isMesh)native.push(o);});
const V=(...a)=>new T.Vector3(...a),ray=new T.Raycaster(),down=V(0,-1,0);
const hit=(objects,p,d,far,recursive=false)=>{
 ray.set(p,d);ray.far=far;return ray.intersectObjects(objects,recursive)[0]??null;
};
const floor=(x,z)=>hit(native,V(x,.63,z),down,1)?.point.y??null;
const groups=new T.Group(),proof=fitCrossLanePumpWorks({scene:groups,floorY:floor});
groups.updateMatrixWorld(true);
let support=0;
for(const o of groups.children[0].children) {
 const p=o.geometry.attributes.position;
 for(let i=0;i<p.count;i+=7){
  const y=floor(p.getX(i),p.getZ(i)),z=p.getY(i);
  assert(y!==null&&z-y<.053&&z-y>-.015,JSON.stringify({y,z}));
  support++;
 }
}
const shape={id:34,wall:'#9ba18d',oak:'#4c4b3a',trim:'#a09f88',sets:[4.88,7.38]};
function make(upper){
 const d=drafter(),g=new T.Group();
 const info=tradeWall(d,11.2,9,new T.Matrix4(),shape,'west',prism,upper);
 const tris=d.attach(g);g.updateMatrixWorld(true);return {g,info,tris};
}
const prior=make(),rebuilt=make(buildPumpWestWorks);
const at=(g,x,y)=>hit([g],V(x,y,.65),V(0,0,-1),3,true)?.point.z;
let lower=0;
for(let x=-5.44;x<=5.45;x+=.31)for(const y of [.21,.52,1.06,1.81,2.27,2.61,2.87]){
 const a=at(prior.g,x,y),b=at(rebuilt.g,x,y); assert(a===b||Math.abs(a-b)<1e-6,JSON.stringify({x,y,a,b}));
 lower++;
}
let recess=0;
for(const x of [-2.71,2.46])for(let u=-.8;u<=.81;u+=.13)for(const y of [4.64,4.92,5.16,5.4]){
 const z=at(rebuilt.g,x+u,y);assert(z<-.38&&z>-.80,JSON.stringify({x,u,y,z}));
 recess++;
}
const keys=['cross-south-footway','cross-town-junction','south-pump-lane-crossing','pump34-east-court','w314-northwest-curtain-end'];
const seats=Object.fromEntries(keys.map(k=>{
 const p=poses[k],y=floor(p.eye[0],p.eye[2]);
 assert(y!==null&&Math.abs(p.eye[1]-y-1.7)<.1,JSON.stringify({k,y,p}));
 return [k,{eye:p.eye,ground:y}];
}));
console.log(JSON.stringify({proof,support,lower,recess,seats,wall:rebuilt.info,triangles:rebuilt.tris},null,2));
