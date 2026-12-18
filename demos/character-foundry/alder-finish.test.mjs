import test from 'node:test';
import assert from 'node:assert/strict';
import {ALDER_SKIN_REGION,ALDER_ROUGHNESS,ALDER_EYE_FINISH} from './alder-finish.mjs';
import {FACES,CHARACTER_STYLES} from './appearance.mjs';

test('Vellum uses the same Alder form factors and does not change any character defaults',()=>{
 assert.deepEqual(FACES['Alder vellum'],FACES.Alder);
 assert.ok(Object.values(CHARACTER_STYLES).every(style=>style.face!=='Alder vellum'));
});
test('The optional finish contains regional roughness and a lid shadow but no synthetic catchlight',()=>{
 assert.match(ALDER_SKIN_REGION,/warmCheek/);
 assert.match(ALDER_ROUGHNESS,/softOil.*lip/s);
 assert.match(ALDER_EYE_FINISH,/faceUpper/);
 assert.match(ALDER_EYE_FINISH,/irisBody/);
 assert.doesNotMatch(ALDER_EYE_FINISH,/diffuseColor.rgb\s*\+=/);
});
