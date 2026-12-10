import assert from 'node:assert/strict';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {rebuildSailmakerFront} from './sailmaker-working-front.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
async function build(flag){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 base.updateMatrixWorld(true);
 const scene=new T.Group(),native=[];
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry]);});
 const report=rebuildMoversYard({scene,base,lots,floorY:()=>.07,workyard:true,supplyReturns:true,fittedSupplyRoofs:true,
  frontagePlinths:true,tradeLofts:true,sailWing:true,sealTrade:true,deliveryAlleyWalls:true,ropeLoftSouthWorks:true,loadingSaddles:true,
  workshopJambs:true,ropeWheelwrightBeds:true,joinedExteriors:true,reservoirAndSailworks:true,sailmakerFront:flag});
 assert(native.every(([o,g])=>o.geometry===g));
 return report;
}
const a=await build(false),b=await build(true);
assert.deepEqual(Object.keys(b).filter(k=>!(k in a)),['sailWorking']);
for(const k of Object.keys(a))if(k!=='triangles')assert.deepEqual(a[k],b[k],k);
const w=8.7,bays=[{u:-1.34,span:2.46,y0:.22,y1:3,load:true},{u:1.76,span:2.3,y0:.37,y1:2.61,load:false}];
const d=drafter(),group=new T.Group(),r=rebuildSailmakerFront({d,t:new T.Matrix4(),w,bays,prism,surf});
d.attach(group);group.updateMatrixWorld(true);
const extent=new T.Box3().setFromObject(group,true);
assert(extent.max.z<=r.maximumRelief+.001&&extent.min.x>=-w*.5&&extent.max.x<=w*.5);
assert(r.clothStrips===5&&r.boltCount===6&&r.courses>=36&&r.pierStones>=16);
const ray=new T.Raycaster();
let clear=0,returnHit=0;
for(const q of r.clearance)for(const fx of [.07,.25,.5,.75,.93])for(const fy of [.08,.22,.37,.53,.71,.88]){
 ray.set(new T.Vector3(T.MathUtils.lerp(q.left,q.right,fx),T.MathUtils.lerp(q.bottom,q.top,fy),.45),new T.Vector3(0,0,-1));
 ray.far=.50;
 assert(!ray.intersectObject(group,true).length);
 clear++;
 ray.far=1.33;
 if(ray.intersectObject(group,true).length)returnHit++;
}
assert(returnHit>=12,'The recessed display should be visible behind its opening');
console.log(JSON.stringify({sailmaker:r,extent:[extent.min.toArray(),extent.max.toArray()],clearMouthRays:clear,recessedDisplayHits:returnHit,unchangedRouteAndOpenings:true},null,2));
