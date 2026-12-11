import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {renovateMainStreet} from './main-street.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {workingBayProfile} from './working-corner-bays.mjs';

globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{
 get:()=>()=>({addColorStop(){}}),
})})};
const buf=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url)));
const {scene:original}=await new GLTFLoader().register(()=>({name:'test-texture',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const V=(...p)=>new T.Vector3(...p),ray=new T.Raycaster();
const build=workingCornerBays=>{
 const base=original.clone(true),scene=new T.Group();scene.add(base);scene.updateMatrixWorld(true);
 const native=[];base.traverse(o=>{if(o.isMesh)native.push([o,o.geometry,o.material]);});
 const meshes=native.map(a=>a[0]);
 const floorY=(x,z)=>{ray.set(V(x,.63,z),V(0,-1,0));ray.far=1;return ray.intersectObjects(meshes,false)[0]?.point.y??null;};
 const main=renovateMainStreet({scene,base,lots,floorY,leaseSides:true,leaseWest:true,marketUpperFronts:true,workshopPockets:true,cornerCuts:true,workingCornerBays});
 const mainMesh=scene.children.at(-1);
 const arrival=renovateWestArrival({scene,base,floorY,gallery:false,farrierAndZip:true,zipServiceReturns:true,arrivalWorkshopMasses:true,workingCornerBays});
 const zipMesh=scene.children.at(-1);
 scene.updateMatrixWorld(true);
 assert.equal(native.filter(([o,g])=>o.geometry!==g).length,0);
 return {main,arrival,mainMesh,zipMesh,source:native.length};
};
const a=build(false),b=build(true);
assert.equal(b.main.cornerBays.length,2);
assert.deepEqual(a.main.roofSeats,b.main.roofSeats);
assert.deepEqual(a.main.corners,b.main.corners);
assert.deepEqual(a.main.edges,b.main.edges);
assert.deepEqual(a.arrival.walk,b.arrival.walk);
assert.deepEqual(a.arrival.faces.filter(q=>q.edge==='south'||q.edge==='east'),b.arrival.faces.filter(q=>q.edge==='south'||q.edge==='east'));
const view=[
 ['mercer-north','mainMesh',[-82,0,-17.64],Math.PI],
 ['mercer-east','mainMesh',[-75.36,0,-12],Math.PI/2],
 ['zip-north','zipMesh',[-115,0,-25.968],Math.PI],
 ['zip-west','zipMesh',[-123.975,0,-16.5],-Math.PI/2],
];
const recesses=[];
function project(mesh,x,y,t){
 const m=t.clone();m.setPosition(0,0,0);
 ray.set(V(x,y,1).applyMatrix4(t),V(0,0,-1).applyMatrix4(m).normalize());ray.far=2;
 return ray.intersectObject(mesh,true)[0]?.distance??null;
}
for(const [id,mesh,origin,yaw] of view){
 const t=new T.Matrix4().makeRotationY(yaw).setPosition(...origin),q=workingBayProfile(id),depth=[];
 for(const [dx,dy] of [[.25,1.00],[.47,.89],[-.29,1.26]]){
  const n=project(b[mesh],q.u+dx,q.foot+dy,t),o=project(a[mesh],q.u+dx,q.foot+dy,t);
  assert(n!==null&&n>1.21&&n<1.73,[id,q,n]);depth.push({old:o,new:n});
 }
 recesses.push({id,depth});
}
let entranceRays=0;
for(const [mesh,origin,yaw,u] of [
 ['mainMesh',[-82,0,-17.64],Math.PI,0],
 ['zipMesh',[-115,0,-25.968],Math.PI,-2.7],
 ['zipMesh',[-123.975,0,-16.5],-Math.PI/2,1.9],
]){
 const t=new T.Matrix4().makeRotationY(yaw).setPosition(...origin);
 for(const dx of [-.55,-.28,.28,.55])for(const y of [.38,.78,1.28,1.62]){
  const p=project(a[mesh],u+dx,y,t),q=project(b[mesh],u+dx,y,t);
  assert(p!==null&&p===q,[u,dx,y,p,q]);entranceRays++;
 }
}
console.log(JSON.stringify({nativeMeshes:b.source,recesses,entranceRays,mercers:b.main.cornerBays,zip:b.arrival.faces.filter(q=>q.bay).map(q=>q.bay)}));
