import assert from 'node:assert/strict';
import {trailRockSeats,buildMorrowTrailRocks} from './morrowpine-trail-boulders.mjs';
import {morrowSeat,morrowTrail} from './morrowpine-basin-field.mjs';
import {groundAtWalk} from './world.mjs';
const stand=buildMorrowTrailRocks(),p=trailRockSeats();assert(stand.receipt.faces===3380&&p.length===26);
for(const v of p)assert(!stand.allows(v,v.x,v.z)&&stand.allows({...v,y:v.y+v.tall+1},v.x,v.z));
for(let s=-2280;s<-1920;s+=2){const q=morrowSeat(s,morrowTrail(s));assert(stand.allows({...q,y:groundAtWalk(q.x,q.z)},q.x,q.z));}
console.log(stand.receipt);stand.dispose();
