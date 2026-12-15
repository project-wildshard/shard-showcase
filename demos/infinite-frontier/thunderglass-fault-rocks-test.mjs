import assert from 'node:assert/strict';
import {groundAtWalk,TILE} from './world.mjs';
import {thunderSeat,THUNDER_MARK} from './thunderglass-basin-field.mjs';
import {makeRegionFormations} from './region-formations.mjs';
import {appendThunderglassFaultRock,thunderRockDescriptor} from './thunderglass-fault-rocks.mjs';
const cx=Math.floor(THUNDER_MARK.x/TILE),cz=Math.floor(THUNDER_MARK.z/TILE);let slabs=0,residual=0,tiles=0;
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 const r=makeRegionFormations(cx+i,cz+j,32);slabs+=r.thunderSlate;residual+=r.hoodoos;tiles++;
 const g=r.mesh.geometry;assert([...g.attributes.position.array].every(Number.isFinite));g.dispose();
}
assert(slabs>225&&residual===0);
let sample;
for(let s=-260;s<280&&!sample;s+=6){
 const p=thunderSeat(s,-200),cx=Math.floor(p.x/TILE)*TILE,cz=Math.floor(p.z/TILE)*TILE;
 const a=thunderRockDescriptor({...p,cx,cz,ground:groundAtWalk,id:s,tileZ:4});if(a?.eligible)sample={root:a,cx,cz};
}
assert(sample);
const P=[],C=[],I=[];appendThunderglassFaultRock({P,C,I,ground:groundAtWalk,...sample});
for(let k=0;k<14;k++){
 const [x,y,z]=P.slice(k*3,k*3+3);
 assert(Math.abs(y-(groundAtWalk(x+sample.cx,z+sample.cz)-.32))<.00001);
}
console.log(JSON.stringify({tiles,slabs,residualOrangeFormations:residual,rootsOnSampledTriangles:true}));
