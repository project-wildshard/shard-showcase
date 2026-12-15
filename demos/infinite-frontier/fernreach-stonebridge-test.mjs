import assert from 'node:assert/strict';
import {fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {fernBridgeDeck,fernBridgeAllows,fernBridgeFloor,buildFernreachStonebridge} from './fernreach-stonebridge.mjs';
import {groundAtWalk} from './world.mjs';
let prev,supports=0;
const v=-420,c=fernValleyCentre(v);
for(let u=-42;u<=42;u+=.29){
 const a=fernSeat(c+u,v),p=groundAtWalk(a.x,a.z),f=fernBridgeFloor(a.x,a.z,p,prev??p);
 if(prev!==undefined)assert(Math.abs(f-prev)<.38,JSON.stringify({u,f,prev}));
 if(Math.abs(u)<34){assert(f>p+.45);supports++;}
 prev=f;
}
const edge=fernSeat(c,v+2.8),place=fernSeat(c,v);
assert(!fernBridgeAllows({...place,y:fernBridgeDeck(0)},edge.x,edge.z));
const a=buildFernreachStonebridge();assert(a.receipt.deckMetres===76&&a.receipt.capstones===1288&&a.receipt.nativeSeats===8);
a.dispose();console.log(JSON.stringify({...a.receipt,nativeDeckChecks:supports}));
