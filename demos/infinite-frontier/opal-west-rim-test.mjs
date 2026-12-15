import assert from 'node:assert/strict';
import {buildOpalRimPath,opalRimTrail,opalRimEntry,opalRimSideDistance,OPAL_RIM_RANGE} from './opal-west-rim.mjs';
import {opalWaterAt} from './opal-terraces.mjs';
const m=buildOpalRimPath(),r=m.receipt,a=opalRimEntry();
for(let s=OPAL_RIM_RANGE[0];s<=OPAL_RIM_RANGE[1];s+=13){const p=opalRimTrail(s);assert(!opalWaterAt(p.x,p.z));}
assert(r.opalRimTrailMetres>6950&&r.opalRimTrailMaxGrade<.42&&r.opalRimTrailMarks===29,JSON.stringify(r));
m.tick(a.x,a.z);assert(m.state().opalRimTrailDrawing>=3&&opalRimSideDistance(a.x,a.z)<.03);
console.log({...r,...m.state()});m.dispose();
