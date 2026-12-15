import assert from 'node:assert/strict';
import {rustSeat,rustEntry,rustDeck,rustLocal,rustFloor,rustClear} from './emberbraid-rustspan-field.mjs';
import {buildEmberRustspan} from './emberbraid-rustspan.mjs';
import {WATER,groundAtWalk,move} from './world.mjs';
const start=rustEntry(),floor=(x,z,y)=>rustFloor(x,z,groundAtWalk(x,z),y);
let p={...start,y:groundAtWalk(start.x,start.z),vy:0},d=0;
const input={fast:true,forward:true,back:false,left:false,right:false,jump:false};
for(let i=0;i<410;i++){
 const q=move(p,input,.03,(x,z)=>floor(x,z,p.y),rustClear);
 d+=Math.hypot(q.x-p.x,q.z-p.z);p=q;
 if(rustLocal(p.x,p.z).v< -103)break;
}
const m=rustSeat(0,0),a=rustSeat(2.83,0),b=rustSeat(3.25,0);
assert(d>202&&rustLocal(p.x,p.z).v< -103&&p.y>WATER+1,JSON.stringify({p,d}));
assert(groundAtWalk(m.x,m.z)<WATER-6&&floor(m.x,m.z,20.3)>WATER+10);
assert(!rustClear({...a,y:rustDeck(0)},b.x,b.z));
const r=buildEmberRustspan();assert(r.receipt.bays===5&&r.receipt.archBlocks===110);r.dispose();
console.log(JSON.stringify({...r.receipt,physicsWalkMetres:d,groundAtCentre:groundAtWalk(m.x,m.z),finishedFarBank:true,guardRailSolid:true}));
