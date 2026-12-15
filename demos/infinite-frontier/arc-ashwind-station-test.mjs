import assert from 'node:assert/strict';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {buildAshwind,ashwindRouteAllows,ashwindClothWeight} from './arc-ashwind-station.mjs';
const a=buildAshwind(),n=a.receipt;
assert(n.canopies===6&&n.stalls===6&&n.posts===41&&n.flags===5&&n.clothPanels===2304);
for(let x=17125;x<17303;x+=.4){
 const p=glassCoilSeat(x,5867);assert(ashwindRouteAllows(p.x,p.z));
}
for(const v of [0,.2,.5,.8,1]){assert(ashwindClothWeight(0,v)===0);assert(ashwindClothWeight(v,0)===0);}
assert(ashwindClothWeight(.5,.5)>.99);
a.tick(4.3);assert(a.clock===4.3);
console.log(JSON.stringify({...n,anchorsStill:true,walkwayClear:true}));a.dispose();
