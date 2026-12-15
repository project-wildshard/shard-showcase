import assert from 'node:assert/strict';
import {opalPierPoint,OPAL_REED_PIER,opalPierEntry} from './opal-reed-pier-field.mjs';
import {groundAtWalk} from './world.mjs';
import {buildOpalPier,opalPierY,opalPierFloor,opalPierClear} from './opal-reed-pier.mjs';
const m=buildOpalPier(),a=opalPierPoint(73,0),q=opalPierEntry(),native=groundAtWalk(a.x,a.z),y=opalPierY(73),side=opalPierPoint(73,7.3);
assert(native<OPAL_REED_PIER.waterY&&y>OPAL_REED_PIER.waterY+1.6);
assert(opalPierFloor(a.x,a.z,native,y+.3)>native&&opalPierFloor(a.x,a.z,native,native)===native);
assert(!opalPierClear({...a,y},side.x,side.z)&&opalPierClear({...q,y:groundAtWalk(q.x,q.z)},q.x,q.z));
assert(m.receipt.opalPierPlanks===140);console.log({...m.receipt,deckY:y,groundUnder:native});m.dispose();
