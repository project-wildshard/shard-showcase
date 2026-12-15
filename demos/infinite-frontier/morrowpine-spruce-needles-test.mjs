import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {makeMorrowSpruceRGBA} from './morrowpine-spruce-needles.mjs';
const a=makeMorrowSpruceRGBA(),b=makeMorrowSpruceRGBA(),h=x=>createHash('sha256').update(x).digest('hex');
assert.equal(a.size,256);assert.equal(h(a.pixels),h(b.pixels));assert.equal(a.needles,896);
assert(a.opaqueFraction>.29&&a.opaqueFraction<.39&&a.semiFraction>.07&&a.semiFraction<.15);
assert(a.pixels[3]===0&&a.pixels.at(-1)===0);
console.log(JSON.stringify({needles:a.needles,openFraction:1-a.opaqueFraction-a.semiFraction,opaqueFraction:a.opaqueFraction,sha256:h(a.pixels)}));
