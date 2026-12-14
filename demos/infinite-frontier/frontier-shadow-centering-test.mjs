import assert from 'node:assert/strict';
import {canFollowShadow,shadowSeat,russetLightStrength} from './frontier-shadow-centering.mjs';
import {weatherFor} from './frontier-weather.mjs';
let samples=0;
for(let x=72605;x<73491;x+=7)for(let z=47201;z<47803;z+=8){
 const y=38+x*.019+z*.008,q=shadowSeat(x,y,z);
 assert(canFollowShadow(x,z)&&Math.hypot(q.x-x,q.z-z)<=34&&Math.abs(q.y-y)<=14);
 samples++;
}
assert(!canFollowShadow(-285,-425)&&russetLightStrength(-285,-425)===0&&russetLightStrength(73044,47366)===1);
assert(weatherFor('Coralglass Dunes',{russet:true}).id==='russet'&&weatherFor('Coralglass Dunes').id==='dunes');
const p=weatherFor('Coralglass Dunes',{russet:true});
assert(['sky','horizon','sunrise','cloud','under','fog','water'].every(k=>/^#[0-9a-f]{6}$/.test(p[k]))&&Number.isFinite(p.cover+p.heat));
assert(weatherFor('Highfold Peaks',{blueHour:true}).id==='mountains-blue');
console.log(JSON.stringify({cameraSeats:samples,maximumShadowCenterOffsetMetres:34,namedWeatherRegime:'russet',originUnchanged:true}));
