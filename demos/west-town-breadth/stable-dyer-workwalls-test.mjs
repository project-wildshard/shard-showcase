import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {poses} from './poses.mjs';
import {rebuildParkGate,drafter,prism} from './rebuilt-block.mjs';
import {buildStableEastPassage} from './stable-east-passage.mjs';
import {dyeEastRackRooms,fitDyeSouthReturn} from './stable-dyer-workwalls.mjs';

globalThis.self=globalThis;
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})};
const data=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const V=(...p)=>new T.Vector3(...p),scene=new T.Scene(),ray=new T.Raycaster();
scene.add(base);scene.updateMatrixWorld(true);
const native=[];
base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.matrixWorld.elements.slice(),new T.Box3().setFromObject(o,true)]);});
const getGround=(x,z)=>{
 ray.set(V(x,.63,z),V(0,-1,0));ray.near=0;ray.far=1;
 return ray.intersectObjects(native.filter(([, , ,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z&&b.min.y<=.63).map(([o])=>o),false)[0];
};
const seats={};
for(const k of ['stable-east-north','audit-dyehouse-southeast','west-exterior-onward']){
 const {eye,aim,f}=poses[k],h=getGround(eye[0],eye[2]);
 assert(h&&Math.abs(eye[1]-h.point.y-1.7)<.105,k);
 seats[k]={eye,aim,f,ground:h.point.y,source:h.object.name};
}
const stable=buildStableEastPassage({scene,base,stableDyerWorkwalls:true});
const park=rebuildParkGate({scene,base,lots,floorY:(x,z)=>getGround(x,z)?.point.y??null,tradeBase:true,southCourtWorkshops:true,dyeCourtStair:true,merchantWorkrooms:true,stableDyerWorkwalls:true});
scene.updateMatrixWorld(true);
assert.equal(stable.workwall.framedLoftVents,3);
assert.equal(stable.archBlocks,39);
assert.equal(park.tradeFaces.find(q=>q.lot===35&&q.face==='east').gallery.upperRackRooms,3);
assert.equal(park.tradeFaces.find(q=>q.lot===35&&q.face==='east').lowerOpenings,2);
assert.equal(park.stairFaces.find(q=>q.lot===35&&q.face==='south').sideRoom.eastStairVent,true);
assert(!park.collidersChanged&&stable.visualOnly);
for(const [o,g,m] of native){assert.equal(o.geometry,g);assert.deepEqual(o.matrixWorld.elements,m);}
const stableEast=scene.children.find(x=>x.name.startsWith('Stable east cut'));
const bounds=new T.Box3().setFromObject(stableEast,true);
assert(bounds.max.x< -9.95&&bounds.max.y<5.27);
let clear=0,depth=0;
const test=(o,pos,dir,far)=>{
 ray.set(V(...pos),V(...dir));ray.far=far;return ray.intersectObject(o,true)[0]??null;
};
for(let z=-56;z< -37.3;z+=.12)for(const x of [-9.90,-9.71,-9.38,-9.03,-8.57,-8.3]){
 assert.equal(test(stableEast,[x,.066,z],[0,1,0],4.95),null,[x,z]);clear++;
}
for(const u of [-5.88,-5.12,-4.01,-1.37,-.53,.66,3.84,5.13,6.62]){
 const h=test(stableEast,[-9.88,4.54,-46.4-u],[-1,0,0],1.4);
 assert(h&&h.point.x< -10.27,[u,h?.point.toArray()]);depth++;
}
const d=drafter(),g=new T.Group(),t=new T.Matrix4();
dyeEastRackRooms({d,t,prism,w:9.7,h:9,face:'east',split:3.39});
d.attach(g);g.updateMatrixWorld(true);
const p=new T.Box3().setFromObject(g,true);
assert(p.max.z<.20&&p.min.y>=3.365);
for(const u of [-2.94,-.06,2.96]){
 const b=test(g,[u,4.705,.31],[0,0,-1],1.3);
 assert(b&&b.point.z<-.10,[u,b?.point.toArray()]);depth++;
}
const e=drafter(),g2=new T.Group();
fitDyeSouthReturn({d:e,t,prism});e.attach(g2);g2.updateMatrixWorld(true);
const sr=new T.Box3().setFromObject(g2,true);
assert(sr.max.z<.16&&sr.min.y>3.54);
console.log(JSON.stringify({stable:stable.workwall,rack:park.tradeFaces.find(q=>q.lot===35&&q.face==='east').gallery,
 side:park.stairFaces.find(q=>q.lot===35&&q.face==='south').sideRoom,clear,depth,seats},null,2));
