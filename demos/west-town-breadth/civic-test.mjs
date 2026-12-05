import assert from 'node:assert/strict';
import * as T from 'three';
import {furnishCivicCourt} from './civic.mjs';
const scene=new T.Scene(),a=furnishCivicCourt({scene});
const b=furnishCivicCourt({scene:new T.Scene()});
assert.deepEqual(a,b);
assert.ok(a.visualOnly);
assert.deepEqual(a.landmark,[-34,0]);
assert.equal(a.stalls.length,3);
assert.equal(a.boards,4);
assert.equal(a.trophyFramesUnchanged,12);
assert.ok(a.stalls.every(s=>s.canopyRuns===7&&s.pots>=8));
assert.equal(a.draws,3);
for(const f of a.dimensions){
 const [x,z]=f.anchor,[[x0,y0,z0],[x1,y1,z1]]=f.bounds;
 assert.ok(y0>=0&&y1<3.45);
 if(f.kind==='stall'){
  assert.ok(Math.max(Math.abs(x0-x),Math.abs(x1-x))<=f.originalFootprint[0]/2);
  assert.ok(Math.max(Math.abs(z0-z),Math.abs(z1-z))<=f.originalFootprint[1]/2);
 }else{
  assert.ok(Math.max(Math.abs(x0-x),Math.abs(x1-x))<=f.width/2);
  assert.ok(Math.max(Math.abs(z0-z),Math.abs(z1-z))<=.285);
 }
 // Preserve the central east–west walk and the obelisk footprint.
 assert.ok(z0>=5.6||z1<=-5.6);
 assert.ok(x0>=-16-40&&x1<=-16&&z0>=-20&&z1<=20);
}
for(const m of scene.children[0].children){
 assert.ok(m.geometry.attributes.position.array.every(Number.isFinite));
}
console.log(JSON.stringify(a));
