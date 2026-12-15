import assert from 'node:assert/strict';
import {buildKestrelRoad} from './kestrel-road.mjs';
import {kestrelRoadEntry,kestrelRoadStanding,KESTREL_EAST_GATE} from './kestrel-road-field.mjs';
const m=buildKestrelRoad(),c=kestrelRoadEntry(),r=m.receipt;
m.tick(c.x,c.z);
assert(r.kestrelRoadMetres>3330&&r.kestrelRoadGrade<.51&&r.kestrelRoadStakes===30,JSON.stringify(r));
assert(kestrelRoadStanding(c.x,c.z).distance<.002&&kestrelRoadStanding(KESTREL_EAST_GATE.x,KESTREL_EAST_GATE.z).distance<.002);
assert(m.state().roadBandsLive>1&&m.state().roadBandsLive<r.kestrelRoadBands);
console.log({...r,...m.state()});m.dispose();
