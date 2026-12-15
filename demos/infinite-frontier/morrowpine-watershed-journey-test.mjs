import {tarnSurveySeat,tarnSurveyorCanRecord,tarnSurveyorAllows} from './morrowpine-surveyor-field.mjs';
import assert from 'node:assert/strict';
import {makeWatershedJourney} from './morrowpine-watershed-journey.mjs';
import {morrowSpanSeat,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import {fallbankAt,MORROW_FALLBANK_LENGTH} from './morrowpine-fallbank-field.mjs';
import {headwaterTrailAt,HEADWATER_TRAIL_LENGTH} from './morrowpine-headwater-trail-field.mjs';
import {TARN_SURVEYOR} from './morrowpine-surveyor-field.mjs';
const q=makeWatershedJourney();
for(let s=-15;s<=morrowSpanLength+13;s+=5)q.advance(morrowSpanSeat(s),true);
assert.equal(q.state().phase,3);
for(let s=0;s<=MORROW_FALLBANK_LENGTH;s+=4)q.advance(fallbankAt(s),true);
assert.equal(q.state().phase,4);
for(let s=0;s<=HEADWATER_TRAIL_LENGTH;s+=4)q.advance(headwaterTrailAt(s),true);
assert.equal(q.state().phase,5);
const from=headwaterTrailAt(HEADWATER_TRAIL_LENGTH);
for(let k=0;k<=1;k+=.1)q.advance({x:from.x+(TARN_SURVEYOR.x-from.x)*k,z:from.z+(TARN_SURVEYOR.z-from.z)*k},true);
assert(q.takeReading(TARN_SURVEYOR));
const teleport=makeWatershedJourney();teleport.advance(morrowSpanSeat(-14),true);teleport.advance(TARN_SURVEYOR,true);assert(!teleport.takeReading(TARN_SURVEYOR)&&teleport.state().phase===0);
const airborne=makeWatershedJourney();airborne.advance(morrowSpanSeat(-14),true);airborne.advance(morrowSpanSeat(-15),false);assert.equal(airborne.state().phase,0);
console.log(JSON.stringify(q.state()));

// The north-east entry from the real full playtest points past a roof post.
// Go through the centre of the aisle before approaching the brass dial.
const actualTrailEnd={x:446856.681599817,z:68084.08641577346};
const aisle=tarnSurveySeat(0,5.6),dial=tarnSurveySeat(0,0),deck=212.59;
const ray=(a,b)=>Array.from({length:121},(_,i)=>({x:a.x+(b.x-a.x)*i/120,z:a.z+(b.z-a.z)*i/120,y:deck}));
const clear=p=>tarnSurveyorAllows(p,p.x,p.z,deck);
const direct=ray(actualTrailEnd,dial),around=[...ray(actualTrailEnd,aisle),...ray(aisle,dial)];
assert(direct.some(p=>!clear(p)&&!tarnSurveyorCanRecord(p,deck)));
for(const p of around){assert(clear(p),JSON.stringify(p));if(tarnSurveyorCanRecord(p,deck))break;}
assert(around.some(p=>clear(p)&&tarnSurveyorCanRecord(p,deck)));
