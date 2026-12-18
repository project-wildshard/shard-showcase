import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CATALOG,equip} from './catalog.mjs';
import {QUARRY_LOOM,apronCut,fitQuarryLoom} from './quarry-loom.mjs';

test('Quarry Loom is a pants-only kit with uneven knee-clearing tails',()=>{
 const item=CATALOG.find(i=>i.id===QUARRY_LOOM), kit={body:'ink-cartographer-body-cairnline',boots:'salt-marshal-boots-1'};
 assert.deepEqual(equip(kit,item),{...kit,pants:QUARRY_LOOM});
 const left=apronCut(-1,.5,1,1),right=apronCut(1,.5,1,1);
 assert(left[1]<right[1]-.045);assert(left[1]>-.389);assert(right[1]>-.33);
 assert(left[0]<0&&right[0]>0);
});
test('The apron follows a raised trouser leg without lifting the sewn belt root',()=>{
 const pelvis=new T.Group(),clothFrames=[];
 const points=[];
 for(let i=0;i<27;i++)for(let j=0;j<17;j++){
  const y=-.39+i*.017,x=-.188+j*.0235;points.push(x,y,.089+.002*Math.cos(i+j));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3));
 const contact=new T.Mesh(g,new T.MeshBasicMaterial());pelvis.add(contact);
 const surface=(parent,mat,f,c,r)=>{
  const p=[],ix=[];for(let j=0;j<=r;j++)for(let i=0;i<=c;i++){
   const a=j*(c+1)+i;p.push(...f(i/c,j/r));
   if(i<c&&j<r)ix.push(a,a+1,a+c+1,a+1,a+c+2,a+c+1);
  }
  const m=new T.Mesh(new T.BufferGeometry().setIndex(ix).setAttribute('position',new T.Float32BufferAttribute(p,3)),mat);
  parent.add(m);return m;
 };
 fitQuarryLoom({pelvis,b:{depth:1,waist:.124},L:1,contact,clothFrames},{surface});
 clothFrames[0](.28,false);
 const a=pelvis.getObjectByName('Quarry Loom / draped front apron -1').geometry.attributes.position;
 const prior=a.array.slice();
 for(let i=0;i<g.attributes.position.count;i++)if(points[3*i]<0&&points[3*i+1]<-.112&&points[3*i+1]>-.311)g.attributes.position.setZ(i,.146);
 clothFrames[0](1.10,true);
 assert(a.array.every(Number.isFinite));
 assert(Math.abs(a.array[2]-prior[2])<.006);
 assert(a.array.some((n,i)=>i%3===2&&n>prior[i]+.025));
});
