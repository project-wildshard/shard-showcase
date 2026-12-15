import assert from 'node:assert/strict';
import * as T from 'three';
import {buildColdwaterLockhouse} from './frostglass-lockhouse.mjs';
const a=buildColdwaterLockhouse(),z=new T.Box3().setFromObject(a.root).getSize(new T.Vector3());
assert(a.receipt.roofTiers===2&&a.receipt.draws===4&&z.y>19&&z.y<25&&z.x>14&&z.x<24);
console.log(JSON.stringify({geometryHeight:z.y,geometryWidth:z.x,...a.receipt}));a.dispose();
