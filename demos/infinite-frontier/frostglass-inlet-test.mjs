import assert from 'node:assert/strict';
import {FROSTGLASS_MARK,FROST_STACKS,frostglassSeat,frostAxis,frostShoreSeat,frostglassZone} from './frostglass-inlet-field.mjs';
import {THUNDER_LOOKOUT_MARK} from './thunderglass-basin-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {continentalLandmarks} from './frontier-atlas-model.mjs';
const yAt=(s,v)=>{const p=frostglassSeat(s,v);return groundAtWalk(p.x,p.z);};
const flight=Math.hypot(THUNDER_LOOKOUT_MARK.x-FROSTGLASS_MARK.x,THUNDER_LOOKOUT_MARK.z-FROSTGLASS_MARK.z);
const inlets=[-2145,-1470,-710,-22,596,1390,2180].map(s=>yAt(s,frostAxis(s)-510));
const stacks=FROST_STACKS.map(q=>yAt(q.s,q.v+frostAxis(q.s)));
let lo=Infinity,hi=0,step=0,prev=null;
for(let s=-1130;s<630;s+=2){const p=frostShoreSeat(s),y=groundAtWalk(p.x,p.z);lo=Math.min(lo,y);hi=Math.max(hi,y);
 if(prev)step=Math.max(step,Math.abs(y-prev.y)/Math.hypot(p.x-prev.x,p.z-prev.z));prev={...p,y};}
console.log(JSON.stringify({plannedAtlasAirDistance:flight,shoreTrailMetres:1760,pathHeight:[lo,hi],maxGrade:step,wetBasinSampleHeights:inlets,stackHeights:stacks}));
assert(flight>18100&&flight<20000&&lo>30&&hi<60&&step<.09&&inlets.every(y=>y<WATER-8)&&Math.max(...stacks)>180&&stacks.filter(y=>y>WATER+64).length>=8);
assert(frostglassZone(FROSTGLASS_MARK.x,FROSTGLASS_MARK.z)>.95&&continentalLandmarks.some(p=>p.id===FROSTGLASS_MARK.id));
