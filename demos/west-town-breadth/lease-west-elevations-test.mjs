import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drafter,prism} from './rebuilt-block.mjs';
import {leaseWestElevation} from './lease-west-elevations.mjs';
const raw=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'test-texture-stub',loadTexture:()=>Promise.resolve(new T.Texture())}))
 .parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
base.updateMatrixWorld(true);
const natives=[],refs=new Map();
base.traverse(o=>{if(o.isMesh){natives.push(o);refs.set(o,[o.geometry,o.material,o.visible]);}});
const lots=JSON.parse(await readFile(new URL('../baseline/town-lots.json',import.meta.url),'utf8'));
const out=[],v=(...a)=>new T.Vector3(...a),r=new T.Raycaster(),dn=v(0,-1,0);
for(const id of [4,5]){
 const l=lots[id-1],x=l.x0+.36,z=(l.z0+l.z1)/2;
 const t=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(x,0,z);
 const g=new T.Group(),d=drafter();
 const r1=leaseWestElevation({id,d,t,w:l.z1-l.z0-.72,h:l.h,prism});
 const counts=d.attach(g);g.updateMatrixWorld(true);
 const d2=drafter(),g2=new T.Group();
 assert.deepEqual(r1,leaseWestElevation({id,d:d2,t,w:l.z1-l.z0-.72,h:l.h,prism}));
 assert.deepEqual(counts,d2.attach(g2));
 for(let j=0;j<g.children.length;j++)for(const name of ['position','normal','color']){
  const a=g.children[j].geometry.getAttribute(name).array,b=g2.children[j].geometry.getAttribute(name).array;
  assert.deepEqual(a,b);
 }
 const box=new T.Box3().setFromObject(g);
 assert(box.min.x>x-.37&&box.max.x<x+.64&&box.max.y<=7.0001&&box.min.y>=-.001);
 const floors=[];
 for(const dx of [.57,1.10,1.85,2.80,3.9])for(let u=-4.8;u<=4.82;u+=.2){
  r.set(v(x-dx,.63,z+u),dn);r.far=1;
  const initial=r.intersectObjects(natives,false)[0]?.point.y;
  assert(Number.isFinite(initial)&&initial>=-.10&&initial<=.25,[id,dx,u,initial]);
  assert.equal(r.intersectObject(g,true).length,0);
  floors.push(initial);
 }
 const apertures=[];
 for(const q of r1.cuts){
  for(const offset of [-.214,0,.214]){
   r.set(v(x-1.4,q.a+(q.s-q.a)*.46,z+q.u+offset*q.w),v(1,0,0));r.far=2.2;
   const hit=r.intersectObject(g,true)[0];assert(hit&&hit.point.x-x>.20,[id,q,offset,hit?.point.x-x]);
   apertures.push(hit.point.x-x);
  }
 }
 for(const [u,y] of [[-5.30,1.64],[5.30,2.08],[.49,2.68],[-2.04,5.28]]){
  r.set(v(x-1.4,y,z+u),v(1,0,0));r.far=1.51;
  assert(r.intersectObject(g,true).length>0,[id,u,y]);
 }
 assert.equal(r1.closedDoorAxis,-.75);
 out.push({lot:id,floors:floors.length,apertures:apertures.length,minRecess:Math.min(...apertures),counts});
}
for(const [o,p] of refs)assert.deepEqual([o.geometry,o.material,o.visible],p);
console.log(JSON.stringify(out,null,2));
