import assert from 'node:assert/strict';
import {buildCrownSteamField,crownSteamSources} from './arc-crown-steam-field.mjs';
import {crownSteamLandmark} from './arc-crown-steam-site.mjs';
const rows=crownSteamSources(),p=buildCrownSteamField(),a=p.status();
assert(rows.length===14&&rows.every(q=>q.y>480&&q.y<690&&q.plumeRise>85));
p.update(7);const b=p.status();
assert(b.sources===14&&b.layers===140&&b.highest>92&&b.first.y!==a.first.y);
assert(crownSteamLandmark.id==='arc-crown-steam-field');
console.log(JSON.stringify(b));p.dispose();
