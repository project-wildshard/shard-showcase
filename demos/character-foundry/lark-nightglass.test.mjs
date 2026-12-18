import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {nightglass} from './lark-nightglass.mjs';
test('Nightglass builds from original surfaces, closes its defined eye apertures, and moves its ponytail',()=>{
 const head=new T.Group();nightglass(head,0xcba594,0,0x795634);const eyes=[];
 head.traverse(o=>{if(o.isMesh){assert([...o.geometry.attributes.position.array].every(Number.isFinite),o.name);if(o.name.endsWith('curved ocular aperture'))eyes.push(o);}});
 assert.equal(eyes.length,2); const h=eyes[0].geometry.attributes.position;
 const gap=()=>h.getY(16*49+24)-h.getY(24);
 assert(gap()>.0048);head.userData.fitLids(21.5);assert(Math.abs(gap())<1e-5);
 head.userData.fitLids(24);assert(gap()>.0048);head.userData.fitGroom(2,true);
 assert(Math.abs(head.getObjectByName('Nightglass articulated pony').rotation.x)>.001);
});

test('neck counter-rotation keeps the collar vertices registered while the upper neck follows the head',()=>{
 const head=new T.Group(), positions=new Float32Array([-.021,-.131,.017,.018,-.131,.017,.026,-.071,.01,-.024,-.08,-.016]);
 const seam=new Uint16Array([0,1,2,0,2,3]);
 nightglass(head,0xcba594,0,0x795634,true,{positions,indices:seam});
 const g=head.userData.neckSurface,base=new T.Vector3().fromBufferAttribute(g.attributes.position,0);
 const upper=new T.Vector3().fromBufferAttribute(g.attributes.position,2);
 head.rotation.set(.17,-.15,.08);head.userData.fitNeck();
 const world=new T.Vector3().fromBufferAttribute(g.attributes.position,0).applyQuaternion(head.quaternion);
 const nearJaw=new T.Vector3().fromBufferAttribute(g.attributes.position,2).applyQuaternion(head.quaternion);
 assert(base.distanceTo(world)<1e-6);assert(upper.distanceTo(nearJaw)>.004);
 assert(g.attributes.normal.array.every(Number.isFinite));
});

test('lacrimal folds and lower tear meniscus stay on the aperture during a blink',()=>{
 const head=new T.Group();nightglass(head,0xcba594);
 const ls=[],ms=[],cs=[];head.traverse(o=>{if(o.name.endsWith('curved ocular aperture'))ls.push(o.geometry.attributes.position);if(o.name.endsWith('lower tear meniscus'))ms.push(o.geometry.attributes.position);if(o.name.endsWith('recessed inner caruncle'))cs.push(o.geometry.attributes.position);});
 assert.equal(ls.length,2);assert.equal(ms.length,2);assert.equal(cs.length,2);
 const check=()=>{for(let side=0;side<2;side++){
  const lens=ls[side],wet=ms[side],car=cs[side];
  for(let i=1;i<48;i++){
   assert(Math.abs(wet.getX(i)-lens.getX(i))<1e-6);
   assert(Math.abs(wet.getY(98+i)-lens.getY(i))<.00031);
  }
  for(let i=0;i<car.count;i++)assert(car.getZ(i)>0);
 }};
 check();const openY=cs[0].getY(18);head.userData.fitLids(21.5);check();
 assert.notEqual(cs[0].getY(18),openY);
});

test('neck loft uses every original collar edge without emitting clipped reference triangles',()=>{
 const head=new T.Group(),a=new Float32Array(21),f=[];
 for(let i=0;i<6;i++){
  const q=i*Math.PI/3;a.set([Math.sin(q)*.05,-.131,Math.cos(q)*.040-.032],3*i);
  f.push(i,(i+1)%6,6);
 }a.set([0,-.061,.005],18);
 nightglass(head,0xcba594,0,0x795634,true,{positions:a,indices:Uint16Array.from(f)});
 const collar=head.userData.neckSurface,index=collar.index.array,pos=collar.attributes.position;
 assert.equal(pos.count,7+6*22);
 assert(!index.includes(6));
 for(let i=0;i<6;i++)assert(index.includes(i));
 head.rotation.set(.192,-.2,.01);head.userData.fitNeck();
 for(let i=0;i<6;i++){
  const anchored=new T.Vector3().fromBufferAttribute(pos,i).applyQuaternion(head.quaternion);
  assert(anchored.distanceTo(new T.Vector3().fromArray(a,3*i))<1e-6);
 }
});

test('Lark iris is occluded by lids, not scaled down to fit the closing eye',()=>{
 const face=new T.Group();nightglass(face,0xbfa899);
 const left=face.getObjectByName('Nightglass / curved ocular aperture');
 const mat=left.material, s={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 mat.onBeforeCompile(s);
 assert.match(s.vertexShader,/eyeYmm=position.y\*1000/);
 assert.match(s.fragmentShader,/vec2\(15.0\*t,eyeYmm-10.65\)/);
 const pos=left.geometry.attributes.position,h=()=>pos.getY(16*49+24)-pos.getY(24);
 const initial=h();assert(initial>.007&&initial<.011);
 face.userData.fitLids(21.25);assert(h()>initial*.45&&h()<initial*.55);
 face.userData.fitLids(21.5);assert(h()<.00001);
});

test('Sera short tie is independently fitted and its gathered root stays fixed while worn',()=>{
 const head=new T.Group();nightglass(head,0xbfa899,0,0x65472e,true,null,true);
 const knot=head.getObjectByName('Nightglass short tie');
 assert(knot);
 assert(!head.getObjectByName('Nightglass articulated pony'));
 const anchor=knot.position.clone();
 head.userData.fitGroom(1.4,true);
 assert(anchor.equals(knot.position));
 assert(Math.abs(knot.rotation.z)>.02);
 assert(knot.children.every(m=>m.geometry.attributes.position.array.every(Number.isFinite)));
});

test('Skyloop pony starts inside its high crown root and keeps the crown fixed during locomotion',()=>{
 const head=new T.Group();
 nightglass(head,0xcba594,0,0x65472e,true,null,false,true);
 const pony=head.getObjectByName('Skyloop articulated tail');
 assert(pony&&pony.position.y>.09);
 assert.equal(pony.children.filter(m=>m.name.includes('bound tapered lock')).length,18);
 const base=pony.position.clone(),rest=pony.quaternion.clone();
 head.userData.fitGroom(1.3,true);
 assert(pony.position.equals(base)&&!pony.quaternion.equals(rest));
 assert(pony.children.every(m=>m.geometry.attributes.position.array.every(Number.isFinite)));
});
