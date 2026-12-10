import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {rebuildMarketHouseReturns} from './market-house-returns.mjs';
import {buildMarketWeaversCorner} from './market-weavers-corner.mjs';
import {drafter,frontWall,prism,surf} from './rebuilt-block.mjs';

const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
async function build(flag){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'stub',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 base.updateMatrixWorld(true);
 const scene=new T.Group(),ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 const meshes=[];base.traverse(o=>{if(o.isMesh)meshes.push([o,o.geometry]);});
 const floorY=(x,z)=>{ray.set(new T.Vector3(x,.63,z),down);ray.far=1;return ray.intersectObjects(meshes.map(e=>e[0]),false)[0]?.point.y??null;};
 const report=rebuildMarketHouseReturns({scene,base,lots,floorY,eastGrounding:true,eastWeaversJetty:true,northServiceGallery:true,marketWeaversCorner:flag});
 assert(meshes.every(([o,g])=>o.geometry===g));
 scene.updateMatrixWorld(true);
 return {scene,report};
}
const a=await build(false),b=await build(true);
assert.deepEqual(a.report.result[1],b.report.result[1]);
assert.deepEqual(a.report.access,b.report.access);
assert(a.report.colliderChange===false&&b.report.colliderChange===false);
const [prior,next]=[a,b].map(x=>x.report.result[0]);
const changed=next.faces.filter(f=>f.cornerBuild).map(f=>f.side);
assert.deepEqual(changed,['north','west']);
for(const f of ['east','south'])assert.deepEqual(prior.faces.find(x=>x.side===f),next.faces.find(x=>x.side===f));
const root=b.scene.children[0].children[0];
const e=new T.Box3().setFromObject(root,true);
const l=lots[22];
assert(e.min.x>=l.x0-.021&&e.max.x<=l.x1+.021&&e.min.z>=l.z0-.021&&e.max.z<=l.z1+.021);

const north=[];
frontWall(drafter(),13.12,9,new T.Matrix4(),{id:23,sets:[4.23,7.31],bay:3,wall:'#bbb',base:'#aaa',oak:'#442',trim:'#aaa',door:'#443'},
 {doors:true,back:true,workyardBase:{splitY:0,build:holes=>north.push(...holes)}});
const rect=(x,w,y,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const w=12.12,west=[rect(-w*.233,2.10,1.25,1.46),rect(w*.195,1.81,1.43,1.40),
 ...[-.285,0,.278].map((u,j)=>rect(w*u,1.43,4.23+j*.067,1.49)),
 ...[-.288,.014,.29].map((u,j)=>rect(w*u,1.26,6.98+j*.049,1.37))];
const ray=new T.Raycaster(),receipts=[];
for(const [side,w,holes] of [['north',13.12,north],['west',12.12,west]]){
 const d=drafter(),patch=new T.Group();
 const r=buildMarketWeaversCorner({d,t:new T.Matrix4(),w,side,holes,prism,surf});
 d.attach(patch);patch.updateMatrixWorld(true);
 assert(r.stones>140&&r.studs>=8&&r.slates>=45);
 let clear=0;
 for(const q of holes){
  const minX=Math.min(...q.map(([x])=>x)),maxX=Math.max(...q.map(([x])=>x));
  const minY=Math.min(...q.map(([,y])=>y)),maxY=Math.max(...q.map(([,y])=>y));
  for(const u of [.065,.21,.50,.77,.935])for(const v of [.08,.25,.46,.67,.89]){
   if(q.length>4&&v>.72&&Math.abs(u-.5)>.23)continue;
   ray.set(new T.Vector3(T.MathUtils.lerp(minX,maxX,u),T.MathUtils.lerp(minY,maxY,v),.46),new T.Vector3(0,0,-1));
   ray.far=.57;
   assert(!ray.intersectObject(patch,true).length,[side,u,v,minX,minY]);
   clear++;
  }
 }
 const localExtent=new T.Box3().setFromObject(patch,true);
 assert(localExtent.max.z<=r.maximumProjection+.001&&localExtent.min.x>=-w*.5&&localExtent.max.x<=w*.5);
 receipts.push({...r,clearApertureRays:clear});
}
console.log(JSON.stringify({retainedNativeGeometry:true,originalAccess:b.report.access,parcel:[e.min.toArray(),e.max.toArray()],faces:receipts},null,2));
