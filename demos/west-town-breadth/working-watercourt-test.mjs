import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildWorkingWatercourt} from './working-watercourt.mjs';
import {watercourtSurface,watercourtStep,canUseSluice} from './watercourt-walk.mjs';
globalThis.self=globalThis;
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'tex',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const scene=new T.Scene();scene.add(base);scene.updateMatrixWorld(true);
const native=[],refs=new Map(),pool=[];
base.traverse(o=>{if(o.isMesh){
 const b=new T.Box3().setFromObject(o,true);
 native.push(o);refs.set(o,[o.geometry,o.material,o.visible,o.matrixWorld.elements.slice()]);
 if(b.max.x>-43&&b.min.x<-32&&b.max.z>21&&b.min.z<60&&b.max.y>-.1&&b.min.y<.69)pool.push([o,b]);
}});
const ray=new T.Raycaster(),p=new T.Vector3(),dn=new T.Vector3(0,-1,0);
const floor=(x,z)=>{
 ray.set(p.set(x,.60,z),dn);ray.far=.90;
 return ray.intersectObjects(pool.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z).map(([o])=>o),false)[0]?.point.y??null;
};
const replacement=process.argv.includes("--civic-joinery");
const test=buildWorkingWatercourt({scene,civicBridgework:replacement});scene.updateMatrixWorld(true);
assert.equal(test.receipt.bridges.length,2);
assert.equal(test.receipt.originalNativeCollisionChanged,false);
assert(test.receipt.bankCaps>120);assert(test.receipt.mask.meshSlots>=3);
if(replacement){
 const fresh=scene.getObjectByName('Civic iron and open timber crossing rails'),stock=scene.getObjectByName('Original paired Watercourt bridge rails');
 assert(fresh.visible&&!stock.visible);
 const stats=test.receipt.bridges.map(b=>b.joinery);
 assert(stats.every(b=>b.topRails===2&&b.rings===8&&b.braces===16&&b.bolts===20&&b.unchangedDeck&&b.additionalColliders===0));
 const bounds=new T.Box3().setFromObject(fresh,true);
 assert(bounds.min.x>=-41.85&&bounds.max.x<=-38.25);
 assert(bounds.min.y>-.38&&bounds.max.y<1.45);
 test.toggleBridgework(false);assert(!fresh.visible&&stock.visible);
 test.toggleBridgework(true);assert(fresh.visible&&!stock.visible);
 test.toggleBridgework(false);assert(!fresh.visible&&stock.visible);
}
let lane=0,water=0;
for(let z=21.95;z<58.76;z+=.19)for(const x of [-37.55,-36.75,-36,-35.25,-34.49]){
 assert.equal(watercourtSurface(x,z,floor),floor(x,z));lane++;
}
for(let z=23;z<58;z+=.12){
 if(Math.abs(z-34.02)<1.55||Math.abs(z-51.85)<1.03)continue;
 assert.equal(watercourtSurface(-40.04,z,floor),null);water++;
}
const traverse=(a,yaw,secs)=>{
 let s={...a,yaw,pitch:0},maxY=s.y??.07;
 for(let i=0;i<Math.ceil(secs*40);i++){s=watercourtStep(s,{forward:true},.025,floor);assert(s.y!==null);maxY=Math.max(maxY,s.y);}
 return {...s,maxY};
};
const cross=traverse({x:-36.03,z:34.02},-Math.PI/2,2.10);
assert(cross.x< -41.5&&cross.maxY>.210&&cross.maxY<.252,JSON.stringify(cross));
const back=traverse(cross,Math.PI/2,2.1);
assert(back.x> -36.15&&Math.abs(back.z-34.02)<1e-5);
const southCross=traverse({x:-36.03,z:51.85},-Math.PI/2,2.1);
assert(southCross.x< -41.5&&southCross.maxY>.26&&southCross.maxY<.32,JSON.stringify(southCross));
const southBack=traverse(southCross,Math.PI/2,2.1);
assert(southBack.x> -36.15&&Math.abs(southBack.z-51.85)<1e-5);
const blocked=traverse({x:-36.03,z:41},-Math.PI/2,3);
assert(blocked.x> -39.35&&blocked.x< -38.5&&watercourtSurface(blocked.x-.071,41,floor)===null,JSON.stringify(blocked));
const fromBank=traverse(cross,Math.PI,2.10);
assert(canUseSluice(fromBank),JSON.stringify(fromBank));assert(!canUseSluice(back));
const wheel=scene.getObjectByName('Interactive sluice handwheel'),refl=scene.getObjectByName('Working Watercourt · animated planar reflection');
test.setTime(1);const first=refl.material.uniforms.clock.value;
assert.equal(test.toggle(),false);assert(wheel.rotation.x>1);
test.setTime(2);const slow=refl.material.uniforms.clock.value-first;
assert(slow>.10&&slow<.2);
assert.equal(test.toggle(),true);
for(const [o,[g,m,v,t]] of refs){
 assert.equal(o.geometry,g);assert.equal(o.material,m);assert.equal(o.visible,v);assert.deepEqual(o.matrixWorld.elements,t);
}
console.log(JSON.stringify({receipt:test.receipt,lane,water,cross,back,southCross,southBack,blocked,fromBank,clockClosed:slow}));
