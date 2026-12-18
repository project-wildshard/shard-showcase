import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {nacreCranialGroom} from './nacre-portrait.mjs';
import {nacreSweep} from './nacre-groom.mjs';

test('Nacre sweep separates the fitted root underlay, sculpted locks, and broken-out fibre tips',()=>{
 const head=new T.Group();nacreSweep(head,4,nacreCranialGroom);
 assert.equal(head.children.length,3);
 for(const m of head.children){
  const p=m.geometry.getAttribute('position'),c=m.geometry.getAttribute('color');
  assert(p.count>10_000&&p.count<56_000);
  assert(p.array.every(Number.isFinite)&&c.array.every(v=>v>=0&&v<=1));
  m.geometry.computeBoundingBox();
  const {min,max}=m.geometry.boundingBox;
  assert(min.x<-.07&&max.x>.07&&max.y<.14&&min.y>-.12);
 }
});

test('Perceptible difference between silver and dark pigment, without geometry changes',()=>{
 const silver=new T.Group(),dark=new T.Group();nacreSweep(silver,4,nacreCranialGroom);nacreSweep(dark,0,nacreCranialGroom);
 for(let i=0;i<3;i++){
  const a=silver.children[i].geometry.attributes,b=dark.children[i].geometry.attributes;
  assert.deepEqual(a.position.array,b.position.array);
  assert(a.color.getX(400)>b.color.getX(400)*2);
 }
});

test('Ashfall preserves the cranium and switches to a visibly asymmetric profile',async()=>{
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 const a=CHARACTER_STYLES.VeyraDuelist,b=CHARACTER_STYLES.VeyraAshfall;
 for(const k of ['face','body','ensemble','boots'])assert.equal(a[k],b[k]);
 assert.notEqual(a.hair,b.hair);
 const bob=new T.Group(),alt=new T.Group();
 nacreSweep(bob,4,nacreCranialGroom);nacreSweep(alt,4,nacreCranialGroom,true);
 assert.equal(alt.children.length,3);
 const before=bob.children[0].geometry.attributes.position,after=alt.children[0].geometry.attributes.position;
 assert.equal(before.count,after.count);
 let different=0,jaw=0;for(let i=0;i<after.count;i++){
  if(Math.abs(before.getX(i)-after.getX(i))>.012)different++;
  if(after.getY(i)<-.087&&after.getX(i)>.032)jaw++;
 }
 assert(different>600&&jaw>40);
 for(const m of alt.children)assert(m.geometry.attributes.position.array.every(Number.isFinite));
});
