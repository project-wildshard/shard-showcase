import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildPumpWorkroom,doorway} from './pump-workroom.mjs';
import {watercourtSurface,watercourtStep,canUseSluice} from './watercourt-walk.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const s=new T.Scene();s.add(base);s.updateMatrixWorld(true);
const refs=new Map(),floorMeshes=[];
base.traverse(o=>{if(o.isMesh){
 const b=new T.Box3().setFromObject(o,true);
 refs.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.elements.slice()]);
 if(b.max.x>=-51&&b.min.x<=-37&&b.max.z>=22&&b.min.z<=34&&b.max.y>=-.25&&b.min.y<=.68)floorMeshes.push([o,b]);
}});
const r=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
const floor=(x,z)=>{
 r.set(p.set(x,.63,z),down);r.far=1.0;
 return r.intersectObjects(floorMeshes.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o),false)[0]?.point.y??null;
};
const lab=buildPumpWorkroom({scene:s});s.updateMatrixWorld(true);
assert(lab.receipt.mask.meshSlots>=1&&lab.receipt.room.openDoorway);
const run=(state,yaw,dist)=>{
 let q={...state,yaw,pitch:0};
 for(let i=0;i<Math.ceil(dist/(2.74*.025));i++){
  q=watercourtStep(q,{forward:true},.025,floor,true);
  assert(q.y!==null);
 }
 return q;
};
const points=[];
const origin={x:-41.71,z:doorway.z};
assert.equal(watercourtSurface(-42.36,doorway.z,floor),null);
assert.equal(watercourtSurface(-42.36,doorway.z,floor,true),.231);
const inside=run(origin,-Math.PI/2,3.27);
assert(inside.x< -44.75&&Math.abs(inside.z-doorway.z)<1e-6);
const turn=run(inside,0,2.56);
assert(turn.z>28.28&&canUseSluice(turn,true));
assert(!canUseSluice(turn,false));
const head=run(inside,-Math.PI/2,3.3);
assert(head.x>=-46.16&&head.x< -45.94,'Pump working envelope should prevent walkthrough '+JSON.stringify(head));
const back=run(inside,Math.PI/2,3.34);
assert(back.x>=-41.71&&back.x< -41.48);
for(const z of [23.0,24.32,26.82,28.13,29.4]){
 assert.equal(watercourtSurface(-42.38,z,floor,true),null);
 points.push(z);
}
const wheel=s.getObjectByName('Turning cast-bronze pump flywheel'),dial=s.getObjectByName('Pump room throttle needle');
lab.tick(1);const init=wheel.rotation.x;
lab.throttle(false);lab.tick(2);const slow=wheel.rotation.x-init;
assert(slow>.20&&slow<.26);assert.equal(dial.rotation.x,.55);
lab.throttle(true);lab.tick(3);assert.equal(dial.rotation.x,-.16);assert(wheel.rotation.x-init>1.7);
for(const [o,[g,m,v,t]] of refs){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,v);assert.deepEqual(o.matrixWorld.elements,t);
}
console.log(JSON.stringify({receipt:lab.receipt,portalEntrance:[inside.x,inside.z],controlReach:[turn.x,turn.z],blockedAtPumpX:head.x,returnedX:back.x,wallSamples:points.length,closedShaftRadiansPerSecond:slow}));
