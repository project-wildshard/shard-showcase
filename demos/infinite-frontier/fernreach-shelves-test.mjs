import assert from 'node:assert/strict';
import {makeRegionFormations} from './region-formations.mjs';
import {fernLocal,fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {TILE,groundAtWalk} from './world.mjs';
const used=new Set();let sites=0,verts=0;
for(let v=-1900;v<1900;v+=125)for(const h of [-450,-230,130,380]){
 const s=fernSeat(fernValleyCentre(v)+h,v),x=Math.floor(s.x/TILE),z=Math.floor(s.z/TILE);
 if(used.has(x+':'+z))continue;used.add(x+':'+z);
 const f=makeRegionFormations(x,z,24,groundAtWalk);if(!f)continue;
 sites+=f.fernShale; assert.equal(f.hoodoos,0);
 const p=f.mesh.geometry.getAttribute('position');
 for(let i=0;i<p.count;i++){
  const q=fernLocal(x*TILE+p.getX(i),z*TILE+p.getZ(i));
  assert(Math.abs(q.u-fernValleyCentre(q.v))>63); assert(Number.isFinite(p.getY(i)));
 }verts+=p.count; f.mesh.geometry.dispose();
}
assert(sites>80&&verts>4500);
console.log(JSON.stringify({testedTiles:used.size,shaleSites:sites,verts,noOchreHoodoos:true}));
