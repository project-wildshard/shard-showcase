import {test} from 'node:test';
import assert from 'node:assert/strict';
import {strideTarget,uprightSupportHeight,inkpetalStride,stratosStride} from './gait.mjs';
import {rolledStride,rockerOffset,ankleRollAngle} from './tailored-boot-roll.mjs';
const f=[[-.072,-.038],[-.072,.011],[-.072,.089],[-.063,.143]];
test('tailored heel and toe roll remembers contact and stays continuous through transitions',()=>{
 for(const style of [stratosStride,inkpetalStride]){
  let prior=-.176,support=0,heelland=0,tipoff=0;
  for(let i=0;i<=4096;i++){
   const phase=2*Math.PI*i/4096,p=ankleRollAngle(phase,1,style.duty),off=rockerOffset(f,p),flat=f[0][0];
   assert(Math.abs(p-prior)<.002);prior=p;
   const y=Math.min(...f.map(([y,z])=>off.y+y*Math.cos(p)-z*Math.sin(p)));
   assert(Math.abs(y-flat)<1e-12);
   const base=strideTarget(phase,1,.97,.072,style),q=rolledStride(phase,1,.97,.072,style,f);
   assert(Math.abs(Math.min(...f.map(([y,z])=>q.y+y*Math.cos(p)-z*Math.sin(p)))-(base.y+flat))<1e-12);
   if(q.stance){support++;if(q.pitch<-.10)heelland++;if(q.pitch>.10)tipoff++;}
   if(i%16===0){
    const q0=n=>rolledStride(phase,n,.97,.072,style,f);
    const pelvis=uprightSupportHeight(phase,.97,.072,1,.018,style,q0);
    for(const j of [0,1]){
     const t=q0(j);
     assert(Math.hypot(t.lateral-.018,t.y-pelvis+.047*.97,t.z)<Math.hypot(.393*.97,.009)+Math.hypot(.394*.97,.004));
    }
   }
  }
  assert(support>2000&&heelland>100&&tipoff>100);
 }
});
