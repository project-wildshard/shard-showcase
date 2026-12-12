import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {buildSailLoft} from './sail-loft-projections.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';
import {poses} from './poses.mjs';
const b=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
base.updateMatrixWorld(true);
const native=[];base.traverse(o=>{if(o.isMesh)native.push({o,g:o.geometry});});
const mesh=native.map(q=>q.o),V=(...a)=>new T.Vector3(...a),ray=new T.Raycaster(),down=V(0,-1,0),back=V(0,0,-1);
function hit(objs,p,d,far,recurse=false){ray.set(p,d);ray.far=far;return ray.intersectObjects(objs,recurse)[0];}
const floorY=(x,z)=>hit(mesh,V(x,.63,z),down,1)?.point.y??null;
const check={};
for(const [face,w,cap] of [['west',8.7,.74],['north',10.2,.28]]){
 const d=drafter(),g=new T.Group(),receipt=buildSailLoft({d,t:new T.Matrix4(),w,h:7.5,face,prism,surf});
 const tris=d.attach(g);g.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(g,true);
 assert(box.min.y>=3.573&&box.max.y<7.51&&box.max.z<cap&&box.min.x>=-w/2-.001&&box.max.x<=w/2+.001,JSON.stringify({face,box}));
 let backing=0;
 for(const y of [4.53,4.85,5.23,5.53])for(let x=-w/2+.19;x<=w/2-.19;x+=.18){
  assert(hit([g],V(x,y,.95),back,2,true),JSON.stringify({face,x,y}));backing++;
 }
 check[face]={receipt,backing,projection:box.max.z,lowest:box.min.y,tris};
}
function yard(on){
 const scene=new T.Group(),s=rebuildMoversYard({scene,base,lots,floorY,deliveryAlleyWalls:true,supplyReturns:true,fittedSupplyRoofs:true,frontagePlinths:true,tradeLofts:true,sailWing:true,sealTrade:true,ropeLoftSouthWorks:true,loadingSaddles:true,workshopJambs:true,ropeWheelwrightBeds:true,reservoirAndSailworks:true,joinedExteriors:true,workyard:true,sailmakerFront:true,merchantWorkrooms:true,sailLoftProjection:on});
 scene.updateMatrixWorld(true);return {scene,s};
}
const old=yard(false),updated=yard(true);
const z0=-45.10,x0=-90.6;
let lower=0;
for(const face of ['west','north'])for(const y of [.26,.67,1.11,1.52,1.96,2.19,2.63])for(let i=1;i<=25;i++){
 const x=face==='west'?x0-1.3:-90.50+i*.39,z=face==='west'?z0+i*.328:z0-1.3,dir=face==='west'?V(1,0,0):V(0,0,1);
 const a=hit([old.scene],V(x,y,z),dir,4,true)?.distance,b=hit([updated.scene],V(x,y,z),dir,4,true)?.distance;
 assert(a===b||Math.abs(a-b)<1e-5,JSON.stringify({face,x,y,z,a,b}));lower++;
}
assert.deepEqual(old.s.lots,updated.s.lots);
assert.deepEqual(old.s.protectedGround,updated.s.protectedGround);
assert(native.every(({o,g})=>o.geometry===g));
const keys=['lot-19-north-west','street-lot-19-west','yard-workshop-19','w276-sailmaker-north','w317-park-garden-edge'];
const seats=Object.fromEntries(keys.map(k=>{
 const p=poses[k],y=floorY(p.eye[0],p.eye[2]);
 assert(y!==null&&Math.abs(p.eye[1]-y-1.7)<.066,JSON.stringify({k,y,p}));
 return [k,{eye:p.eye,ground:y}];
}));
console.log(JSON.stringify({check,lower,seats,protectedGround:updated.s.protectedGround.length,unchangedLotReceipts:true},null,2));
