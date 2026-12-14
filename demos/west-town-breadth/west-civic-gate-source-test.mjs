import assert from 'node:assert/strict';
import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestCivicWatercourse} from './west-civic-watercourse-walk.mjs';
import {canUseSluice} from './watercourt-walk.mjs';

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
const p=planWestCivicWatercourse(native,{fromWestGate:true}),short=planWestCivicWatercourse(native);
assert(p.proof.traveledMeters>141&&p.proof.traveledMeters<142);
assert(p.proof.starts==='West Gate'&&short.proof.starts==='Main Street');
assert(p.proof.nativeFloorSamples===2051&&p.proof.stalledSteps===0);
assert(p.proof.notTeleported&&p.proof.sluiceReach&&canUseSluice(p.states.at(-1),true));
assert.equal(p.camera(0).eye[0],-130.27);
assert(p.states.slice(0,440).every(a=>a.x< -99.5&&Math.abs(a.z)<1.5));
assert.throws(()=>planWestCivicWatercourse((x,z)=>x<-121&&x>-123?null:native(x,z),{fromWestGate:true}),/Native route is not open/);
console.log(JSON.stringify({route:p.proof,originalRoute:short.proof},null,2));
