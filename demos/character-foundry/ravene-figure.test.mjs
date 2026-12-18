import test from 'node:test';
import assert from 'node:assert/strict';
import {RAVENE_BODY,raveneTorso,raveneThigh} from './ravene-figure.mjs';
test('Ravene construction eases into seamed neck and pelvis',()=>{
 assert(RAVENE_BODY.legReach>1.05);
 for(const h of [.00,.019,.098,.206,.31,.403,.489])for(const z of [-.07,0,.07]) {
  const d=raveneTorso(.15,h,z,true),m=raveneTorso(-.15,h,z,true);
  assert(d.every(Number.isFinite));assert(Math.abs(d[0]+m[0])<1e-9);
  if(h>=.489)assert(d.every(x=>Math.abs(x)<1e-6));
 }
 const point={x:.060,y:-.190,z:.034};raveneThigh(point,1,1);
 assert(point.x>.060);
 assert(point.z>.034);
});

import {TIDE_STRIDE} from './ravene-figure.mjs';
import {gaitTransfer,solvePlantedLeg,strideTarget,uprightSupportHeight} from './gait.mjs';

test('Black Tides pelvis follows the actual support targets without reaching beyond either leg',()=>{
 const L=1.778/1.76,reach=1.066,floor=.072,dmax=Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004);
 const count=256;let last;
 for(let j=0;j<=count;j++){
  const phase=2*Math.PI*j/count,shift=.0185*gaitTransfer(phase)*L;
  const h=uprightSupportHeight(phase,L,floor,reach,shift,TIDE_STRIDE);
  if(last!=null)assert.ok(Math.abs(h-last)<.003);
  last=h;
  for(let side=0;side<2;side++){
   const a=strideTarget(phase,side,L*reach,floor,TIDE_STRIDE);
   const x=(a.lateral-shift)/reach,y=(a.y-h+.047*L)/reach,z=a.z/reach;
   assert.ok(Math.hypot(x,y,z)<dmax-.001);
   assert.ok(Object.values(solvePlantedLeg(x,y,z,L)).every(Number.isFinite));
   if(a.stance)assert.equal(a.y,floor);
  }
 }
});
