import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {addHighPony} from './high-pony-groom.mjs';
import {HAIR} from './appearance.mjs';

test('Crown ponytail fits a cap, admits both walking and idle motion, and never moves its pinned root',()=>{
 const positions=[],normals=[],head=new T.Group(),parent=new T.MeshStandardMaterial({color:0x231918});
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const a=i/64*Math.PI*2,b=(j/40*.73-.23)*Math.PI;
  let x=Math.sin(a)*Math.cos(b),y=Math.sin(b),z=Math.cos(a)*Math.cos(b);
  positions.push(x*.085,y*.105+.034,z*.08-.01);normals.push(x,y,z);
 }
 const cap=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 const h=addHighPony(head,parent,cap,(x,y)=>.083*Math.sqrt(Math.max(.01,1-x*x/.008-(y-.035)**2/.012)));
 assert.ok(HAIR.includes('Crown ponytail'));
 const p=h.geometry.attributes.position,a=Array.from(p.array);assert.ok(a.every(Number.isFinite));
 assert.ok(h.geometry.index.array.every(i=>i<p.count));
 const band=head.getObjectByName('Crown ponytail · bound ferrule'),pin=band.position.clone();
 head.userData.fitGroom(2,true);const b=Array.from(p.array);
 assert.deepEqual(a.slice(0,195),b.slice(0,195),'root row welded at walking phase');
 assert.ok(a.some((v,i)=>Math.abs(b[i]-v)>.01));
 assert.equal(pin.distanceTo(band.position),0);
 head.userData.fitGroom(2,false);assert.notDeepEqual(b,Array.from(p.array));
 head.userData.fitGroom(2,true);assert.deepEqual(b,Array.from(p.array));
 assert.ok(a.reduce((max,v,i)=>Math.max(max,Math.abs(v-b[i])),0)<.03);
});
