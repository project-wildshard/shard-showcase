import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {VALE_RUNNER as b,valeWidth,valeTorso,valePelvis,valeLeg,valeRings} from './sera-vale-runner.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
import {seraLongRider} from './sera-athlete.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
import {gaitTransfer,soleHeight,strideTarget,uprightSupportHeight} from './gait.mjs';
const L=b.height/1.75;
test('Vale Runner is an independent adult build on the same Lark wardrobe',()=>{
 const base=CHARACTER_STYLES.SeraLongRider,{label,ensemble,boots,...a}=CHARACTER_STYLES.SeraValeRunner;
 assert.equal(ensemble,base.ensemble);assert.equal(boots,base.boots);
 assert.equal(a.face,base.face);assert.equal(a.hair,base.hair);assert.notEqual(a.body,base.body);
 assert(b.legReach<seraLongRider.legReach-.08&&b.waist>seraLongRider.waist+.016);
 const kit={robe:ensemble,boots};assert.deepEqual(decodeLoadout(encodeLoadout({...a,kit})),{...a,kit});
});
test('Vale Runner torso and pelvis agree at the transition and shoulder relief is smooth',()=>{
 for(const h of [-.018,.011,.043])for(const x of [.068,.110,.155])for(const z of [-.092,.040,.091]){
  const pelvis=valePelvis(new Vector3(x*b.hip/.155,h*L,.012+z*b.depth),x,h-.489,z,L);
  const target=x*valeWidth(h)+valeTorso(x,h,z,L)[0];
  assert(Math.abs(pelvis.x-target)<.0011);
 }
 assert(valeTorso(.165,.305,.04,L)[1]<-.022);
 for(let h=.02;h<.46;h+=.005){
  const p=valeTorso(.157,h,-.04,L),q=valeTorso(.157,h+.005,-.04,L);
  assert(p.every((x,i)=>Number.isFinite(x)&&Math.abs(x-q[i])<.003));
 }
});
test('Vale Runner narrows calf without resizing the ankle and keeps gait in reach',()=>{
 const calf=valeLeg(new Vector3(-.054,-.132*L,-.039),1,L,true);
 assert(Math.abs(calf.x)<.048&&calf.z>-.038);
 const boot=soleHeight(true);
 for(let i=0;i<100;i++){
  const p=i*2*Math.PI/100,w=.026*gaitTransfer(p)*L,reach=b.legReach;
  const H=uprightSupportHeight(p,L,boot,reach,w);
  for(const j of [0,1]){
   const t=strideTarget(p,j,L*reach,boot);
   const y=(H-boot-.047*L)/reach-(t.y-boot)/reach;
   assert(Math.hypot(y,(t.lateral-w)/reach,t.z/reach)<Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004));
  }
 }
 const g=valeRings([[-.394*L,.032,.041,.004,0]],1,L,true)[0];
 assert(Math.abs(g[1]-.032)<.0005);
});
