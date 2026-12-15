import assert from 'node:assert/strict';
import {glassCoilExpedition,makeGlassCoilTracker} from './glasscoil-expedition.mjs';
const t=makeGlassCoilTracker(),q=v=>({v,d:0});
assert(!t(q(91),'swimming',true)&&!t(q(185),'walking',true));
assert(!t(q(99),'swimming',true)&&!t(q(210),'walking',false));
assert(!t(q(182),'walking',true)&&!t(q(91),'swimming',true)&&t(q(160),'walking',true));
assert(!t(q(180),'walking',true));
for(const g of glassCoilExpedition.goals)assert(Math.hypot(g.mark.x,g.mark.z)>307000);
console.log(JSON.stringify({goals:2,swimRequiresFootingFirst:true,scope:'Glasscoil'}));
