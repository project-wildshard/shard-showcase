import assert from 'node:assert/strict';
import {lockedProvince,CONTINENT_CELL,outerNames} from './continental-field.mjs';
import {outerEntry} from './outer-entry.mjs';
import {climate} from './frontier-climate.mjs';
import {TILE,NEAR,FAR,height,land,WATER,tileHeight,windowPlan} from './world.mjs';

for(const [x,z] of [[0,0],[-200,-300],[305,3490],[-385,17850],[180,-16640],[9912,8100],[10153,8522]]){
 assert.equal(lockedProvince(x,z),1);
 assert.equal(land(x,z).macro,null);
}
const seen=[0,0,0,0],stats=seen.map(()=>({min:Infinity,max:-Infinity}));
const keys=Object.keys(outerEntry);
for(let i=0;i<keys.length;i++){
 const p=outerEntry[keys[i]],t=land(p.x,p.z),c=climate(p.x,p.z);
 assert(t.macro.weight>.90&&t.macro.kind===i);
 assert(t.y>WATER&&c.name===outerNames[i]);
}
let checked=0,highest=0,maxDelta=0;
for(let x=-64000;x<=64000;x+=1447)for(let z=-64000;z<=64000;z+=1607){
 const q=land(x,z),m=q.macro;
 const next=height(x+.25,z-.14);
 assert(Number.isFinite(q.y)&&Number.isFinite(next));
 assert.equal(q.y,height(x,z),'Same world coordinate must reproduce exactly.');
 const delta=Math.abs(next-q.y);
 assert(delta<12,JSON.stringify({x,z,delta,q}));maxDelta=Math.max(delta,maxDelta);
 if(m?.weight>.94){
  const s=stats[m.kind];s.min=Math.min(q.y,s.min);s.max=Math.max(q.y,s.max);
  assert(Math.abs(m.blend.reduce((a,b)=>a+b)-1)<1e-12);
  assert(m.blend.every(a=>a>=0&&a<=1));
  highest=Math.max(highest,q.y);seen[m.kind]++;
 }
 checked++;
}
assert(seen.every(n=>n>900)&&stats[0].max>370&&stats[2].min<WATER);
let seams=0;
for(const [x,z] of [[-153,204],[251,180],[3901,6521],[-9462,9308]]){
 for(let i=0;i<=FAR;i++){
  assert.equal(tileHeight(x,z,NEAR,i*4,NEAR),tileHeight(x+1,z,0,i,FAR));
  assert.equal(tileHeight(x,z,i*4,NEAR,NEAR),tileHeight(x,z+1,i,0,FAR));
  seams+=2;
 }
 assert.equal(windowPlan(x*TILE,z*TILE).tiles.length,121);
}
console.log(JSON.stringify({continentalCellSize:CONTINENT_CELL,sampleEnvelopeMetres:128000,checked,provinceSamples:seen,stats,highest,maxDelta,seams}));
