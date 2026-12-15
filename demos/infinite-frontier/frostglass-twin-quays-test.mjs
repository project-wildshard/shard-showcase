import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {FROST_QUAYS,frostQuaySeat,frostQuayFloor,frostQuayDeck,frostQuayBend,frostQuayClear} from './frostglass-inlet-field.mjs';
import {buildFrostQuays} from './frostglass-twin-quays.mjs';
const q=buildFrostQuays(),g=[];
for(let i=0;i<2;i++){
 const a=FROST_QUAYS[i],first=frostQuaySeat(i,-2),ground=groundAtWalk(first.x,first.z);assert(ground>WATER+1);
 let last=null,max=0,bottom=0;
 for(let u=-3.5;u<a.span-.3;u+=.23){
  const p=frostQuaySeat(i,u,frostQuayBend(i,u)),y=groundAtWalk(p.x,p.z);
  const walk=frostQuayFloor(p.x,p.z,y,frostQuayDeck(i,u));
  if(last!==null)max=Math.max(max,Math.abs(walk-last));last=walk;
  if(u>11)bottom=Math.min(bottom,y);
  if(u>2)assert(frostQuayClear({...p,y:walk},p.x,p.z));
 }
 assert(max<.75&&bottom<WATER-7);g.push({span:a.span,start:ground,maxStep:max,wetBed:bottom});
}
console.log(JSON.stringify({quays:g,mesh:q.receipt}));q.dispose();
