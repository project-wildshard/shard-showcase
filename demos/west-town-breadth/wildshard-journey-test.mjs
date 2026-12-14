import assert from 'node:assert/strict';
import {resolveWildshardWorkingDistricts} from './wildshard-working-district-presets.mjs';
import {resolveShardbreakRidgePreset} from './shardbreak-ridge-preset.mjs';
const out=resolveShardbreakRidgePreset(resolveWildshardWorkingDistricts('?preset=wildshard-journey&watercourt-play&arrival-play'));
for(const flag of ['wildshard-through-town-play','west-to-shardbreak-prologue','guild-joined-shopfronts','cross-zone-west-shadows',
 'civic-beacon-stonework','east-coppice-leaf-structure','shardbreak-portal-finish','shardbreak-spillway-pools','east-gate-rain-sills'])
 assert(out.has(flag),flag);
assert.equal(out.get('preset'),'shardbreak-ridge');assert(!out.has('watercourt-play')&&!out.has('arrival-play'));
assert(!resolveWildshardWorkingDistricts('?preset=wildshard-coppice-leaves').has('wildshard-through-town-play'));
console.log('Newest authored route and original keyboard control are combined without enabling other gameplay previews.');
