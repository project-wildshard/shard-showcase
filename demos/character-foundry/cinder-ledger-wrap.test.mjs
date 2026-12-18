import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {fitCinderLedger,LUNE_WRAP} from './cinder-ledger.mjs';
import {CHARACTER_STYLES,BODIES} from './appearance.mjs';
test('Field Wrap leaves part at the centre, roots stay at the waist and hems follow moving legs',()=>{
 const b=BODIES.Vesper,L=b.height/1.8,rig=new T.Group(),spine=new T.Group();rig.add(spine);
 assert.equal(CHARACTER_STYLES.VesperWrap.ensemble,LUNE_WRAP);
 const row=(y,x,z)=>[y,x,z,0,0],frames=[], legs=[-1,1].map(s=>{
  const upper=new T.Group(),lower=new T.Group(),foot=new T.Group();rig.add(upper);upper.add(lower);lower.add(foot);
  upper.position.x=.09*s;lower.position.y=-.38;
  return {upper,lower,foot,thigh:[row(-.40,.065,.069),row(-.23,.074,.076),row(.026,.093,.092)],
   shin:[row(-.39,.033,.043),row(-.16,.054,.066),row(.013,.050,.056)]};
 });
 const surface=(par,mat,fn,w,h)=>{
  const pos=[],idx=[];for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   pos.push(...fn(i/w,j/h));if(i<w&&j<h){const k=j*(w+1)+i;idx.push(k,k+1,k+w+1,k+1,k+w+2,k+w+1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(idx);g.computeVertexNormals();
  const el=new T.Mesh(g,mat);par.add(el);return el;
 };
 fitCinderLedger({spine,b,L,arms:[],legs,pattern:()=>.13,clothFrames:frames},{surface,strip(){},ball(){},fit:(r,x,z)=>r.map(([y,a,d,t,c])=>[y,a+x,d+z,t,c])},true);
 frames.forEach(f=>f(0,false));
 const cloth=spine.children.filter(c=>c.name.includes('tailored open wrap leaf')),vertices=cloth.map(x=>x.geometry.attributes.position);
 assert.equal(vertices.length,2);
 const hems=vertices.map(v=>Array.from(v.array)),sep=()=>Math.abs(vertices[0].getX(1360)-vertices[1].getX(1360));
 assert(sep()>.022);
 legs[0].upper.rotation.x=-.44;legs[1].upper.rotation.x=.27;frames.forEach(f=>f(1.6,true));
 for(let i=0;i<2;i++){
  assert(vertices[i].array.every(Number.isFinite));
  assert(vertices[i].array.slice(0,120).every((v,j)=>Math.abs(v-hems[i][j])<1e-6));
  assert(vertices[i].array.slice(-120).some((v,j)=>Math.abs(v-hems[i][hems[i].length-120+j])>.005));
 }
 assert(sep()>.022);
});
