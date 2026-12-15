import assert from 'node:assert/strict';
import{hinterlandCedarSites,buildHinterlandCedars}from './frostglass-hinterland-cedars.mjs';
import{frostglassSeat,coldwaterAt}from './frostglass-inlet-field.mjs';
import{groundAtWalk}from './world.mjs';
const trees=hinterlandCedarSites(),m=buildHinterlandCedars();
assert(m.receipt.trees>=83&&m.receipt.groves===7&&m.receipt.draws===2&&m.receipt.cutSlopeAware);
for(const p of trees){
 const q=frostglassSeat(p.s,p.v),t=coldwaterAt(p.s,p.v);assert(p.y<groundAtWalk(q.x,q.z));
 assert(!t||t.d>=13);
}
assert(m.root.children.every(g=>g.geometry.attributes.position.array.every(Number.isFinite)));
m.dispose();console.log(trees.length);
