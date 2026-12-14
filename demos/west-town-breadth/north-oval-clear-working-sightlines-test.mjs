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

import {buildNorthOvalInfieldLandscape} from './north-oval-infield-landscape.mjs';
import {ovalSignedRadius} from './north-course-ground.mjs';
import {resolveNorthOvalWorkgroundsPreset} from './north-oval-workgrounds-preset.mjs';
assert( resolveNorthOvalWorkgroundsPreset('?preset=north-oval-workgrounds').has('north-course-ground'));
assert(!resolveNorthOvalWorkgroundsPreset('?preset=north-oval-workgrounds&stable-play').has('stable-play'));
const track=base.getObjectByName('479m_oval_actual_geometry'),native=track.geometry;
const n=buildNorthOvalInfieldLandscape(scene,base,floor),q=n.receipt;
assert(track.geometry===native&&q.unchangedOvalMeters===479&&q.minCourseBoundaryClearance===12);
assert(q.spectators.length===3&&q.spectators.every(s=>s.sourceFootingSamples===45&&ovalSignedRadius(s.center[0],s.center[2])< -12));
assert(q.turfTrees>=28&&q.sculptedBanks.length===3&&q.collidersAdded===0);
n.toggle(false);assert(!n.root.visible);n.toggle(true);assert(n.root.visible);


import {dressOuterVerges} from './outer-verges.mjs';
import {clearNorthOvalWorkingSightlines} from './north-oval-clear-working-sightlines.mjs';
dressOuterVerges({scene,base,floorY:floor});
const old=scene.getObjectByName("north wooded rim"),g=old.geometry,l=clearNorthOvalWorkingSightlines(scene,base);
assert(l.receipt.positionsWhereOldBackdropObscuredInfield>255&&l.receipt.maximumLegacyInfieldRise>8);
assert.equal(old.geometry,g);assert(!old.visible);
l.toggle(false);assert(old.visible);l.toggle(true);assert(!old.visible);
assert(track.geometry===native&&l.receipt.originalMeadowMeshUnchanged&&l.receipt.otherWesternRidgeStillVisible);
console.log(JSON.stringify(l.receipt,null,2));
