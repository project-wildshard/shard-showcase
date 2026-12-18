import test from 'node:test';import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {CROSSWIND_RISE,CROSSWIND_STRIDE,SERA_CROSSWIND,crosswindCalf,crosswindRings,crosswindSpine,crosswindTorso} from './sera-crosswind.mjs';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
import {gaitTransfer,soleHeight,solvePlantedLeg,strideTarget,uprightSupportHeight} from './gait.mjs';
const L=SERA_CROSSWIND.height/1.8,R=SERA_CROSSWIND.legReach;
test('Crosswind is a separately selectable body with common clothes and Sera identity',()=>{
 const {label,ensemble,boots,...style}=CHARACTER_STYLES.SeraCrosswind,gear={...style,kit:{robe:ensemble,boots}};
 assert.deepEqual(decodeLoadout(encodeLoadout(gear)),gear);
 assert.equal(style.face,'Lark');assert.equal(style.body,'SeraCrosswind');
 assert(SERA_CROSSWIND.shoulder>BODIES.SeraLongRider.shoulder+.015);
 assert(CROSSWIND_RISE<-.013);
 const a=crosswindTorso(.165,.321,.035,L),b=crosswindTorso(-.165,.321,.035,L);
 assert.deepEqual(a,[-b[0],b[1],b[2]]);
 assert(a[0]>.007&&a[1]<-.024);
 assert.equal(crosswindCalf(new Vector3(.044,-.394*L,.014),1,L).x,.044);
 assert(crosswindCalf(new Vector3(.052,-.248*L,.014),1,L).x<.044);
 const rings=[[-.391,.042,.046,0,0],[-.217,.055,.057,0,0],[.012,.059,.060,0,0]];
 assert.equal(rings[0],crosswindRings(rings,L)[0]);
 assert(crosswindRings(rings,L)[1][1]<rings[1][1]);
 assert(Math.abs(crosswindSpine(0,false,1)[2])<.015);
});
test('Crosswind solves both live boot centers continuously and preserves a planted sole',()=>{
 const floor=soleHeight(true);
 let prior;
 for(let i=0;i<=256;i++){
  const p=i*2*Math.PI/256,w=.016*L*gaitTransfer(p),H=uprightSupportHeight(p,L,floor,R,w,CROSSWIND_STRIDE);
  if(prior!==undefined)assert(Math.abs(H-prior)<.006);
  prior=H;
  const both=[0,1].map(j=>strideTarget(p,j,L*R,floor,CROSSWIND_STRIDE));
  assert(both.some(t=>t.stance&&t.y===floor&&t.pitch===0));
  for(const t of both){
   const x=(t.lateral-w)/R,y=(t.y-H+.047*L)/R,z=t.z/R;
   const {thigh:a,shin:b,roll}=solvePlantedLeg(x,y,z,L);
   const sy=-.393*L*Math.cos(a)-.009*Math.sin(a)-.394*L*Math.cos(a+b)-.004*Math.sin(a+b);
   const sz=-.393*L*Math.sin(a)+.009*Math.cos(a)-.394*L*Math.sin(a+b)+.004*Math.cos(a+b);
   assert(Math.hypot(-sy*Math.sin(roll)-x,sy*Math.cos(roll)-y,sz-z)<1e-6);
  }
 }
});
