import assert from 'node:assert/strict';import test from 'node:test';import*as T from 'three';
import{addHearthTuck,hearthHeight}from'./liora-hearth-tuck.mjs';
function scalp(){
 const p=[],uv=[],idx=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const u=i/64,v=j/40,a=2*Math.PI*u,b=-.36+v*1.93;
  p.push(.075*Math.sin(a)*Math.cos(b),.040+.087*Math.sin(b),.081*Math.cos(a)*Math.cos(b));
  uv.push(u,v);if(i&&j){const q=j*65+i;idx.push(q-66,q-65,q-1,q-65,q,q-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);g.computeVertexNormals();return g;
}
test('Hearth Tuck is a rooted half-up with distinctly staggered jaw-clear lower tips',()=>{
 const head=new T.Group(),cap=scalp(),old=Float32Array.from(cap.attributes.position.array);
 const h=addHearthTuck(head,cap);assert.equal(h.name,'Liora hearth tuck');
 assert.deepEqual(cap.attributes.position.array,old);
 assert(h.children.every(c=>c.geometry.attributes.position.array.every(Number.isFinite)));assert(h.getObjectByName('matte woven binding'));assert(h.getObjectByName('short folded upper fall 1'));
 const {anchors}=head.userData.hearthTuck;assert.equal(anchors.length,7);
 const unique=new Set();
 for(const {root,tip} of anchors){
  assert(tip[1]<-.105&&tip[1]>-.30);assert(tip[2]<-.084);
  assert(Math.hypot(...tip.map((v,j)=>v-root[j]))<.29);
  unique.add(tip[1].toFixed(2));
 }
 assert(unique.size>=4);for(let j=0;j<30;j++)assert(Math.abs(hearthHeight(0,j/30)-hearthHeight(1,j/30))<1e-9);
});
test('groom roots and binding remain pinned across sixteen full stride samples',()=>{
 const head=new T.Group(),h=addHearthTuck(head,scalp());
 const crown=h.children[0].geometry.attributes.position.array,old=Float32Array.from(crown),lower=h.getObjectByName('hearth feathered end 1').geometry.attributes.position.array,first=Float32Array.from(lower),tie=h.getObjectByName('matte woven binding').position.clone();
 let moved=0;
 for(let i=0;i<16;i++){
  head.userData.fitGroom(i*Math.PI/8,true);
  assert.deepEqual(old,crown);assert.deepEqual(tie,h.getObjectByName('matte woven binding').position);
  for(let j=0;j<lower.length;j++){
   const d=Math.abs(lower[j]-first[j]);moved=Math.max(moved,d);assert(d<.009);
   if(j<57)assert.equal(d,0);
  }
 }
 assert(moved>.003);
});
