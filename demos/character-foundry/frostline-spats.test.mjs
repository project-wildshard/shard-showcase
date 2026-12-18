import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Mesh,BufferGeometry,Float32BufferAttribute} from 'three';
import {frostlineSpats,FROSTLINE_SPATS} from './frostline-spats.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG} from './catalog.mjs';
test('Frostline footwear equips independently; both visible sole pads and the ankle bridge articulate',()=>{
 assert.equal(CHARACTER_STYLES.VeyraFrostline.boots,FROSTLINE_SPATS);
 assert(CATALOG.some(i=>i.id===FROSTLINE_SPATS&&i.slot==='boots'));
 const clothFrames=[],leg=()=>{const lower=new Group(),foot=new Group();lower.add(foot);foot.position.y=-.394;return {lower,foot,shin:[[-.394,.033,.042,.004,0],[-.27,.039,.055,.003,0],[-.12,.055,.070,.001,0]]};};
 const legs=[leg(),leg()];
 const surface=(parent,mat,f,C,R)=>{
  const p=[];for(let j=0;j<=R;j++)for(let k=0;k<=C;k++)p.push(...f(k/C,j/R));
  const mesh=new Mesh(new BufferGeometry().setAttribute('position',new Float32BufferAttribute(p,3)),mat);parent.add(mesh);return mesh;
 };
 frostlineSpats({legs,L:1,clothFrames},{surface,strip:()=>{},ball:()=>{}});
 clothFrames.forEach(fn=>fn());
 const {lower,foot}=legs[0],heel=foot.getObjectByName('Frostline / heel island').geometry.attributes.position,
  toe=foot.getObjectByName('Frostline / forefoot pad').geometry.attributes.position,
  ankle=lower.getObjectByName('flexing ankle gusset').geometry.attributes.position;
 const snapshot=p=>Float32Array.from(p.array),a=snapshot(heel),b=snapshot(toe),c=snapshot(ankle);
 foot.rotation.x=.39;clothFrames.forEach(fn=>fn());
 assert.deepEqual(a,heel.array);
 assert(b.some((x,i)=>Math.abs(x-toe.array[i])>1e-5));
 assert(c.some((x,i)=>Math.abs(x-ankle.array[i])>1e-5));
 assert(ankle.array.every(Number.isFinite)&&toe.array.every(Number.isFinite));
});
