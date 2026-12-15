import assert from 'node:assert/strict';
import {makeRegionFormations} from './region-formations.mjs';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {glassArcAxis} from './glasscoil-volcanic-arc.mjs';
import {TILE,groundAtWalk} from './world.mjs';
const seen=new Set();let rocks=0,groups=0;
for(let a=16300;a<24700;a+=450)for(const side of [3370,6900,7450,-2600]){
 const p=glassCoilSeat(a,glassArcAxis(a)+side),x=Math.floor(p.x/TILE),z=Math.floor(p.z/TILE),k=x+':'+z;
 if(seen.has(k))continue;seen.add(k);const r=makeRegionFormations(x,z,16,groundAtWalk);
 if(!r)continue;groups++;rocks+=r.arcOutcrops;assert(!r.hoodoos&&!r.moraines&&!r.karst);r.mesh.geometry.dispose();
}
assert(rocks>600&&groups>40);console.log(JSON.stringify({streamedOutcrops:rocks,tiles:groups,oldGenericFormsSuppressed:true}));
