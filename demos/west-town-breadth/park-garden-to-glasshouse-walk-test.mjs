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

import {buildParkConservatory} from './park-conservatory.mjs';
import {buildParkConservatoryWorkingFloor} from './park-conservatory-working-floor.mjs';
import {buildParkPropagationYards} from './park-propagation-yards.mjs';
import {buildParkOrchardProcession} from './park-orchard-procession.mjs';
import {makeParkGardenWalk} from './park-garden-to-glasshouse-walk.mjs';
buildParkConservatory({scene,floorY:floor,pathRay:x=>x>-122.8});buildParkConservatoryWorkingFloor(scene,base,floor);
buildParkPropagationYards(scene,base,floor);
const path=buildParkOrchardProcession(scene,base,floor),p0=makeParkGardenWalk(scene,path,floor),q=p0.receipt;
assert(q.meters>49&&q.reviewedNativeFloorSamples>600&&q.checkedGeometryRays>4100&&!q.changesCollision);
assert(p0.frame(0).eye[2]<95&&p0.frame(1).eye[2]>109);
const gates=p0.walk(),player=p0.walk({entry:'forecourt'});
for(const e of [gates,player]){
 const {x,z,y}=e.origin;
 assert.equal(e.surface(x,z),y);
 assert.equal(e.surface(x+21,z),null);
 assert(e.proof.independentInput&&e.proof.actualObstacleMeshes>10&&e.proof.addedColliders===0);
}
let readings=0,offRoute=0,worstFloor=0;
for(let i=0;i<=178;i++){
 const a=p0.frame(i/178).eye,x=a[0],z=a[2],y=player.surface(x,z);
 assert(Number.isFinite(y),[i,x,z,y]);
 worstFloor=Math.max(worstFloor,Math.abs(y+1.68-a[1]));
 if(player.surface(x-3.8,z)===null)offRoute++;
 readings++;
}
assert(offRoute>=170&&worstFloor<.145,[offRoute,worstFloor]);
console.log(JSON.stringify({nativeCamera:q,actualBodySupported:readings,offRouteControls:offRoute,worstFloor,origin:player.origin},null,2));
