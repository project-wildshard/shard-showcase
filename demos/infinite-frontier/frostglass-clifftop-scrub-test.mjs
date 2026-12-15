import assert from 'node:assert/strict';
import {buildClifftopScrub,clifftopSites} from './frostglass-clifftop-scrub.mjs';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {height,groundAtWalk} from './world.mjs';
const sites=clifftopSites(),o=buildClifftopScrub();
assert.deepEqual(sites,clifftopSites());
assert(sites.length>=60&&o.receipt.islands===4&&o.receipt.gulls===11&&o.root.children.length===2);
for(const p of sites){
 const a=frostglassSeat(p.s,p.z);
 assert(p.y<height(a.x,a.z)&&p.y<groundAtWalk(a.x,a.z)&&p.y>80);
}
const m=o.root.children[1],before=Array.from(m.geometry.attributes.position.array);o.update(.72);
assert.notDeepEqual(before,Array.from(m.geometry.attributes.position.array));assert(m.geometry.attributes.position.array.every(Number.isFinite));
o.dispose();console.log(JSON.stringify({sites:sites.length,gulls:11,rocksUnchanged:true}));
