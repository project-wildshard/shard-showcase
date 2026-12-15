import assert from 'node:assert/strict';
import {buildCloudFernBanks,cloudFernSites} from './cloudroot-fern-banks.mjs';
import {cloudBrookSeat} from './cloudroot-vale.mjs';
const a=cloudFernSites(),b=buildCloudFernBanks(),r=b.receipt,u=cloudBrookSeat();
assert(r.cloudrootFernPlants>680&&r.cloudrootFernLeaflets>50000);
assert(a.flatMap(x=>x.plants).every(x=>x.gap>=21));
b.tick(2,u.x,u.z);assert(b.state()>1&&b.state()<5);
console.log({...r,visibleBands:b.state()});b.dispose();
