import test from 'node:test';import assert from 'node:assert/strict';import * as T from 'three';import {nacrePortrait} from './nacre-portrait.mjs';
test('Nacre is an independently generated cranium, with bilateral corneas and working lids',()=>{const p=new T.Group(),root=nacrePortrait(p,0xcba594);
 const head=root.children[0].geometry;assert(head.attributes.position.count>24000);
 for(const mesh of root.children){const a=mesh.geometry.attributes.position.array;assert(a.every(Number.isFinite));assert(mesh.geometry.index.count>100);}
 for(const sign of [-1,1]){const m=root.getObjectByName('Nacre / mobile upper eyelid '+sign).geometry.attributes.position;
 root.userData.blink(0);const open=m.getY(25);root.userData.blink(21.575);assert(open-m.getY(25)>.008);root.userData.blink(0);}
});

import {readFileSync} from 'node:fs';
import {nacreNeckLoop} from './nacre-portrait.mjs';

test('rebuilt Nacre skin follows all 50 indexed socket vertices through a simulated pose',()=>{
 const bytes=readFileSync(new URL('./assets/reference-head.bin',import.meta.url)),count=bytes.readUInt32LE(4),len=bytes.readUInt32LE(8);
 const rest=Float32Array.from({length:3*count},(_,i)=>bytes.readInt16LE(12+2*i)*.00001),
  ids=Uint16Array.from({length:len},(_,i)=>bytes.readUInt16LE(12+6*count+2*i)),ring=nacreNeckLoop(rest,ids);
 assert.equal(ring.length,50);
 const winding=new Set();
 for(let i=0;i<len;i+=3)for(const [a,b] of [[ids[i],ids[i+1]],[ids[i+1],ids[i+2]],[ids[i+2],ids[i]]])winding.add(Math.min(a,b)*count+Math.max(a,b));
 for(let i=0;i<50;i++){const a=ring[i],b=ring[(i+1)%50];assert(winding.has(Math.min(a,b)*count+Math.max(a,b)));}
 const ang=new T.Quaternion().setFromAxisAngle(new T.Vector3(.54,.77,.345).normalize(),.23);
 const live=rest.slice(),normalPositions=new Float32Array(live.length);
 const t=new T.Vector3();
 for(const i of ring){t.fromArray(rest,3*i).applyQuaternion(ang).toArray(live,3*i);
  t.set(rest[3*i],.025,rest[3*i+2]+.045).normalize().applyQuaternion(ang).toArray(normalPositions,3*i);}
 const p=new T.Group(),rig=nacrePortrait(p,0xcba594,0x796e55,{rest,live,indices:ring,normals:new T.BufferAttribute(normalPositions,3)});
 rig.userData.fitNeck();
 const mesh=rig.children[0].geometry.attributes;
 for(let j=0;j<50;j++){const idx=ring[j]*3,d=t.fromBufferAttribute(mesh.position,j*4).distanceTo(new T.Vector3().fromArray(live,idx));assert(d<1e-6,`socket vertex ${j} deviation ${d}`);}
 assert(mesh.normal.array.every(Number.isFinite));
});

import {nacreCranialGroom} from './nacre-portrait.mjs';
test('groom clears the raised parietal region without moving loose hair away from the face',()=>{
 const crown=new T.Vector3(.054,.073,-.045);
 const cap=nacreCranialGroom(crown.clone()),card=nacreCranialGroom(crown.clone(),.0015);
 assert(cap.x>.06&&card.x>cap.x);
 const loose=new T.Vector3(.054,-.092,-.045);assert(nacreCranialGroom(loose.clone()).equals(loose));
});

import {nacreMouthLift} from './nacre-portrait.mjs';
test('resting mouth is a single continuous maxilla with a pressed seam and natural feathering',()=>{
 const p=new T.Group(),root=nacrePortrait(p,0xcba594);
 assert(!root.children.some(o=>o.name.includes('vermilion')));
 assert(nacreMouthLift(0,-43)>nacreMouthLift(0,-40.05)+1);
 assert(nacreMouthLift(0,-38.0)>nacreMouthLift(0,-40.05)+.32);
 assert(Math.abs(nacreMouthLift(34,-40))<.012);
 for(let x=-32;x<33;x+=.57)for(let y=-64;y<-29;y+=.31){
  assert(Math.abs(nacreMouthLift(x,y+.01)-nacreMouthLift(x,y))<.04);
 }
});
