import assert from 'node:assert/strict';
import {TARN_WOODLAND,tarnWoodlandForTile} from './morrowpine-tarn-woodland.mjs';
import {tarnLocal,morrowTarnPlantGround} from './morrowpine-headwater-field.mjs';
import {headwaterTrailLocal} from './morrowpine-headwater-trail-field.mjs';
import {growMorrowCanopy} from './morrowpine-canopy.mjs';
import {groundAtWalk,TILE} from './world.mjs';
let shown=0,vertices=0;
const tiles=new Set();
for(const p of TARN_WOODLAND){
 assert(tarnLocal(p.x,p.z).rho>1.1);
 const cx=Math.floor(p.x/TILE),cz=Math.floor(p.z/TILE);
 assert(tarnWoodlandForTile(cx,cz,TILE).includes(p));
 tiles.add(cx+':'+cz);
}
for(const key of tiles){
 const [x,z]=key.split(':').map(Number),a=growMorrowCanopy(x,z,32,2,groundAtWalk);
 if(!a)continue;
 for(const p of a.stems){
  assert(morrowTarnPlantGround(p.x,p.z,groundAtWalk(p.x,p.z)));
  assert((headwaterTrailLocal(p.x,p.z)?.offset??Infinity)>=5);
 }
 if(a.tarnCrowns){
  shown+=a.tarnCrowns;vertices+=a.root.children.at(-1).geometry.attributes.position.count;
 }
 a.dispose();
}
assert(shown>=100&&vertices<54000);
console.log(JSON.stringify({eligible:TARN_WOODLAND.length,plantedCanopies:shown,tiles:tiles.size,vertices}));
