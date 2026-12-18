import test from 'node:test';
import assert from 'node:assert/strict';
import {Group} from 'three';
import {fitAfterDark,afterDarkRings,AFTER_DARK} from './nightglass-trousers.mjs';
import {CATALOG} from './catalog.mjs';
const shin=[[-.394,.032,.041,0,0],[-.28,.047,.052,0,0],[-.11,.059,.066,0,0]];
const thigh=[[-.407,.049,.057,0,0],[-.120,.081,.088,0,0],[.020,.089,.089,0,0]];
test('After Dark is an independent garment with tapered allowance and moving stitched seams',()=>{
 const item=CATALOG.find(x=>x.id===AFTER_DARK);assert(item?.slot==='pants'&&item.status==='prototype');
 const r=afterDarkRings(shin,1);
 assert(r[0][1]-shin[0][1]<r[2][1]-shin[2][1]-.002);
 const spine=new Group(),clothFrames=[],legs=[0,1].map(()=>{
  const upper=new Group(),lower=new Group();upper.add(lower);lower.position.y=-.393;
  return {upper,lower,shin,thigh};
 });
 fitAfterDark({spine,b:{hip:.181,waist:.120,depth:1.0},L:1,legs,clothFrames},{surface:()=>({}),strip:()=>{},fit:(a,x,z)=>a.map(([y,w,h,d,c])=>[y,w+x,h+z,d,c])});
 for(const leg of legs){
  const shell=leg.upper.getObjectByName('After Dark / articulated taper'),seam=shell.children[0].geometry.attributes.position,saved=Float32Array.from(seam.array);
  leg.lower.rotation.x=.44;clothFrames.forEach(fn=>fn(.26,true));
  assert(seam.array.every(Number.isFinite));
  assert(seam.array.some((n,i)=>Math.abs(n-saved[i])>.001));
 }
});
