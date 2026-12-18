import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {BREAKWATER_FRAME as b,breakwaterRise,breakwaterWidth,breakwaterTorso,breakwaterPelvis,breakwaterLeg} from './sera-breakwater-frame.mjs';
import {VALE_RUNNER} from './sera-vale-runner.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
const L=b.height/1.75;
test('Breakwater uses a separate torso draft and preserves the existing Sera identity/loadout contract',()=>{
 const {label,ensemble,boots,...a}=CHARACTER_STYLES.SeraBreakwater;
 assert(b.height>VALE_RUNNER.height+.03&&b.legReach<VALE_RUNNER.legReach-.018);
 assert.equal(a.face,CHARACTER_STYLES.SeraValeRunner.face);
 const kit={body:ensemble,pants:'thornrunner-pants-ashvale',boots};
 assert.deepEqual(decodeLoadout(encodeLoadout({...a,kit})),{...a,kit});
});
test('The torso lengthens above an identical pelvic seam and carries neck and shoulder anchors',()=>{
 assert.equal(breakwaterRise(.012,L),0);
 assert(breakwaterRise(.255,L)>.022&&breakwaterRise(.489,L)>.034);
 assert.equal(breakwaterRise(.389,L),breakwaterRise(.489,L));
 for(const h of [-.028,.015,.049])for(const x of [-.124,.070,.131])for(const z of [-.075,.046]){
  const p=breakwaterPelvis(new Vector3(),x,h-.489,z,L);
  const c=breakwaterTorso(x,h,z,L);
  assert(Math.abs(p.x-x*breakwaterWidth(h)-c[0])<1e-12);
 }
 assert(breakwaterTorso(.086,.260,-.073,L)[2]<-.007);
});
test('The wider thigh remains local and the knee taper does not enlarge the lower-leg outline',()=>{
 const thigh = breakwaterLeg(new Vector3(.062,-.149*L,.067),1,L,false);
 const calf = breakwaterLeg(new Vector3(-.055,-.14*L,-.043),1,L,true);
 assert(thigh.x>.066&&thigh.z>.072);
 assert(Math.abs(calf.x)<.051&&calf.z>-.040);
});
