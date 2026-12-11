import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rebuildSouthWard} from './rebuilt-block.mjs';
import {renovateMainStreet} from './main-street.mjs';
import {dyeNorthWestCorner} from './park-workroom-corners.mjs';
import {poses} from './poses.mjs';

const from=new T.Vector3(),v=(...a)=>new T.Vector3(...a),down=v(0,-1,0),r=new T.Raycaster();
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url)),
  lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const assets=[];base.traverse(o=>{if(o.isMesh)assets.push([o,new T.Box3().setFromObject(o,true),o.geometry]);});
const floorY=(x,z)=>{
 r.set(from.set(x,.63,z),down);r.far=1;
 const near=assets.filter(([,b])=>b.min.x<=x&&x<=b.max.x&&b.min.z<=z&&z<=b.max.z&&b.min.y<=.63);
 return r.intersectObjects(near.map(([o])=>o),false)[0]?.point.y??null;
};
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})};
const main=renovateMainStreet({scene,base,lots,floorY,leaseSides:true,joineryYard:true,workshopPockets:true,cornerCuts:true,workingCornerBays:true,streetWorkingFronts:true});
const south=rebuildSouthWard({scene,base,lots,floorY,clothCourt:true,parkNorthWorkrooms:true,parkWorkshopReturns:true,parkWorkroomCorners:true,parkWorkingCanopies:true,streetWorkingFronts:true});
scene.updateMatrixWorld(true);
const frontage=main.workingFront,joinery=main.joinerySpan[0];
assert.equal(joinery.bays,7);assert(joinery.splitFabricNormals);assert(joinery.maximumProjection<.97&&joinery.minClearance>3);
assert.equal(frontage.counters.length,2);assert.equal(frontage.eave.postsAdded,0);
assert(frontage.eave.maxProjection<.78&&frontage.counters.every(q=>q.frontMax<.17&&!q.publicDoorAdded));
const dyes=south.workshopReturns.find(x=>x.lot===28);
const corner=south.workroomCorners.find(x=>x.lot===28);
assert.equal(corner.visibleSamples,4);assert.equal(dyes.curtains.length,2);
assert(assets.every(([o,,g])=>o.geometry===g));
const seats={};
for(const key of ['west-in','lot-28-north-west','corner-lot-28-south-east']){
 const {eye,aim,f}=poses[key],ground=floorY(eye[0],eye[2]);
 assert(ground!==null&&Math.abs(eye[1]-ground-1.7)<.113,[key,eye,ground]);
 seats[key]={eye,aim,f,ground};
}
const workgroup=scene.children.find(o=>o.name.startsWith('Main Street lease lots'));
const dyegroup=scene.children.find(o=>o.name.startsWith('Four re-authored houses'));
assert(workgroup&&dyegroup,scene.children.map(o=>o.name));
const depthRay=(group,origin,dir,far)=>{
 const r=new T.Raycaster(origin,dir,0,far);
 return r.intersectObject(group,true)[0]?.distance;
};
const frontageDepth=[-116.2,-107.9].map(x=>depthRay(workgroup,v(x,2.566,5.85),v(0,0,1),2.2));
assert(frontageDepth.every(d=>d>.70&&d<2.1),frontageDepth);
const sealedDoorDepth=depthRay(workgroup,v(-112,1.053,5.85),v(0,0,1),2.2);
assert(sealedDoorDepth>.80&&sealedDoorDepth<1.30,sealedDoorDepth);
const cut=dyeNorthWestCorner(lots[27]),u=cut.point(.46,1.92,.41);
const cornerRecessDepth=depthRay(dyegroup,v(...u),v(1,0,1).normalize(),1.9);
assert(cornerRecessDepth>.64&&cornerRecessDepth<1.02,cornerRecessDepth);
console.log(JSON.stringify({frontage,joinery,dyes,corner,frontageDepth,sealedDoorDepth,cornerRecessDepth,seats,nativeMeshes:assets.length},null,2));
