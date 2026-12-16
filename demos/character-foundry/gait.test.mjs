import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {solveLeg,strideTarget,soleHeight,standHeight} from './gait.mjs';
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
