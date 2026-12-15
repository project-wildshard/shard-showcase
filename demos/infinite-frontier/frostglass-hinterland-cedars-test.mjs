import assert from 'node:assert/strict';
import{hinterlandCedarSites,buildHinterlandCedars}from './frostglass-hinterland-cedars.mjs';
import{frostglassSeat,coldwaterAt}from './frostglass-inlet-field.mjs';
import{groundAtWalk}from './world.mjs';
const trees=hinterlandCedarSites(),m=buildHinterlandCedars();
assert(m.receipt.trees>=285&&m.receipt.scallopedCrown&&m.receipt.groves===13&&m.receipt.draws===2&&m.receipt.cutSlopeAware);
for(const p of trees){
 const q=frostglassSeat(p.s,p.v),t=coldwaterAt(p.s,p.v);assert(p.y<groundAtWalk(q.x,q.z));
 assert(!t||t.d>=13);
}
assert(m.root.children.every(g=>g.geometry.attributes.position.array.every(Number.isFinite)));
const vertices=m.root.children.reduce((t,g)=>t+g.geometry.attributes.position.count,0);
assert(vertices<240000);
m.dispose();console.log(JSON.stringify({trees:trees.length,vertices}));
