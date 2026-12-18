import * as T from 'three';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stratosFootPoint,stratosShaftPoint,fitStratosBoots} from './stratos-riding.mjs';
import {seraAthlete,dancerLegRings} from './sera-athlete.mjs';
import {soleHeight,strideTarget} from './gait.mjs';
const r=(y,x,z,d=0,c=0)=>[y,x,z,d,c];
const L=seraAthlete.height/1.8;
const marker=[r(-.394*L,.033,.042,.004),r(-.272*L,.038,.053,0),r(-.126*L,.054,.071,-.003),r(.014*L,.054,.055,.012)];
const [_,shin]=dancerLegRings([r(-.407*L,.050,.057),r(-.306*L,.071,.071),r(-.120*L,.088,.088),r(.020*L,.095,.091)],marker,L);
test('stratos uses a slim shank, defined toe volume and a stable sole under a planted stride',()=>{
 const leg={shin};
 for(let i=0;i<=28;i++)for(let k=0;k<=28;k++){
  const u=i/28,v=k/28,a=stratosShaftPoint(leg,L,u,v),f=stratosFootPoint(1,u,v),mirror=stratosFootPoint(-1,1-u,v);
  assert(a.every(Number.isFinite)&&f.every(Number.isFinite));
  assert(Math.abs(f[0]+mirror[0])<1e-9);
  assert(Math.abs(f[2]-mirror[2])<1e-9);
 }
 assert(Math.abs(stratosShaftPoint(leg,L,.75,.97)[0])<.065);
 const toe=stratosFootPoint(1,.5,0),heel=stratosFootPoint(1,0,0);
 assert(toe[2]>.125&&toe[1]>heel[1]);
 assert.equal(strideTarget(.2,1,L,soleHeight(true)).y,.072);
});
test('both leather ankle gussets deform with the existing boot and shin transforms',()=>{
 const legs=Array.from({length:2},()=>{const lower=new T.Group(),foot=new T.Group();lower.add(foot);foot.position.set(0,-.394*L,.004);foot.scale.setScalar(1/seraAthlete.legReach);return {lower,foot,shin};});
 const frames=[];
 const surface=(parent,m,fn)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...fn(0,0),...fn(.5,0),...fn(.5,.5)],3));const mesh=new T.Mesh(g,m);parent.add(mesh);return mesh;};
 fitStratosBoots({legs,L,clothFrames:frames},{surface,strip(){},ball(){}});
 assert.equal(frames.length,2);
 for(const [i,l]of legs.entries()){
  const wrap=l.lower.getObjectByName('flexing ankle gusset');assert(wrap);
  const p=wrap.geometry.attributes.position,rest=Float32Array.from(p.array);
  l.foot.rotation.x=.24;frames[i]();
  assert(p.array.every(Number.isFinite));
  assert(p.array.some((x,k)=>Math.abs(x-rest[k])>.004));
  // Upper rim follows the boot shank unchanged when its toe flexes.
  for(let k=p.array.length-47*3;k<p.array.length;k++)assert(Math.abs(p.array[k]-rest[k])<1e-6);
 }
});
