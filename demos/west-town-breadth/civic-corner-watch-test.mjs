import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {civicCornerWatchPlan,buildCivicCornerWatch} from './civic-corner-watch.mjs';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const bytes=data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const original=async()=>{
 const {scene}=await new GLTFLoader().register(()=>({name:'testTex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes,'');
 scene.updateMatrixWorld(true);return scene;
};
const native=await original(),ray=new T.Raycaster();
function hit(scene,start,direction,dist=24){
 ray.set(new T.Vector3(...start),new T.Vector3(...direction));ray.far=dist;
 return ray.intersectObject(scene,true)[0]?.distance??null;
}
async function build(cornerWatches){
 const base=await original(),scene=new T.Group(),saved=[];
 base.traverse(o=>{if(o.isMesh) saved.push([o,o.geometry,o.geometry.index]);});
 const proof=renovateCivicGatehouses({scene,base,lots,floorY:()=>.07,crownFinish:true,outerWorkBays:true,rebuildLaneBases:true,
  watchChambers:true,laneLoggiasEnabled:true,projectedGalleries:true,arrisEnabled:true,cornerWatches});
 assert(saved.every(([o,g,i])=>o.geometry===g&&g.index===i));
 scene.updateMatrixWorld(true);return {scene,proof,sourceMeshes:saved.length};
}
const [a,b]=await Promise.all([build(false),build(true)]);
for(const k of Object.keys(a.proof))if(k!=='triangles')assert.deepEqual(a.proof[k],b.proof[k],k);
const triangles=s=>Object.values(s.proof.triangles).reduce((a,b)=>a+b,0);
const delta=triangles(b)-triangles(a);
assert(delta>300&&delta<2200,delta);
let clearance=0,roofSamples=0,retainedOpenings=0;const watches=[];
for(const id of [8,9]){
 const l=lots[id-1],p=civicCornerWatchPlan(l,id),vertices=[];
 assert(p.x>l.x0&&p.x<l.x1&&p.z>l.z0&&p.z<l.z1,"Each watch must seat inside its own lot");
 const take=(m,g)=>{const pos=g.attributes.position,normal=g.attributes.normal;
  for(let i=0;i<pos.count;i++){assert(Number.isFinite(normal.getX(i)+normal.getY(i)+normal.getZ(i)));vertices.push([pos.getX(i),pos.getY(i),pos.getZ(i)]);}
  g.dispose();
 };
 const proof=buildCivicCornerWatch({add:take,bar:()=>{}},l,id);
 assert(proof.apertures===3&&proof.topY<l.h-.25);
 assert(vertices.every(([x,y,z])=>y>4.3&&y<l.h-.25&&Math.hypot(x-p.x,z-p.z)<proof.maxRadius+.01));
 for(let x=-17.5;x<=-10.5;x+=.25)for(const y of [.5,1,1.7,2.2,2.7,3.2,3.65,4]){
  const origin=[x,y,p.side*2],dir=[0,0,-p.side];
  assert.equal(hit(a.scene,origin,dir),hit(b.scene,origin,dir),[id,x,y].join('/'));
  clearance++;
 }
 for(const x of [-13.35,-12.95,-12.55,-12.15,-11.75,-11.35])for(let y=.3;y<9.78;y+=.28){
  const origin=[x,y,p.side*2],dir=[0,0,-p.side];
  assert.equal(hit(a.scene,origin,dir),hit(b.scene,origin,dir));retainedOpenings++;
 }
 for(let x=-14.2;x<=-10.8;x+=.35)for(let z=l.z0+1.5;z<=l.z1-1.5;z+=.45){
  assert.notEqual(hit(native,[x,24,z],[0,-1,0]),null);
  assert.equal(hit(a.scene,[x,24,z],[0,-1,0]),hit(b.scene,[x,24,z],[0,-1,0]));roofSamples++;
 }
 const readings=[-.11,-.07,.07,.11].map(off=>{
  const d=[Math.cos(p.theta+off),0,Math.sin(p.theta+off)],at=(y,r)=>[p.x+d[0]*r,y,p.z+d[2]*r],f=d.map(v=>-v);
  const hood=hit(b.scene,at(p.body+.27,3),f),glass=hit(b.scene,at(p.body+.97,3),f),front=hit(a.scene,at(p.body+.97,3),f);
  return {hood,glass,front};
 });
 assert(readings.every(v=>v.hood!==null&&v.glass!==null&&v.front!==null&&v.glass-v.hood>.21&&v.front-v.glass>.30),JSON.stringify({id,readings}));
 watches.push({id,visibleRecess:Math.min(...readings.map(v=>v.glass-v.hood)),projectionIntoView:Math.min(...readings.map(v=>v.front-v.glass)),vertices:vertices.length,...proof});
}
const seats=Object.fromEntries([
 ['street-lot-08-south',[-12.5,1.7820000022649765,6]],
 ['lot-08-south-west',[-22.717514421272202,1.7900000035762784,-.28248557872779845]],
 ['lot-09-north-west',[-22.717514421272202,1.7900000035762784,.28248557872779845]],
 ['w278-25-south-east',[-36.8786752167168,1.7900000035762784,-18.135990218875104]],
].map(([key,eye])=>{
 const distance=hit(native,[eye[0],1.26,eye[2]],[0,-1,0],1.6),ground=1.26-distance;
 assert(distance!==null&&Math.abs(eye[1]-ground-1.7)<.003,{key,ground,eye});
 return [key,{eye,ground}];
}));
console.log(JSON.stringify({sourceMeshes:b.sourceMeshes,addedTriangles:delta,clearance,roofSamples,retainedOpenings,watches,seats},null,2));
