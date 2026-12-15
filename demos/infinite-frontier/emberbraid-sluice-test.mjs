import {makeBrushedDialRGBA} from './emberbraid-brushed-dial.mjs';
import assert from 'node:assert/strict';
import {gaugeSeat,gaugeCanRead,gaugeClear,EMBER_GAUGE_RECORDED,gaugeApproachEntry,gaugePosts} from './emberbraid-gauge-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {makeExpeditionLedger} from './frontier-expeditions.mjs';
import {buildEmberSluiceGauge} from './emberbraid-sluice-gauge.mjs';
const then=gaugeSeat(0,1.4),start=gaugeApproachEntry(),y=groundAtWalk(then.x,then.z);
assert(Math.hypot(then.x-start.x,then.z-start.z)>24&&y>WATER+7);
assert(gaugeCanRead({...then,y},y)&&!gaugeCanRead({...start,y},y)&&!gaugeCanRead({...then,y:y+8},y));
assert(gaugeClear({y},then.x,then.z));
for(const a of gaugePosts){
 const p=gaugeSeat(...a);
 assert(!gaugeClear({y},p.x,p.z));
}
const j=makeExpeditionLedger();assert(j.complete(EMBER_GAUGE_RECORDED)&&!j.complete(EMBER_GAUGE_RECORDED));
assert(makeExpeditionLedger(j.serial()).state().completed.includes(EMBER_GAUGE_RECORDED));
const q=buildEmberSluiceGauge();assert(q.receipt.dialTicks===52&&q.receipt.canopyFaces>1200&&q.receipt.draws<=11&&q.receipt.brushedFace);
const texture=makeBrushedDialRGBA();assert(texture.pixels.length===384*384*4);
const angle=q.needleAngle();q.record(true);
for(let i=0;i<38;i++)q.tick(.043);
assert(angle>.60&&q.needleAngle()<-1.01);
console.log(JSON.stringify({...q.receipt,needleMoves:true,approachMetres:Math.hypot(then.x-start.x,then.z-start.z),saved:true}));q.dispose();
