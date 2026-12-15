import assert from 'node:assert/strict';
import {buildColdwaterHeadlands,coldwaterHeadlandsClear,FROST_HEADLANDS} from './frostglass-coldwater-headlands.mjs';
import {coldwaterStep,COLDWATER_METRES,frostQuaySeat,frostQuayBend,frostglassSeat} from './frostglass-inlet-field.mjs';
import {FROST_SKIFF_COURSE} from './frostglass-inlet-skiff-route.mjs';
const mesh=buildColdwaterHeadlands();
for(let i=0;i<COLDWATER_METRES;i+=4){const p=coldwaterStep(i);assert(coldwaterHeadlandsClear(p.x,p.z));}
for(let u=-3;u<54;u+=.5){const p=frostQuaySeat(0,u,frostQuayBend(0,u));assert(coldwaterHeadlandsClear(p.x,p.z));}
for(let i=0;i<FROST_SKIFF_COURSE.length-1;i++){
 const a=FROST_SKIFF_COURSE[i],b=FROST_SKIFF_COURSE[i+1];for(let j=0;j<25;j++){
  const t=j/25;assert(coldwaterHeadlandsClear(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t));
 }
}
for(const r of FROST_HEADLANDS){const p=frostglassSeat(r.s,r.v);assert(!coldwaterHeadlandsClear(p.x,p.z));}
assert(mesh.receipt.triangles<6000&&mesh.receipt.draws===1&&mesh.receipt.mainHeads===2);
console.log(JSON.stringify(mesh.receipt));mesh.dispose();
