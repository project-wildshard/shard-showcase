import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
base.updateMatrixWorld(true);
const original=[];base.traverse(o=>{if(o.isMesh)original.push([o,o.geometry,o.material,o.visible]);});
const native=original.map(q=>q[0]),v=new T.Vector3(),down=new T.Vector3(0,-1,0),ray=new T.Raycaster();
const floorY=(x,z)=>{ray.set(v.set(x,.63,z),down);ray.far=1;return ray.intersectObjects(native,false)[0]?.point.y??null;};
import {buildTwoOpenWorkwalls} from './two-open-workwalls.mjs';
import {drafter,frontWall,prism} from './rebuilt-block.mjs';
import {tradeWall} from './ward-trade-walls.mjs';
import {poses} from './poses.mjs';
const plans=[
 [23,'north',13.12,{wall:'#b4a489',base:'#807966',oak:'#4a4836',trim:'#a3987e',door:'#655b43',sets:[4.23,7.31],bay:3},[[-.87,5.27],[1.65,5.73],[3.82,5.27]]],
 [34,'south',13.20,{wall:'#ada998',base:'#888473',oak:'#655743',trim:'#a6ab96',door:'#6a6550',sets:[4.34,6.94],bay:3},[[-3.15,5.02],[2.66,5.02],[-3.15,6.12]]],
];
const front=new T.Vector3(0,0,-1),t=new T.Matrix4();
const cast=(mesh,x,y)=>{
 ray.set(v.set(x,y,1),front);ray.far=3;
 return ray.intersectObject(mesh,true)[0]?.distance??null;
};
const result=[];
for(const [id,face,w,data,cavity] of plans){
 const h=lots[id-1].h,s={...data,id};
 const db=drafter(),da=drafter(),before=new T.Group(),after=new T.Group();
 let proof;
 if(id===23){
  frontWall(db,w,h,t,s,{doors:true,back:true});
  proof=buildTwoOpenWorkwalls({d:da,t,w,h,s,face,frontWall,prism});
 }else{
  tradeWall(db,w,h,t,s,face,prism);
  const low=tradeWall(da,w,h,t,s,face,prism,p=>buildTwoOpenWorkwalls({...p,s,frontWall,splitAt:p.split}));
  assert(low.lowerOpenings===3&&low.centerDoor);
  proof=low.gallery;
 }
 db.attach(before);da.attach(after);before.updateMatrixWorld(true);after.updateMatrixWorld(true);
 const mouth=[];for(const [x,y] of cavity){const p=cast(after,x,y);assert(p>=1.24&&p<1.75,[id,x,y,p]); mouth.push(p-1);}
 let doorRays=0;
 for(const x of [-.77,-.44,0,.44,.77])for(const y of [.39,1.38,1.79,2.19]){
  const a=cast(before,x,y),b=cast(after,x,y);assert(a!=null&&b!=null&&Math.abs(a-b)<.00001,[id,x,y,a,b]);doorRays++;
 }
 const b=new T.Box3().setFromObject(after,true);
 assert(b.max.z<.42&&b.max.y<=h+.04&&b.min.x>=-w/2-.04&&b.max.x<=w/2+.04);
 result.push({proof,mouth,doorRays,maxFacadeProjection:b.max.z});
}
const cameraSeats=Object.fromEntries(Object.entries(poses).filter(([k])=>k.startsWith('w275-')).map(([k,p])=>{
 const y=floorY(p.eye[0],p.eye[2]);assert(y!=null&&Math.abs(p.eye[1]-y-1.7)<.003,[k,y]);return [k,{...p,support:y}];
}));
assert(original.every(([o,g,m,v])=>o.geometry===g&&o.material===m&&o.visible===v));
console.log(JSON.stringify({result,cameraSeats,nativeMeshIdentities:original.length}));
