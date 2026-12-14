import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {skyrimeSeracSites,buildSkyrimeSeracs} from './skyrime-seracs.mjs';
const a=skyrimeSeracSites(),b=buildSkyrimeSeracs();
assert(a.length>48&&b.stats.highestFin>24&&b.stats.batches===1);
for(const p of a){
 assert(p.y===groundAtWalk(p.x,p.z)&&p.y>93&&p.y<215);
 const q={x:p.x+p.w*1.3,z:p.z,y:p.y+1};assert(!b.clear(q,p.x,p.z));
 assert(b.clear({...q,y:p.y+p.h+5},p.x,p.z));
}
b.dispose();console.log(JSON.stringify({nativeTerrainSeats:a.length,...b.stats}));
