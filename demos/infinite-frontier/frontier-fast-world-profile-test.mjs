import assert from 'node:assert/strict';
import {windowPlan} from './world.mjs';
import {drawnTileBudget} from './frontier-air-travel-budget.mjs';
import {planStreamSwaps} from './frontier-stream-swap.mjs';
const p=windowPlan(447841.5,69390.2),tiles=p.tiles;
const count=fast=>({detail:tiles.filter(a=>drawnTileBudget(a,false,fast).detailed).length,
 formations:tiles.filter(a=>drawnTileBudget(a,false,fast).formed).length,
 nearCanopy:tiles.filter(a=>drawnTileBudget(a,false,fast).forestBand<2).length});
assert.equal(tiles.length,121);assert.deepEqual(count(false),{detail:9,formations:49,nearCanopy:9});
assert.deepEqual(count(true),{detail:1,formations:25,nearCanopy:1});
const old=new Map(tiles.map(a=>[a.key,{...a,...drawnTileBudget(a,false,true),morrowPines:{}}]));
assert.equal(planStreamSwaps(old,tiles,false,true).replace.length,0);
const upgrades=planStreamSwaps(old,tiles,false,false);
assert(upgrades.replace.length>25&&upgrades.aged.length===0);
console.log(JSON.stringify({terrainCells:tiles.length,fast:count(true),high:count(false),refresh:upgrades.replace.length}));
