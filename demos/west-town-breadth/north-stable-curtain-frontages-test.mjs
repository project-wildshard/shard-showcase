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

import {buildNorthStableCurtainFrontages} from './north-stable-curtain-frontages.mjs';
const g=[16,17,18].map(i=>base.getObjectByName("LOT_"+i+"_house").geometry);
const w=buildNorthStableCurtainFrontages(scene,base),o=w.receipt;
assert(o.nativeFacadesKept&&o.originalTraversalUnchanged&&o.addedColliders===0);
assert(o.facadeSpans.length===3&&o.shingledPanels===408&&o.shapedWindowArchPieces===128);
assert([16,17,18].every((id,i)=>g[i]===base.getObjectByName("LOT_"+id+"_house").geometry));
w.toggle(false);assert(!w.root.visible);w.toggle(true);assert(w.root.visible);
console.log(JSON.stringify(o,null,2));
