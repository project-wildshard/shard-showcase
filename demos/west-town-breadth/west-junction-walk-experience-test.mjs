import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {resolveWestJunctionPreset} from './west-junction-environment-preset.mjs';
import {junctionPosition,planWestJunctionWalk} from './west-junction-approach-walk.mjs';
import {buildWestJunctionApproachFabric} from './west-junction-approach-fabric.mjs';
import {buildWestJunctionShelterbelt} from './west-junction-shelterbelt.mjs';
import {buildWestJunctionPressureYards} from './west-junction-pressure-yards.mjs';
import {buildJunctionLiftHeadhouse} from './junction-lift-headhouse.mjs';
import {buildJunctionDeckBearings} from './junction-deck-bearings.mjs';
import {buildJunctionBridgeTrusses} from './junction-bridge-trusses.mjs';
import {buildWestJunctionSedges} from './west-junction-sedges.mjs';
globalThis.self=globalThis;
const p=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loader=new GLTFLoader().register(()=>({name:'native geometry',loadTexture:()=>Promise.resolve(new T.Texture())}));
const base=(await loader.parseAsync(p.buffer.slice(p.byteOffset,p.byteOffset+p.byteLength),'')).scene;
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),donors=[];
base.traverse(o=>{if(o.isMesh)donors.push([o,new T.Box3().setFromObject(o)]);});
function floor(x,z){
 ray.set(new T.Vector3(x,.63,z),down);ray.far=1;
 const pick=donors.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63&&b.max.y>=-.37).map(([o])=>o);
 return ray.intersectObjects(pick,false)[0]?.point.y??null;
}
import {buildWestJunctionCollectorSwales,buildWestJunctionCleanSedges} from './west-junction-collector-swales.mjs';
import {buildWestJunctionLiftWorks} from './west-junction-lift-works.mjs';
import {westJunctionExperience} from './west-junction-walk-experience.mjs';
import {stepNativeWalk} from './watercourt-walk.mjs';
const defaults=resolveWestJunctionPreset('?preset=west-junction&stable-play&animate-ward');
assert.equal(defaults.get('block-study'),'town-walk');
assert(!defaults.has('stable-play')&&!defaults.has('animate-ward'));
assert.throws(()=>resolveWestJunctionPreset('?preset=west-junction&block-study=stable-yard'),/original joined town/);
assert(!resolveWestJunctionPreset('?preset=park-grounds').has('west-junction-review-walk'));
const view=planWestJunctionWalk(floor),ground=base.getObjectByName('WIP_precinct_ground'),old=ground.material;
const materialLook=buildWestJunctionApproachFabric(base);
assert.equal(materialLook.receipt.roadWidth,4);assert.notEqual(ground.material,old);materialLook.toggle(false);assert.equal(ground.material,old);
materialLook.toggle(true);
for(const prepare of [buildJunctionLiftHeadhouse,buildJunctionDeckBearings,buildJunctionBridgeTrusses,buildWestJunctionSedges])prepare(scene,base,floor);
const yards=buildWestJunctionPressureYards(scene,base,floor);
const plants=buildWestJunctionShelterbelt(scene,base,floor);
assert.equal(plants.receipt.treeSeats,32);assert.equal(plants.receipt.collidersAdded,0);assert.equal(plants.receipt.subareas.length,4);
buildWestJunctionCollectorSwales(scene,base,floor);
buildWestJunctionCleanSedges(scene,yards.receipt.serviceYards);
buildWestJunctionLiftWorks(scene,base,floor);
scene.updateMatrixWorld(true);
const blockers=[];
scene.traverseVisible(o=>{
 if(!o.isMesh||!o.geometry)return;
 const b=new T.Box3().setFromObject(o);
 if(b.max.x< -196||b.min.x> -146||b.max.z< -99||b.min.z> -84||b.max.y<.27||b.min.y>2.61)return;
 blockers.push([o,b]);
});
const heights=[.37,1.10,1.60];
let segments=0,floors=0,leafContacts=0,solid=0;
for(const offset of [-1.57,-1.21,-.77,-.39,0,.54,1.04]){
 let previous=null;
 for(let i=0;i<=151;i++){
  const [x,z]=junctionPosition(i/151,offset),f=floor(x,z);
  assert(Number.isFinite(f),'Original floor is missing under the approach');floors++;
  if(previous)for(const h of heights){
   const to=new T.Vector3(x,f+h,z),from=previous.clone().addScaledVector(down,-h);
   const lo=from.clone().min(to),hi=from.clone().max(to);
   const opts=blockers.filter(([,b])=>b.min.x<=hi.x&&b.max.x>=lo.x&&b.min.y<=hi.y&&b.max.y>=lo.y&&b.min.z<=hi.z&&b.max.z>=lo.z).map(([o])=>o);
   ray.far=from.distanceTo(to);segments++;
   const hits=[];
   for(const [a,b] of [[from,to],[to,from]]){ray.set(a,b.clone().sub(a).normalize());hits.push(...ray.intersectObjects(opts,false));}
   for(const hit of new Set(hits.map(hit=>hit.object))){
    if(/^Native-ground rooted Junction sedges /.test(hit.name)&&h===.37){leafContacts++;continue;}
    solid++;console.error('Crossing obstruction',hit.name,hit.parent?.name,[x,f,z],offset,h);
   }
  }
  previous=new T.Vector3(x,f,z);
 }
}
assert.equal(solid,0);
assert(view.receipt.length>45&&view.receipt.length<46);
assert(view.receipt.nativeFloorSamples>=200);
plants.toggle(false);assert(!plants.root.visible);plants.toggle(true);assert(plants.root.visible);
const experience=westJunctionExperience(floor);let state={...experience.origin},moves=0,length=0,stalls=0;
const recovery=()=>{throw Error('Native walk had to reset');};
for(let i=1;i<=160;i++){
 const goal=junctionPosition(i/160);
 let nextMoves=0;
 while(Math.hypot(state.x-goal[0],state.z-goal[1])>.072){
  const yaw=Math.atan2(goal[0]-state.x,goal[1]-state.z),turn=Math.atan2(Math.sin(yaw-state.yaw),Math.cos(yaw-state.yaw));
  const q=stepNativeWalk(state,{dx:turn/.0042,forward:true},.027,experience.surface,recovery);
  const dist=Math.hypot(q.x-state.x,q.z-state.z);if(dist<.00001)stalls++;length+=dist;moves++;state=q;
  if(++nextMoves>42)throw Error('Native movement failed to reach waypoint '+i);
 }
}
assert(Math.hypot(state.x-experience.proof.ends[0],state.z-experience.proof.ends[1])<.12);
assert.equal(stalls,0);assert(moves>=550&&length>44);
console.log(JSON.stringify({walk:experience.proof,corridor:{samples:floors,rays:2*segments,solidObstructions:solid,decorativeKneeHeightLeafContacts:leafContacts,
 width:experience.proof.verifiedNativeEnvelopeWidth},movement:{nativeSteps:moves,totalMeters:+length.toFixed(2),stalls,endedWithin:.12}},null,2));
