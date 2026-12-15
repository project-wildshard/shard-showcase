import {weatherFor} from './frontier-weather.mjs';
import assert from 'node:assert/strict';
import {thunderSeat,thunderTrackSeat,THUNDER_MARK,thunderglassZone} from './thunderglass-basin-field.mjs';
import {EMBER_CHALK_MARK} from './emberbraid-fan-field.mjs';
import {groundAtWalk} from './world.mjs';
import {continentalLandmarks} from './frontier-atlas-model.mjs';
const metres=Math.hypot(THUNDER_MARK.x-EMBER_CHALK_MARK.x,THUNDER_MARK.z-EMBER_CHALK_MARK.z);
let min=Infinity,max=0,grade=0,prev=null,bottom=Infinity,peak=0;
for(let s=-1270;s<=690;s+=2){
 const a=thunderTrackSeat(s),h=groundAtWalk(a.x,a.z);
 min=Math.min(min,h);max=Math.max(max,h);
 if(prev)grade=Math.max(grade,Math.abs(h-prev.h)/Math.hypot(a.x-prev.x,a.z-prev.z));
 prev={...a,h};
}
for(let s=-2150;s<2150;s+=78)for(let v=-210;v<=1380;v+=65){const p=thunderSeat(s,v),y=groundAtWalk(p.x,p.z);bottom=Math.min(bottom,y);peak=Math.max(peak,y);}
console.log(JSON.stringify({namedAtlasFlightMetres:metres,trailLength:1960,min,max,maxGrade:grade,basinFloor:bottom,peak,relief:peak-bottom}));
assert(metres>13500&&metres<15500&&min>99&&max<143&&grade<.11&&peak>403&&peak-bottom>360);
assert(thunderglassZone(THUNDER_MARK.x,THUNDER_MARK.z)>.95&&continentalLandmarks.some(p=>p.id===THUNDER_MARK.id));

assert(weatherFor('Thunderglass Basin').id==='thunderglass'&&weatherFor('Thunderglass Basin',{blueHour:true}).id==='thunderglass-blue'&&weatherFor('Emberbraid Fan').id==='ember');
