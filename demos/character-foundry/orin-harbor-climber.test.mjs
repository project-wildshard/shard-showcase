import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {HARBOR_CLIMBER as b,harborWidth,harborTorso,harborPelvis,harborArm,harborLeg,harborRings} from './orin-harbor-climber.mjs';
import {BODIES,CHARACTER_STYLES} from './appearance.mjs';
import {encodeLoadout,decodeLoadout} from './loadout.mjs';
import {gaitTransfer,soleHeight,strideTarget,uprightSupportHeight,solvePlantedLeg} from './gait.mjs';
const L=b.height/1.75;
test('Harbor is distinct from standard Orin and preserves the head and independently equipable kit',()=>{
 const {label,ensemble,boots,...a}=CHARACTER_STYLES.OrinHarbor;
 assert(b.height<BODIES.Orin.height-.04&&b.shoulder<BODIES.Orin.shoulder-.012);
 assert(a.body!==CHARACTER_STYLES.OrinChoir.body&&a.face===CHARACTER_STYLES.OrinChoir.face&&a.hair===CHARACTER_STYLES.OrinChoir.hair);
 const kit={body:ensemble,pants:'salt-marshal-pants-glenmark',boots};assert.deepEqual(decodeLoadout(encodeLoadout({...a,kit})),{...a,kit});
});
test('Torso-to-pelvis draft intersects at the shared section and lowers shoulder without moving wrist anchors',()=>{
 for(const x of [.047,.086,.133,.168])for(const h of [-.029,.004,.051])for(const z of [-.079,.057]){
  const y=h-.489,p=harborPelvis(new Vector3(),x,y,z,L);
  assert(Math.abs(p.x-x*harborWidth(h)-harborTorso(x,h,z,L)[0])<1e-12);
 }
 assert(harborTorso(.169,.29,-.075,L)[1]<-.022);
 assert.deepEqual(harborArm(.034,.021,1,1,1,L,false),[.034,.021]);
 const arm=harborArm(.034,.031,1,.41,1,L,false);assert(arm[1]>.033);
 const knee=harborLeg(new Vector3(.044,-.376*L,.055),1,L,false);
 assert(Math.abs(knee.z-.055)<.0003);
 assert(harborRings([[-.12*L,.067,.068,-.002,0]],1,L,false)[0][2]>.068);
});
test('Harbor soles remain flat and planted at target positions',()=>{
 const reach=b.legReach;
 for(const boot of [true,false])for(let i=0;i<128;i++){
  const p=i/128*2*Math.PI,w=.026*L*gaitTransfer(p),floor=soleHeight(boot);
  const H=uprightSupportHeight(p,L,floor,reach,w);
  for(const side of [0,1]){
   const t=strideTarget(p,side,L*reach,floor),x=(t.lateral-w)/reach,y=(t.y-H+.047*L)/reach,z=t.z/reach;
   const {thigh,shin,roll}=solvePlantedLeg(x,y,z,L),q=thigh+shin;
   const sy=-.393*L*Math.cos(thigh)-.009*Math.sin(thigh)-.394*L*Math.cos(q)-.004*Math.sin(q);
   const sz=-.393*L*Math.sin(thigh)+.009*Math.cos(thigh)-.394*L*Math.sin(q)+.004*Math.cos(q);
   assert(Math.hypot(-sy*Math.sin(roll)-x,sy*Math.cos(roll)-y,sz-z)<1e-8);
   if(t.stance)assert(t.y===floor&&t.pitch===0);
  }
 }
});
