import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildParkConservatory} from './park-conservatory.mjs';
import {buildParkNurseryBackGardenWoods} from './park-nursery-back-garden-woods.mjs';

// This fixture uses only the signed geometry. The embedded display image
// is immaterial to native ray intersection and need not decode under Node.
globalThis.self??=globalThis;
globalThis.createImageBitmap??=(async()=>({width:1,height:1,close(){}}));
globalThis.ProgressEvent??=class ProgressEvent{constructor(kind,v){this.type=kind;Object.assign(this,v);}};
const glb=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loaded=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'');
const scene=new T.Scene(),base=loaded.scene;scene.add(base);scene.updateMatrixWorld(true);
const exact=[],ray=new T.Raycaster(),d=new T.Vector3(0,-1,0);
base.traverse(o=>{if(o.isMesh)exact.push(o);});
const bbox=exact.map(o=>[o,new T.Box3().setFromObject(o)]);
const floor=(x,z)=>{
 ray.set(new T.Vector3(x,.63,z),d);ray.far=1;
 const near=bbox.filter(([,g])=>x>=g.min.x&&x<=g.max.x&&z>=g.min.z&&z<=g.max.z).map(([o])=>o);
 return ray.intersectObjects(near,false)[0]?.point.y??null;
};
const terrain=base.getObjectByName('WIP_precinct_ground');
assert(terrain?.isMesh&&exact.length>1600);
const orig=terrain.geometry;
const nursery=buildParkConservatory({scene,floorY:floor,pathRay:(x,z)=>Math.abs(x+128.6)>5.325||z<93.849});
assert(nursery.site[0]===-128.6);
const p=buildParkNurseryBackGardenWoods(scene,base,floor);
assert(terrain.geometry===orig&&p.receipt.originalRouteAndTerrainUnchanged&&p.receipt.supports.length===12&&p.receipt.sculptedLeaves>=11000&&p.receipt.nativeSupportProbes===1264&&p.receipt.addedColliders===0);
console.log(JSON.stringify(p.receipt));
