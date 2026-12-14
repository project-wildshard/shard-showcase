import assert from 'node:assert/strict';
import {saltglassSeat,saltglassLocal} from './saltglass-archipelago-field.mjs';
import {SGP,saltglassPierFloor,saltglassPierAllows,saltglassPierDeck,buildSaltglassTradePier} from './saltglass-trade-pier.mjs';
import {groundAtWalk,WATER} from './world.mjs';
let prior=null,wetSpan=0;
for(let u=SGP.start-5;u<=SGP.end;u+=.25){
 const q=saltglassSeat(u,SGP.v),g=groundAtWalk(q.x,q.z),h=saltglassPierFloor(q.x,q.z,g,prior??g);
 assert(h>=WATER+.8);
 if(prior!==null)assert(Math.abs(h-prior)<.85,JSON.stringify({u,g,h,prior}));
 if(g<WATER)wetSpan+=.25;prior=h;
}
const a=saltglassSeat(-455,SGP.v),j=saltglassSeat(-455,SGP.v+3.7);
assert(!saltglassPierAllows({...a,y:saltglassPierDeck(-455)},j.x,j.z));
const d=buildSaltglassTradePier();assert(d.report.length===114&&d.report.planks===304&&d.report.drivenSupports>34&&d.report.draws===3&&wetSpan>62);
d.dispose();console.log(JSON.stringify({...d.report,overOpenWaterMetres:wetSpan}));
