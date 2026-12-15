import assert from 'node:assert/strict';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildTidalMarket,tidalMarketFloor,tidalMarketClear} from './frostglass-tidal-market.mjs';
const b=frostglassSeat(644,-681),r=buildTidalMarket();
let y=9.5,max=0,on=0;
for(let d=-692;d< -666;d+=.5){
 const p=frostglassSeat(620,d),h=tidalMarketFloor(p.x,p.z,groundAtWalk(p.x,p.z),y);
 max=Math.max(max,Math.abs(y-h));y=h;assert(tidalMarketClear(p.x,p.z));
 if(h===10.36)on++;
}
const q=frostglassSeat(591,-662);
assert(max<.95&&on>31&&tidalMarketFloor(b.x,b.z,9.6,9.6)===9.6&&!tidalMarketClear(q.x,q.z));
assert(r.receipt.stalls===3&&r.receipt.drawCalls===18);
console.log(JSON.stringify({max,on,...r.receipt}));r.dispose();
