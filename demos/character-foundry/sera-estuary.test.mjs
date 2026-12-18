import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {ESTUARY_FRAME as b,estuarySection,estuaryCore,estuaryPelvis,estuaryRings} from './sera-estuary.mjs';
import {VALE_RUNNER} from './sera-vale-runner.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
import {solvePlantedLeg} from './gait.mjs';
import {stratosShaftPoint} from './stratos-riding.mjs';
test('Estuary has not inherited the compact runner build and preserves its Loomfall equipment',()=>{
 const {label,ensemble,boots,...a}=CHARACTER_STYLES.SeraEstuary;
 assert(b.height>VALE_RUNNER.height+.11&&b.legReach>VALE_RUNNER.legReach+.07);
 assert.equal(ensemble,'storm-lancer-loomfall');assert.equal(a.face,CHARACTER_STYLES.SeraLoomfall.face);
 const kit={robe:ensemble,boots};assert.deepEqual(decodeLoadout(encodeLoadout({...a,kit})),{...a,kit});
});
test('The lower join evaluates the same cross-section as the upper torso',()=>{
 const L=b.height/1.75;
 for(const h of [-.026,.020,.053])for(const x of [-.144,-.11,.082,.112])for(const z of [-.075,.079]){
  const p=estuaryPelvis(new Vector3(),x,h-.489,z,L);
  assert(Math.abs(p.x-x*estuarySection(h)-estuaryCore(x,h,z,L)[0])<1e-9);
 }
});
test('The longer femur and shorter shin preserve precise grounded ankle targets and shaft reach',()=>{
 const L=b.height/1.75,[a,b0]=b.legLengths;
 assert(a-b0>.025&&Math.abs(a+b0-.787)<1e-9);
 for(const x of [-.032,.027])for(const z of [-.113,-.016,.108])for(const y of [-.754*L,-.681*L]){
  const {thigh,shin,roll}=solvePlantedLeg(x,y,z,L,b.legLengths),q=thigh+shin;
  const v=-a*L*Math.cos(thigh)-.009*Math.sin(thigh)-b0*L*Math.cos(q)-.004*Math.sin(q);
  const f=-a*L*Math.sin(thigh)+.009*Math.cos(thigh)-b0*L*Math.sin(q)+.004*Math.cos(q);
  assert(Math.hypot(-v*Math.sin(roll)-x,v*Math.cos(roll)-y,f-z)<1e-8);
 }
 const shin=estuaryRings([[-.394*L,.033,.042,0,0],[-.245*L,.046,.055,0,0]],1,L,true);
 const shaft=stratosShaftPoint({shin,legLengths:b.legLengths},L,0,0);
 assert(Math.abs(shaft[1]+b0*L)<.0012);
});
