import assert from 'node:assert/strict';
import {windowPlan} from './world.mjs';
import {drawnTileBudget} from './frontier-air-travel-budget.mjs';
import {planStreamSwaps,streamTileCompatible} from './frontier-stream-swap.mjs';
const into=(w=>({n:w.n,...drawnTileBudget(w,true)}));
const initial=windowPlan(511,127,true).tiles,next=windowPlan(513,129,true).tiles,tiles=new Map(initial.map(w=>[w.key,into(w)]));
const q=planStreamSwaps(tiles,next,true);
assert(q.replace.length>11&&q.aged.length===0&&q.replace[0].a.ring<2);
for(const {a,remove} of q.replace){tiles.delete(remove);tiles.set(a.key,into(a));assert.equal(tiles.size,121);}
assert(next.every(w=>streamTileCompatible(tiles.get(w.key),w,true)));
assert.equal(planStreamSwaps(tiles,next,true).replace.length,0);
console.log({incrementalSwaps:q.replace.length,resident:tiles.size});
