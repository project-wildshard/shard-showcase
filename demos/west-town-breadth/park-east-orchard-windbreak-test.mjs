import assert from 'node:assert/strict';
import {plantParkOrchardWindbreak} from './park-east-orchard-windbreak.mjs';
import {fitOrchardTerrainFolds} from './park-orchard-terrain-folds.mjs';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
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
const draft=fitOrchardTerrainFolds(scene,floor,p0),r=draft.receipt;
assert(r.stones>=20&&r.geometryEdgeSetback>1.09&&r.originalFloorUntouched&&!r.addedColliders);
assert.equal(r.originalWalkMeters,q.meters);
draft.toggle(false);assert(!draft.root.visible);
draft.toggle(true);assert(draft.root.visible);
const forest=plantParkOrchardWindbreak(scene,floor,p0),stats=forest.receipt;
assert(stats.trees>=7&&stats.leaves>=3000&&stats.minTrunkSetback>4.75&&!stats.addedColliders);
forest.toggle(false);assert(!forest.root.visible);
forest.toggle(true);assert(forest.root.visible);
console.log(JSON.stringify({native:q,windbreak:stats}));
