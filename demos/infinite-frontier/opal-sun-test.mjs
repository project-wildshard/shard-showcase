import assert from 'node:assert/strict';
import {weatherFor} from './frontier-weather.mjs';
import {opalVistaEntry,opalZone,opalWaterAt,opalSeat} from './opal-terraces.mjs';
import {groundAtWalk} from './world.mjs';
const a=opalVistaEntry(),p=opalSeat(-1330,-4000),h=groundAtWalk(a.x,a.z);
assert(opalZone(a.x,a.z)>.92&&!opalWaterAt(a.x,a.z)&&h>169&&opalZone(p.x,p.z)===0);
assert(weatherFor('Opal Terraces',{opalSun:true}).id==='opalSun'&&weatherFor('Kestrel Gates',{kestrelDawn:true}).id==='kestrelDawn');
console.log({lookoutElevation:h});
