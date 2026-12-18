import * as T from 'three';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {nightglassFlight} from './nightglass-flight.mjs';
import {seraAthlete as b} from './sera-athlete.mjs';
const r=(y,x,z)=>[y,x,z,0,0],L=b.height/1.8;
for(const saddle of [false,true])test(saddle?'Saddlewing vents preserve pinned roots and move behind the shell':'the sewn Stratos rise follows both trouser legs while its upper seam holds to the bodice',()=>{
 const root=new T.Group(),spine=new T.Group();root.add(spine);spine.position.y=.015;
 const frames=[],legs=[-1,1].map(s=>{
  const upper=new T.Group(),lower=new T.Group(),foot=new T.Group();
  root.add(upper);upper.add(lower);lower.add(foot);
  upper.position.set(s*.095,-.045,0);lower.position.set(0,-.393,.009);
  const thigh=[r(-.400,.050,.057),r(-.296,.073,.063),r(.022,.095,.091)],shin=[r(-.394,.033,.042),r(-.155,.054,.067),r(.014,.051,.057)];
  return {upper,lower,foot,thigh,shin};
 });
 const surface=(par,m,fn,w,h)=>{
  const pos=[],idx=[];for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   pos.push(...fn(i/w,j/h));if(i<w&&j<h){const k=j*(w+1)+i;idx.push(k,k+1,k+w+1,k+1,k+w+2,k+w+1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(idx);g.computeVertexNormals();
  const o=new T.Mesh(g,m);par.add(o);return o;
 };
 nightglassFlight({spine,b,L,legs,arms:[],pattern:()=>.13,clothFrames:frames},{surface,strip(){},ball(){const o=new T.Group();spine.add(o);return o;},
 fit:(rows,x,z)=>rows.map(([y,a,d,q,c])=>[y,a+x,d+z,q,c])},saddle?'saddlewing':false);
 frames.forEach(f=>f());
 const sewn=spine.getObjectByName('Stratos / bias-cut sewn hip rise'),pos=sewn.geometry.attributes.position,rest=Float32Array.from(pos.array);
 assert(sewn.geometry.hasAttribute('wardrobeRest'));
 legs[0].upper.rotation.x=-.38;legs[1].upper.rotation.x=.22;frames.forEach(f=>f());
 assert(pos.array.slice(0,97*3).every((p,i)=>Math.abs(p-rest[i])<1e-8));
 assert(pos.array.slice(-97*3).some((p,i)=>Math.abs(p-rest[rest.length-97*3+i])>.004));
 assert(pos.array.every(Number.isFinite));
 if(saddle){
  const straps=spine.children.filter(c=>c.name.includes('binding sewn over'));
  assert.equal(straps.length,2);
  assert(straps.every(c=>c.material.roughness>=.82&&c.material.metalness===0));
  for(const strap of straps){
   const a=strap.geometry.attributes.position,width=row=>Math.abs(a.getX(row*17+16)-a.getX(row*17));
   assert(width(17)<width(1));
  }
 }
 if(saddle)for(const side of [-1,1]){
  const m=spine.getObjectByName('Stratos / articulated overlapping saddle vent '+side),a=m.geometry.attributes.position;
  frames.forEach(f=>f(0));const rest=Array.from(a.array);
  frames.forEach(f=>f(1.47));
  assert(a.array.every(Number.isFinite));
  assert.equal(a.count,29*38);
  assert(a.array.slice(0,87).every((v,i)=>Math.abs(v-rest[i])<1e-7));
  assert(a.array.slice(-87).some((v,i)=>Math.abs(v-rest[rest.length-87+i])>.001));
  assert(Array.from({length:29},(_,i)=>a.getZ(a.count-29+i)).every(z=>z<-.08));
 }
});
