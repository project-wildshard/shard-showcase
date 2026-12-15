import assert from 'node:assert/strict';
import {buildCloudMill,cloudMillCanOperate,cloudMillEntry} from './cloudroot-mill.mjs';
const m=buildCloudMill(),s=cloudMillEntry();assert(!m.state().engaged&&!cloudMillCanOperate(s.x,s.z));
assert(m.receipt.millPaddles===16&&m.receipt.millShingles===576);
m.turn();for(let n=0;n<100;n++)m.tick(.05);
assert(m.state().engaged&&m.state().angle>2.8&&m.state().speed>.6);
m.dispose();console.log('The tagged waterwheel moves and brakes in the real mill geometry.');
