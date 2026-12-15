import assert from 'node:assert/strict';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {buildAshwind,ashwindRouteAllows} from './arc-ashwind-station.mjs';
const a=buildAshwind(),n=a.receipt;
assert(n.canopies===6&&n.stalls===6&&n.posts===36&&n.clothPanels===2304);
for(let x=17125;x<17303;x+=.4){
 const p=glassCoilSeat(x,5867);assert(ashwindRouteAllows(p.x,p.z));
}
console.log(JSON.stringify({...n,walkwayClear:true}));a.dispose();
