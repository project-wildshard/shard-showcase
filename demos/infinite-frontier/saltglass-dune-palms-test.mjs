import assert from 'node:assert/strict';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {saltglassPalmSites,buildSaltglassDunePalms,saltglassPalmsClear} from './saltglass-dune-palms.mjs';
const sites=saltglassPalmSites(),art=buildSaltglassDunePalms();
assert(sites.length===64&&sites.every(t=>t.h>=8&&t.h<=20&&Number.isFinite(t.y)));
assert(art.receipt.frondLeaflets===13824&&art.root.children.length===1);
for(let u=342;u<515;u+=.5){const p=saltglassSeat(u,-620);assert(saltglassPalmsClear(p.x,p.z));}
for(const q of sites)assert(!saltglassPalmsClear(q.x,q.z));
console.log(JSON.stringify({...art.receipt,keepSkiffFootRouteClear:true}));
art.dispose();
