import assert from 'node:assert/strict';
import {buildKestrelRunnel,kestrelRunnelProfile} from './kestrel-runnel.mjs';
import {kestrelArrival} from './kestrel-gates.mjs';
const a=kestrelRunnelProfile();
assert(a.every(q=>q.surface-q.y>.15&&q.surface-q.y<.56&&q.left>=1.41&&q.right<=10.81));
const m=buildKestrelRunnel(),p=kestrelArrival();m.tick(24,p.x,p.z);
assert(m.receipt.runnelMetres===6440&&m.receipt.runnelTriangles>=6250&&m.receipt.gravelPatches>3500);
assert(m.state().streamBandsLive>=2&&m.state().streamBandsLive<m.receipt.runnelBands);
console.log({...m.receipt,...m.state()});m.dispose();
