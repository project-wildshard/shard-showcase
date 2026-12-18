import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {fitNariEmbassy,NARI_EMBASSY} from './nari-embassy.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {CATALOG,equip} from './catalog.mjs';
test('Midnight Embassy is a separate outfit and keeps the mantle sewn to its root during a stride',()=>{
 const style=CHARACTER_STYLES.NariEmbassy;
 assert.equal(equip({},CATALOG.find(c=>c.id===style.ensemble)).robe,NARI_EMBASSY);
 const spine=new T.Group(),clothFrames=[],layers=[];
 const at=(u,v,d=0)=>{
  const a=(u-.5)*2*Math.PI;return [(0.13+d)*Math.sin(a),.034+.344*v,(.092+d)*Math.cos(a)];
 };
 fitNariEmbassy({spine,b:{},L:1,legs:[],clothFrames,at,collar:at,
  panel(parent,mat,tag,fn,nc,nr){
   const g=new T.PlaneGeometry(1,1,nc,nr),a=g.attributes.position;
   for(let j=0;j<=nr;j++)for(let i=0;i<=nc;i++)a.setXYZ(j*(nc+1)+i,...fn(i/nc,j/nr));
   const m=new T.Mesh(g,mat);m.name=tag;layers.push(m);parent.add(m);return m;
  },braid(){},ball(){},fit(){},follow(){}});
 const pair=layers.filter(m=>m.name==='twill cape side');
 assert.equal(pair.length,2);
 const loc=new T.Vector3();
 const points=(k)=>pair.map(m=>loc.fromBufferAttribute(m.geometry.attributes.position,k?m.geometry.attributes.position.count-1:0).toArray());
 const roots=points(0),ends=points(1);
 for(const frame of clothFrames)frame(1.93,true);
 assert.deepEqual(points(0),roots);
 const stride=points(1);
 for(let i=0;i<2;i++){
  assert(stride[i].every(Number.isFinite));assert(Math.hypot(...stride[i].map((x,j)=>x-ends[i][j]))>.004);
  assert(pair[i].geometry.hasAttribute('wardrobeRest'));
 }
});
