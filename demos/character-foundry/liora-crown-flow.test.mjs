import assert from 'node:assert/strict';import test from 'node:test';import*as T from 'three';
import{crownPart,crownFlowField,sculptCrown,continuousCrossfall}from'./liora-crown-flow.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
function skull(u,v,lift=0){
 const a=tau*u,b=-.33+v*1.9,dx=Math.sin(a)*Math.cos(b),dy=Math.sin(b),dz=Math.cos(a)*Math.cos(b);
 return V((.076+lift)*dx,.039+(.087+lift)*dy,(.078+lift)*dz);
}
function scalp(){
 const p=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++)p.push(...skull(i/64,j/40).toArray());
 return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
}
test('crown has an oblique geometric part and no positional jump across the longitude seam',()=>{
 assert(Math.abs(crownPart(.14)-crownPart(.72))>.045);
 for(const v of [.18,.32,.54,.72]){
  const u=crownPart(v),pc=crownFlowField(u,v).relief,pl=crownFlowField(u-.054,v).relief,pr=crownFlowField(u+.057,v).relief;
  assert(pl-pc>.002&&pr-pc>.0019);
  assert(Math.abs(crownFlowField(0,v).relief-crownFlowField(1,v).relief)<1e-8);
 }
 const base=scalp(),a=Float32Array.from(base.attributes.position.array),{g,locate}=sculptCrown(base);
 assert.deepEqual(base.attributes.position.array,a);assert(g.attributes.position.count>10000);
 assert(locate(.04,.39).distanceTo(locate(1.04,.39))<1e-8);
 assert(locate(.12,.34).distanceTo(locate(.12,.34,.001))>.00095);
});
test('free fall shares the laid scalp exit tangent and closes across front/back',()=>{
 const outer=continuousCrossfall(skull,.32),eps=.000125,at=outer.at(.28);
 const before=at.clone().sub(outer.at(.28-eps)),after=outer.at(.28+eps).sub(at);
 assert(before.angleTo(after)<.038);
 assert(Math.abs(before.length()-after.length())/before.length()<.09);
 for(const t of [0,.12,.28,.42,.65,.82,1]){
  assert(continuousCrossfall(skull,0).at(t).distanceTo(continuousCrossfall(skull,1).at(t))<1e-8);
 }
 const A=continuousCrossfall(skull,.25),B=continuousCrossfall(skull,.75);
 assert(A.at(.6).distanceTo(B.at(.6))>.0025);
 assert(A.at(1).distanceTo(B.at(1))<1e-9);
});
