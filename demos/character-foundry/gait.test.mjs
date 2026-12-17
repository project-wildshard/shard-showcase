import {solvePlantedLeg} from "./gait.mjs";
import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {gaitTransfer,solveLeg,strideTarget,soleHeight,standHeight} from './gait.mjs';
test('soles maintain their target height and swing stays inside anatomical reach',()=>{
 for(const L of [.89,1,1.14])for(const boots of [false,true])for(let k=0;k<200;k++){
  const phase=k/200*2*Math.PI,floor=soleHeight(boots),pelvis=floor+(.803+.009*Math.cos(2*phase))*L;
  assert(Math.abs(standHeight(L,boots)-floor-(.047+.393+.394)*L)<1e-9);
  const ts=[strideTarget(phase,0,L,floor),strideTarget(phase,1,L,floor)];
  assert(ts.some(t=>t.stance),'there is always support');
  for(const t of ts){
   const y=t.y-pelvis+.047*L,{thigh:a,shin:b}=solveLeg(y,t.z,L),c=a+b;
   const ry=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(c)-.004*Math.sin(c);
   const rz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(c)+.004*Math.cos(c);
   assert(Math.hypot(ry-y,rz-t.z)<1e-6,'target inside reach');
   if(t.stance)assert.equal(t.y,floor);
  }
 }
});

test('lateral planted stance preserves the two independent sole targets',()=>{
 for(const L of [.938,1.,1.033])for(const x of [-.041,-.032,.025,.040])for(const z of [-.056,.071]){
  const y=-.775*L,{thigh,shin,roll}=solvePlantedLeg(x,y,z,L);
  const sy=-.393*L*Math.cos(thigh)-.009*Math.sin(thigh)-.394*L*Math.cos(thigh+shin)-.004*Math.sin(thigh+shin);
  const sz=-.393*L*Math.sin(thigh)+.009*Math.cos(thigh)-.394*L*Math.sin(thigh+shin)+.004*Math.cos(thigh+shin);
  assert(Math.abs(-sy*Math.sin(roll)-x)<.000001);
  assert(Math.abs(sy*Math.cos(roll)-y)<.000001);
  assert(Math.abs(sz-z)<.000001);
 }
});

test('walking transfers weight without dragging a grounded foot sideways',()=>{
 for(const L of [.89,1,1.14])for(let k=0;k<160;k++){
  const phase=k*2*Math.PI/160,floor=.072,pelvis=floor+(.803+.009*Math.cos(2*phase))*L,weight=.026*L*gaitTransfer(phase);
  for(const side of [0,1]){
   const t=strideTarget(phase,side,L,floor),y=t.y-pelvis+.047*L;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(t.lateral-weight,y,t.z,L);
   const ly=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const lz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.abs(weight-ly*Math.sin(roll)-t.lateral)<1e-6);
   assert(Math.abs(ly*Math.cos(roll)-y)<1e-6);
   assert(Math.abs(lz-t.z)<1e-6);
   if(t.stance)assert.equal(t.lateral,0);
  }
 }
});
