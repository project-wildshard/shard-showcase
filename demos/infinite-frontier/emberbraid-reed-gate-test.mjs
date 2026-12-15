import assert from 'node:assert/strict';
import {emberBraidPlants,buildEmberBraidBankLife} from './emberbraid-banklife.mjs';
import {emberTowPoint,emberSeat,emberAxis,EMBER_TOW_LENGTH,emberDescentPoint,EMBER_DESCENT_LENGTH} from './emberbraid-fan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const a=emberTowPoint(0),b=emberDescentPoint(EMBER_DESCENT_LENGTH);assert.deepEqual(a,b);
const life=buildEmberBraidBankLife();let min=99;
for(let i=0;i<EMBER_TOW_LENGTH;i+=.6){const a=emberTowPoint(i),y=groundAtWalk(a.x,a.z);min=Math.min(min,y);assert(y>WATER+6&&life.clear({y},a.x,a.z));}
// No inverted height interval may raise the dry lowlands above the rim of the river.
for(let s=-1275;s< -830;s+=2){
 const p=emberSeat(s,emberAxis(s)+94);
 assert(groundAtWalk(p.x,p.z)<38,JSON.stringify({s,y:groundAtWalk(p.x,p.z)}));
}
const x=emberBraidPlants();assert(x.roots.length>1490&&x.trees.length>=63);
console.log(JSON.stringify({physicalLength:EMBER_TOW_LENGTH,min,trees:x.trees.length,reeds:x.roots.length,joinsDescent:true}));life.dispose();
