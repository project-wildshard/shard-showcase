import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestCivicWatercourse} from './west-civic-watercourse-walk.mjs';
import {buildWestWorkingPorches} from './west-working-porches.mjs';

globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const loader=new GLTFLoader().register(()=>({name:'signed untextured geometry',loadTexture:()=>Promise.resolve(new T.Texture())}));
const {scene:base}=await loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
base.updateMatrixWorld(true);
const objects=[];base.traverse(o=>{
 if(!o.isMesh)return;
 const b=new T.Box3().setFromObject(o,true);
 if(b.min.x<=-31&&b.max.x>=-131&&b.min.z<=37&&b.max.z>=-4&&b.min.y<=.63&&b.max.y>=-.37)objects.push([o,b]);
});
const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,1);
const native=(x,z)=>{
 ray.ray.origin.set(x,.63,z);
 const parts=objects.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
 return ray.intersectObjects(parts,false)[0]?.point.y??null;
};

const scene=new T.Scene();scene.add(base);
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const route=planWestCivicWatercourse(native,{fromWestGate:true});
const p=buildWestWorkingPorches(scene,lots,native),r=p.receipt;
assert(r.sites.length>=3&&r.roofPanels>230&&r.archCount+r.braces>=10);
assert(r.sites.some(s=>s.wall<0)&&r.sites.some(s=>s.wall>0));
assert(r.minimumStreetClearance>4.19&&r.originalStreetRetained&&!r.addedCollision);
assert.deepEqual(route.proof,planWestCivicWatercourse(native,{fromWestGate:true}).proof);
p.toggle(false);assert(!p.root.visible);p.toggle(true);assert(p.root.visible);
console.log(JSON.stringify({nativeRoute:route.proof,porches:r}));
