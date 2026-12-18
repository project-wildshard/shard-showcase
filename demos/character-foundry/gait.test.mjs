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

test('Concert stride preserves continuous reach, a firm support phase, and default gait',async()=>{
 const {concertStride,uprightSupportHeight}=await import('./gait.mjs'),L=.99,floor=.072,reach=1.0;
 let grounded=0;
 for(let p=0;p<240;p++){
  const phase=p/240*Math.PI*2,w=.026*L*gaitTransfer(phase);
  const h=uprightSupportHeight(phase,L,floor,reach,w,concertStride);
  assert(h<floor+.845*L&&h>floor+.79*L);
  for(const side of [0,1]){
   const q=strideTarget(phase,side,L,floor,concertStride);
   if(q.stance){grounded++;assert.equal(q.y,floor);}
   const radius=Math.hypot(q.lateral-w,q.y-h+.047*L,q.z);
   assert(radius<Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004));
  }
 }
 assert(grounded>300&&grounded<320);
 assert.equal(strideTarget(0,1,L,floor).z,.124*L);
});

test('Moon Courier reaches both foot targets and transfers support smoothly',async()=>{
 const {inkpetalStride,uprightSupportHeight}=await import('./gait.mjs'),L=1.741/1.8,reach=1.044,floor=.072;
 let prior,steps=0;
 for(let k=0;k<=256;k++){
  const phase=k*2*Math.PI/256,w=.025*L*gaitTransfer(phase);
  const pelvis=uprightSupportHeight(phase,L,floor,reach,w,inkpetalStride);
  if(prior!==undefined)assert(Math.abs(pelvis-prior)<.005);
  prior=pelvis;
  for(const side of [0,1]){
   const t=strideTarget(phase,side,L*reach,floor,inkpetalStride);
   const x=(t.lateral-w)/reach,y=(t.y-pelvis+.047*L)/reach,z=t.z/reach;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(x,y,z,L);
   const ly=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const lz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.hypot(-ly*Math.sin(roll)-x,ly*Math.cos(roll)-y,lz-z)<1e-6);
   if(t.stance){steps++;assert.equal(t.y,floor);assert.equal(t.lateral,0);}
  }
 }
 assert(steps>300&&steps<311);
});

test('Night Heron patrol keeps Bram’s planted foot firm through the long step',async()=>{
 const {heronPatrolStride,uprightSupportHeight}=await import('./gait.mjs');
 const L=1.86/1.8,floor=.072;
 let last;
 for(let i=0;i<=240;i++){
  const phase=i*2*Math.PI/240,shift=.017*L*gaitTransfer(phase);
  const y=uprightSupportHeight(phase,L,floor,1,shift,heronPatrolStride);
  if(last!==undefined)assert(Math.abs(y-last)<.004);
  last=y;
  const results=[0,1].map(side=>strideTarget(phase,side,L,floor,heronPatrolStride));
  assert(results.some(t=>t.stance));
  for(const t of results){
   const dy=t.y-y+.047*L;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(t.lateral-shift,dy,t.z,L);
   const ly=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const lz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.hypot(shift-ly*Math.sin(roll)-t.lateral,ly*Math.cos(roll)-dy,lz-t.z)<1e-6);
   if(t.stance){assert.equal(t.y,floor);assert.equal(t.pitch,0);}
  }
 }
});

test('Dusk Courier’s quicker walk keeps a grounded support foot',async()=>{
 const {duskCourierStride,uprightSupportHeight}=await import('./gait.mjs');
 const {BODIES}=await import('./appearance.mjs'),L=BODIES.Liora.height/1.8,reach=BODIES.Liora.legReach??1;
 const floor=soleHeight(true);
 for(let i=0;i<256;i++){
  const phase=i*2*Math.PI/256,weight=.019*L*gaitTransfer(phase);
  const h=uprightSupportHeight(phase,L,floor,reach,weight,duskCourierStride);
  const contacts=[0,1].map(side=>strideTarget(phase,side,L*reach,floor,duskCourierStride));
  assert(contacts.some(t=>t.stance&&t.y===floor&&t.pitch===0));
  const max=Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004);
  for(const t of contacts)assert(Math.hypot(t.lateral-weight,t.y-h+.047*L,t.z)/reach<max-.001);
 }
});

test('Stratos step fits both planted and lifted feet with uninterrupted support',async()=>{
 const {stratosStride,uprightSupportHeight}=await import('./gait.mjs');
 const {BODIES}=await import('./appearance.mjs'),L=BODIES.Sera.height/1.8,reach=BODIES.Sera.legReach;
 const floor=soleHeight(true);
 let prior;
 for(let i=0;i<=256;i++){
  const phase=i*2*Math.PI/256,w=.023*L*gaitTransfer(phase);
  const h=uprightSupportHeight(phase,L,floor,reach,w,stratosStride);
  if(prior!==undefined)assert(Math.abs(h-prior)<.006);
  prior=h;
  const contacts=[0,1].map(s=>strideTarget(phase,s,L*reach,floor,stratosStride));
  assert(contacts.some(t=>t.stance&&t.y===floor));
  for(const t of contacts){
   const x=(t.lateral-w)/reach,y=(t.y-h+.047*L)/reach,z=t.z/reach;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(x,y,z,L);
   const sy=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const sz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.hypot(-sy*Math.sin(roll)-x,sy*Math.cos(roll)-y,sz-z)<1e-6);
  }
 }
});

test('Star Archivist steps settle against both foot targets without the default crouch',async()=>{
 const {meridianStride,uprightSupportHeight}=await import('./gait.mjs');
 const {BODIES}=await import('./appearance.mjs'),L=BODIES.Vesper.height/1.8,floor=soleHeight(true);
 const reach=BODIES.Vesper.legReach??1;
 let prior;
 for(let i=0;i<=240;i++){
  const phase=i*2*Math.PI/240,shift=.0175*L*gaitTransfer(phase);
  const y=uprightSupportHeight(phase,L,floor,reach,shift,meridianStride);
  if(prior!==undefined)assert(Math.abs(y-prior)<.004);
  prior=y;
  const targets=[0,1].map(side=>strideTarget(phase,side,L*reach,floor,meridianStride));
  assert(targets.some(t=>t.stance&&t.y===floor&&t.pitch===0));
  for(const t of targets){
   const x=(t.lateral-shift)/reach,y0=(t.y-y+.047*L)/reach,z=t.z/reach;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(x,y0,z,L);
   const ly=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const lz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.hypot(-ly*Math.sin(roll)-x,ly*Math.cos(roll)-y0,lz-z)<1e-6);
  }
 }
});

test('workwear stride keeps Orin and Bram planted without compressing the thigh',async()=>{
 const {workStride,uprightSupportHeight}=await import('./gait.mjs');
 const {BODIES}=await import('./appearance.mjs');
 for(const b of [BODIES.Orin,BODIES.Bram]){
  const L=b.height/1.8,reach=b.legReach??1,floor=soleHeight(true),cap=Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004);
  let last;
  for(let i=0;i<=256;i++){
   const phase=i*2*Math.PI/256,weight=.019*L*gaitTransfer(phase);
   const h=uprightSupportHeight(phase,L,floor,reach,weight,workStride);
   if(last!==undefined)assert(Math.abs(h-last)<.0035);
   last=h;
   const targets=[0,1].map(side=>strideTarget(phase,side,L*reach,floor,workStride));
   assert(targets.some(t=>t.stance&&t.y===floor&&t.pitch===0));
   for(const t of targets)assert(Math.hypot(t.lateral-weight,t.y-h+.047*L,t.z)/reach<cap-.001);
  }
 }
});
