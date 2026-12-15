import assert from 'node:assert/strict';
import {thunderGravelAmount,thunderGravel} from './thunderglass-ground-detail.mjs';
assert(thunderGravelAmount(.05,.24,97)>.9);
assert(thunderGravelAmount(.59,.18,90)===0);
assert(thunderGravelAmount(.09,.90,75)===0);
assert(thunderGravelAmount(.09,.37,266)===0);
assert(thunderGravel.includes('fwidth(faced)')&&thunderGravel.includes('roughnessFactor'));
console.log(JSON.stringify({near:thunderGravelAmount(.06,.22,92),far:thunderGravelAmount(.7,0,92),pixelFootprintFilter:true}));
