import test from 'node:test';
import assert from 'node:assert/strict';
import {choirNeckline,choirNeckOwnership,draftChoirNeck,collarClearance} from './choir-neck.mjs';
import {choirShoulderFrame} from './choir-yoke.mjs';

const T=2*Math.PI,radius=(u,y)=>.064+.14*(.413-y)+.013*Math.max(0,-Math.cos((u-.5)*T));
const testTorso=(u,v,lift=0)=>{
 const angle=(u-.5)*T;
 return [(.16+lift)*Math.sin(angle),.052+.269*v,.015+(.112+lift)*Math.cos(angle)];
};
test('the same neckline keeps the throat open while covering the shoulders and rear below the stand',()=>{
 for(let i=0;i<96;i++){
  const u=i/96,a=(u-.5)*T,x=.15*Math.sin(a),z=.015+.15*Math.cos(a);
  const {foot,rise}=choirNeckline(u,1),inside=foot+.78*rise-.0033;
  assert(choirNeckOwnership(x,inside-.002,z,1,[1,0,0,0])>0);
  assert(choirNeckOwnership(x,inside+.002,z,1,[1,0,0,0])<0);
 }
 assert(choirNeckOwnership(.17,.37,.015,1,[.9,.1,0,0])>0);
 assert(choirNeckOwnership(0,.367,.084,1,[1,0,0,0])<0);
 assert(choirNeckOwnership(.29,.218,.015,1,[.1,.89,.01,0])>0);
 assert(choirNeckOwnership(.37,.076,.015,1,[0,0,.21,.79])<0);
});
test('an indexed neck envelope tracks exact sections, wraps at the nape, and adds zero ease where already clear',()=>{
 const samples=[],indices=[],m=84;
 for(let j=0;j<2;j++)for(let i=0;i<m;i++){
  const u=i/m,y=j?.444:.280,a=(u-.5)*T,r=radius(u,y);
  samples.push([r*Math.sin(a),y,.015+r*Math.cos(a)]);
 }
 for(let i=0;i<m;i++){
  const q=(i+1)%m;indices.push(i,q,i+m,q,q+m,i+m);
 }
 const profile=draftChoirNeck(samples,indices,null,null,0,0,1);
 for(let i=0;i<84;i++)for(const y of [.293,.341,.39,.413,.443]){
  const u=i/84,r=profile(u,y);
  assert(Math.abs(r-radius(u,y))<.00022);
  assert(Math.abs(r-profile(u+1,y))<1e-12);
  assert.equal(collarClearance(u,y,r+.007,profile,1),r+.007);
  assert.equal(collarClearance(u,y,r-.020,profile,0),r-.020);
 }
 const {yoke,standing}=choirShoulderFrame(1,testTorso,profile);
 for(let i=0;i<=84;i++){
  const u=i/84;
  const base=yoke(u,1),start=standing(u,0),tip=standing(u,1);
  assert(Math.hypot(...base.map((v,k)=>v-start[k]))<1e-8);
  assert(Math.hypot(tip[0],tip[2]-.015)>=profile(u,tip[1])+.0026);
 }
});

test('tailored wrist opening meets a physical cross-cut instead of a ragged rig-weight threshold',()=>{
 const weights=[0,.008,.57,.422],L=1;
 const f=y=>choirNeckOwnership(.31,.112,.023,L,weights,y);
 assert(f(-.208)>.0009);assert(Math.abs(f(-.209))<1e-10);assert(f(-.21)<-.0009);
});
