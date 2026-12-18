import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {tuckShinRing} from './trouser-leg.mjs';
import {patrolLast,patrolShaft,patrolLeather,fitPatrolBoots,PATROL_SOLE} from './patrol-boots.mjs';

const bootLeg=L=>{
 const lower=new T.Group(),foot=new T.Group();foot.position.set(0,-.394*L,.004);lower.add(foot);
 return {lower,foot,shin:[[-.394*L,.033,.042,.004,0],[-.272*L,.038,.053,0,0],[-.126*L,.054,.071,-.003,0],[.014*L,.058,.055,.012,0]]};
};
const close=(left,right,eps=1e-7)=>left.every((a,i)=>Math.abs(a-right[i])<eps);

test('left and right patrol boots are anatomical lasts, not one straight block',()=>{
 for(let i=0;i<=64;i++){
  const u=i/64,[x,y,z]=patrolLast(u,.35,1);
  assert(close(patrolLast(1-u,.35,-1),[-x,y,z]));
 }
 const rim=Array.from({length:128},(_,k)=>patrolLast(k/128,0,1));
 assert.equal(PATROL_SOLE,-.072);
 assert(Math.max(...rim.map(q=>q[2]))<.151);
 assert(Math.max(...rim.map(q=>Math.abs(q[0])))<.052);
 assert(Math.abs(patrolLast(.5,0,-1)[0]-patrolLast(.5,0,1)[0])>.010);
});

test('continuous boot leather has only sole and upper cuff open, and retains both attachment rows under patrol motion',()=>{
 for(const [L,side] of [[.91,-1],[1.058,1]]){
  const leg=bootLeg(L),m=finish(0x23444b,'waxed'),a=patrolLeather(leg,L,side,m);
  const {geometry:g,columns:C,footRows:F,flexRows:G,shaftRows:S}=a;
  const arr=g.attributes.position.array,rest=Float32Array.from(arr),N=arr.length/3;
  const I=g.index.array,counts=new Map();
  for(let i=0;i<I.length;i+=3)for(let j=0;j<3;j++){
   const u=I[i+j],v=I[i+(j+1)%3],edge=Math.min(u,v)*N+Math.max(u,v);
   counts.set(edge,1+(counts.get(edge)??0));
  }
  assert([...counts.values()].every(n=>n<=2));
  assert.equal([...counts.values()].filter(n=>n===1).length,2*C);
  const read=(i)=>Array.from(arr.slice(3*i,3*i+3));
  for(const [pitch,roll] of [[-.43,-.11],[-.24,.10],[.23,.071],[.37,-.098],[0,0]]){
   leg.foot.rotation.set(pitch,0,roll);a.frame();
   assert([...arr,...g.attributes.normal.array].every(Number.isFinite));
   for(let k=0;k<C;k++){
    const u=k/C;
    assert(close(read(k),new T.Vector3(...patrolLast(u,0,side)).applyMatrix4(leg.foot.matrix).toArray()));
    assert(close(read((F+G+S)*C+k),patrolShaft(u,1,L,leg.shin,side)));
    for(let n=F;n<F+G;n++)assert(read((n+1)*C+k)[1]-read(n*C+k)[1]>.0002,`pitch=${pitch} n=${n} k=${k} a=${read(n*C+k)} b=${read((n+1)*C+k)}`);
   }
   if(pitch)assert(read((F+G/2)*C+C/2).some((x,j)=>Math.abs(x-rest[3*((F+G/2)*C+C/2)+j])>.0003));
  }
  assert.deepEqual(arr,rest);
  assert.deepEqual(g.attributes.wardrobeRest.array,rest);
 }
});

test('both boots keep welt, toe facing, single guard and turned collar structurally separate',()=>{
 const L=1.058,legs=[bootLeg(L),bootLeg(L)],clothFrames=[];
 fitPatrolBoots({legs,L,clothFrames},{
  surface(p,m,fn){const g=new T.Group();p.add(g);for(let u=0;u<=1;u+=.05)for(const v of [0,.3,.6,1])assert(fn(u,v).every(Number.isFinite));return g;},
  strip(p,m,line,r){assert(r<.0013);assert(line.every(p=>p.every(Number.isFinite)));},
  ball(){}
 });
 assert.equal(clothFrames.length,2);
 for(const l of legs){
  assert.equal(l.lower.children.filter(x=>x.name.includes('shin guard')).length,1);
  assert.equal(l.lower.children.filter(x=>x.name.includes('collar turnback')).length,1);
  assert.equal(l.foot.children.filter(x=>x.name.includes('closed soles')).length,1);
 }
});

test('Bram trouser tapers underneath the patrol shaft without changing other boot loadouts',()=>{
 const L=1.058,side=1,leg=bootLeg(L);
 for(let i=0;i<64;i++){
  const u=i/64,a=(u-.5)*2*Math.PI;
  for(const v of [.035,.25,.50,.75,.93,.98]){
   const [x,y,z]=patrolShaft(u,v,L,leg.shin,side),[rx,rz,d,c]=ringAt(leg.shin,y);
   const tailored=[rx+.0047,rz+.006,d,c];
   const [wx,wz,wd,wc]=tuckShinRing(leg.shin,y,L,'heron-patrol-boots',tailored);
   assert(Math.hypot(x-c,z-d)-Math.hypot(wx*Math.sin(a)+wc-c,wz*Math.cos(a)+wd-d)>.00012);
   assert.deepEqual(tuckShinRing(leg.shin,y,L,'storm-lancer-boots-2',tailored),tailored);
  }
 }
});
