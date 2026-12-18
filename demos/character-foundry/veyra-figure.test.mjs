import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fitNacreFigure,veyraBody} from './veyra-study.mjs';
import {gaitTransfer,soleHeight,strideTarget,uprightSupportHeight} from './gait.mjs';
test('Nacre shoulder and rib/hip shaping stays local, symmetric, and inside the rig envelope',()=>{
 const {height,legReach,shoulder}=veyraBody;
 assert.equal(height,1.731);assert.equal(legReach,1.025);
 assert(shoulder>.160&&shoulder<.175);
 for(const x of [.05,.12,.15])for(const y of [.06,.11,.20,.29,.315,.40,.45])for(const z of [-.078,-.035,.035,.078]){
  const a=fitNacreFigure(x,y,z),b=fitNacreFigure(-x,y,z);
  assert(a.every(Number.isFinite));assert(Math.max(...a.map(Math.abs))<.014);
  assert.equal(a[0],-b[0]);assert.equal(a[1],b[1]);assert.equal(a[2],b[2]);
  if(y>.44)assert(Math.max(...a.map(Math.abs))<.00001);
 }
});


test('Tall silhouette never moves planted ankles beyond their rig reach',()=>{
 const L=veyraBody.height/1.75,reach=veyraBody.legReach,floor=soleHeight(true);
 let low=Infinity,high=0;
 for(let i=0;i<240;i++){
  const p=2*Math.PI*i/240,w=.026*gaitTransfer(p)*L,H=uprightSupportHeight(p,L,floor,reach,w);
  low=Math.min(low,H);high=Math.max(high,H);
  for(const j of [0,1]){
   const t=strideTarget(p,j,L*reach,floor);
   const y=(H-floor-.047*L)/reach-(t.y-floor)/reach;
   const len=Math.hypot(y,(t.lateral-w)/reach,t.z/reach);
   assert(len<Math.hypot(.393*L,.009)+Math.hypot(.394*L,.004));
  }
 }
 assert(high-low>.006&&high-low<.024);
});

test('Longline Veyra alters upper and lower leg envelopes independently and is still a valid Frostline loadout',async()=>{
 const {veyraDuelistBody,veyraDuelistLegs,veyraBody}=await import('./veyra-study.mjs');
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 const {encodeLoadout,decodeLoadout}=await import('./loadout.mjs');
 const {label,ensemble,boots,...v}=CHARACTER_STYLES.VeyraDuelist;
 assert(veyraDuelistBody.height>veyraBody.height+.06&&veyraDuelistBody.shoulder>veyraBody.shoulder+.022);
 const rings=[[-.4,.043,.060,0,0],[-.3,.057,.070,0,0],[-.12,.084,.085,0,0],[.02,.092,.090,0,0]];
 const [thigh,shin]=veyraDuelistLegs(rings,rings);
 assert(thigh[2][1]>rings[2][1]&&thigh[0][1]<rings[0][1]&&shin[3][1]<rings[3][1]);
 for(const profile of [thigh,shin])for(const [i,row] of profile.entries())assert(row[0]===rings[i][0]&&row.every(Number.isFinite));
 const tryOn={...v,kit:{robe:ensemble,boots}};
 assert.deepEqual(decodeLoadout(encodeLoadout(tryOn)),tryOn);
});
