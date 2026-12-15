import assert from 'node:assert/strict';
import {buildStaveFishery,staveFisherySites} from './nacre-stavehaven-fishery.mjs';
import {STAVEHAVEN,STAVE_TRACE,staveTracePoint,staveTraceLength} from './nacre-stavehaven-field.mjs';
import {nacreSeat} from './nacre-sound-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const v=buildStaveFishery();assert(v.receipt.buildings===4&&v.receipt.workRacks===3&&v.receipt.roofTiles>1800&&v.receipt.draws===4);
for(const q of staveFisherySites){
 const p=nacreSeat(STAVEHAVEN.s+q.x,STAVEHAVEN.v+q.z),y=groundAtWalk(p.x,p.z);
 assert(y>WATER+2&&v.clear({y},p.x,p.z)===(q.type==='repair'));
}
let checked=0;
for(let m=0;m<staveTraceLength;m+=.7){
 const t=staveTracePoint(m);
 for(const off of [-2.2,0,2.2]){
  const p=nacreSeat(t.s+off,t.v),yes=v.clear({y:groundAtWalk(p.x,p.z)},p.x,p.z);
  assert(yes,JSON.stringify({m,p}));checked++;
 }
}
console.log(JSON.stringify({...v.receipt,trailSamples:checked}));v.dispose();
