import assert from 'node:assert/strict';import test from 'node:test';
import {CATALOG,equip,fieldLoadout} from './catalog.mjs';
test('sleeveless and dressed Loomfall are both selectable without disturbing wrist gear',()=>{
 const item=id=>CATALOG.find(i=>i.id===id), sleeveless='storm-lancer-loomfall-sleeveless',stock='storm-lancer-loomfall',gloves='thornrunner-ash-fern-bracers';
 assert(item(sleeveless).variant&&item(stock).variant);
 assert.deepEqual(equip({robe:stock,gloves},item(sleeveless)),{robe:sleeveless,gloves});
 assert(!Object.values(fieldLoadout('storm-lancer')).includes(sleeveless));
});
