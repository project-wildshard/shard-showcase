import assert from 'node:assert/strict';
import {EMBER_QUARRY_LENGTH,emberQuarryAtDistance,emberLocal,emberQuarryAt} from './emberbraid-fan-field.mjs';
import {makeQuarryExpedition} from './emberbraid-quarry-expedition.mjs';
import {rustSeat,rustDeck} from './emberbraid-rustspan-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const journey=makeQuarryExpedition(),cut=makeQuarryExpedition();let max=0,prev,end,good=false;
for(let v=106;v>= -106;v-=1.4){const p=rustSeat(0,v);journey.advance({...p,y:rustDeck(v)},true);}
for(let d=0;d<=EMBER_QUARRY_LENGTH+2;d++){
 const p=emberQuarryAtDistance(d),y=groundAtWalk(p.x,p.z),q=emberLocal(p.x,p.z);
 assert(emberQuarryAt(q.s,q.v)?.dist<.08&&y>WATER+8);
 if(prev!==undefined)max=Math.max(max,Math.abs(y-prev));
 prev=y;end=y;
 good=journey.advance({...p,y},true)||good;
 cut.advance({...p,y},true);
}
assert(good&&max<.42&&end>204&&journey.state().distance>2465&&cut.state().stage===0);
console.log(JSON.stringify({quarryRoad:EMBER_QUARRY_LENGTH,approach:journey.state().distance,sampleGrade:max,peak:end,skippedBridgeRejected:true}));
