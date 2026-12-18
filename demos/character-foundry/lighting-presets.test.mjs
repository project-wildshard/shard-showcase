import test from 'node:test';import assert from 'node:assert/strict';
import {LIGHT_PRESETS} from './lighting-presets.mjs';
test('look comparisons use different directions and bounded tone mapping',()=>{
 const variants=Object.values(LIGHT_PRESETS);assert.equal(variants.length,4);
 assert.equal(new Set(variants.map(p=>p.key.slice(2).join(','))).size,variants.length);
 assert(variants.every(p=>p.exposure>.9&&p.exposure<1.15&&p.key[1]>1&&p.env>0&&p.env<=1));
});
