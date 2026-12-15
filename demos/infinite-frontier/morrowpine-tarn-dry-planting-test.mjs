import assert from 'node:assert/strict';
import {growMorrowCanopy} from './morrowpine-canopy.mjs';
import {TILE,groundAtWalk} from './world.mjs';
import {MORROW_HEADWATER,MORROW_TARN_Y,morrowTarnPlantGround,tarnPoint} from './morrowpine-headwater-field.mjs';
const c=Math.floor(MORROW_HEADWATER.x/TILE),d=Math.floor(MORROW_HEADWATER.z/TILE);
let measured=0;
for(let x=c-1;x<=c+1;x++)for(let z=d-1;z<=d+1;z++){
 const t=growMorrowCanopy(x,z,64,0);
 if(!t)continue;
 for(const s of t.stems){assert(morrowTarnPlantGround(s.x,s.z,groundAtWalk(s.x,s.z)));measured++;}
 t.dispose();
}
let checked=0;
for(let i=0;i<48;i++){
 const p=tarnPoint(i/48*Math.PI*2,.82),h=groundAtWalk(p.x,p.z);
 assert(h<MORROW_TARN_Y&&morrowTarnPlantGround(p.x,p.z,h)===false);
 checked++;
}
assert(measured>35);
console.log(JSON.stringify({checkedLivingRoots:measured,excludedWaterSamples:checked}));
