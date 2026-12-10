import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {civicArrisGeometry} from './civic-arris.mjs';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
async function build(arrisEnabled){
 const {scene:base}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 base.updateMatrixWorld(true);
 const scene=new T.Group(),native=[];
 base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.geometry.index]);});
 const proof=renovateCivicGatehouses({scene,base,lots,floorY:()=>.07,crownFinish:true,outerWorkBays:true,rebuildLaneBases:true,watchChambers:true,laneLoggiasEnabled:true,arrisEnabled});
 assert(native.every(([o,g,i])=>o.geometry===g&&g.index===i));
 scene.updateMatrixWorld(true);
 return {scene,proof};
}
const before=await build(false),after=await build(true);
for(const k of Object.keys(before.proof))if(k!=='triangles')assert.deepEqual(after.proof[k],before.proof[k],k);
assert.deepEqual(after.proof.arris.map(x=>[x.id,x.supports,x.returns.length]),[[8,50,2],[9,50,2]]);
const delta=Object.values(after.proof.triangles).reduce((a,b)=>a+b,0)-Object.values(before.proof.triangles).reduce((a,b)=>a+b,0);
assert(delta>0&&delta<2800,delta);
const ray=new T.Raycaster(),probes=[];
for(const id of [8,9]){
 const l=lots[id-1],s=id===8?1:-1,z=(id===8?l.z1:l.z0)-s*.375,x=(l.x0+l.x1)/2;
 const shoot=(scene,v,y)=>{ray.set(new T.Vector3(v,y,z+s*2),new T.Vector3(0,0,-s));ray.far=4;return ray.intersectObject(scene,true)[0]?.distance??null;};
 for(const b of civicArrisGeometry(l,id)){
  for(const g of [b.shell,...b.stones]){
   g.computeBoundingBox();
   assert(g.boundingBox.min.x>l.x0&&g.boundingBox.max.x<l.x1&&g.boundingBox.min.z>l.z0&&g.boundingBox.max.z<l.z1);
   assert(g.boundingBox.min.y>=0&&g.boundingBox.max.y<6);
   assert(Array.from(g.attributes.normal.array).every(Number.isFinite));
  }
  const v=b.corner[0]+(b.side==='west'?.27:-.27);
  const a=shoot(before.scene,v,2.48),c=shoot(after.scene,v,2.48);
  assert(a!==null&&c!==null&&a-c>.10,[id,v,a,c]);probes.push({id,side:b.side,advance:a-c});
 }
 for(const u of [-1.3,-.7,0,.36,1.22,1.44])for(const y of [.83,1.42,2.82,4.45,5.22,6.47,8.71]){
  const a=shoot(before.scene,x+u,y),c=shoot(after.scene,x+u,y);
  assert.equal(c,a,[id,u,y]);
 }
}
console.log(JSON.stringify({receipts:after.proof.arris,primaryOpeningsUnchanged:84,probes,triangleDelta:delta},null,2));
