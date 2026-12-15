import assert from 'node:assert/strict';
import {coverGorgeChunk} from './gorge-ground-cover.mjs';
import {MORROW_HEADWATER,MORROW_TARN_Y,tarnLocal} from './morrowpine-headwater-field.mjs';
import {TILE} from './world.mjs';
const cx=Math.floor(MORROW_HEADWATER.x/TILE),cz=Math.floor(MORROW_HEADWATER.z/TILE);
let shore=0,wet=0;
for(let x=cx-1;x<=cx+1;x++)for(let z=cz-1;z<=cz+1;z++){
 const c=coverGorgeChunk(x,z,64),positions=c.mesh.geometry.attributes.position.array;
 for(let i=0;i<positions.length;i+=3){
  const q=tarnLocal(x*TILE+positions[i],z*TILE+positions[i+2]);
  if(!q)continue;
  if(q.rho<.97&&positions[i+1]<MORROW_TARN_Y+.16)wet++;
  if(q.rho>1.12&&q.rho<1.32)shore++;
 }
 c.mesh.geometry.dispose();
}
assert.equal(wet,0);assert(shore>50);
console.log(JSON.stringify({underwaterCoverVertices:wet,remainingShoreVertices:shore}));
