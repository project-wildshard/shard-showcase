import test from 'node:test';import assert from 'node:assert/strict';
import {AURORA,SLIPSTREAM,slipstreamLast,slipstreamShaft,seatAuroraWaist,tuckAuroraAnkle,slipContact} from './liora-auroraline.mjs';
import {CATALOG,equip} from './catalog.mjs';
import {BODIES} from './appearance.mjs';
import {ringAt} from './garment-cuff.mjs';
const lookup=id=>CATALOG.find(x=>x.id===id);
test('Auroraline trousers and Slipstream boots equip separately and preserve Bowfield jacket',()=>{
 const body=lookup('thornrunner-body-bowfield'),pants=lookup(AURORA),boots=lookup(SLIPSTREAM);
 assert.equal(pants.slot,'pants');assert.equal(boots.slot,'boots');
 assert.deepEqual(equip(equip(equip({},body),pants),boots),{body:body.id,pants:pants.id,boots:boots.id});
 assert.deepEqual(seatAuroraWaist([.138,.028,-.09],-.58,1,null),[.138,.028,-.09]);
 assert(seatAuroraWaist([.138,.028,-.09],-.501,1,body.id)[1]<.028);
});
test('Slipstream has a continuous last and shaft; under-cuff trouser does not escape the derived boot radius',()=>{
 for(const b of [BODIES.Liora,BODIES.Sera]){
  const L=b.height/1.8,rings=[[-.394*L,.033,.042,.004,0],[-.272*L,.038,.053,0,0],[-.126*L,.054,.071,-.003,0],[.014*L,b.leg*.57,.055,.012,0]];
  for(const v of [0,.2,.4,.6,.8,1])for(const side of [-1,1]){
   const last=slipstreamLast(0,v,side),f=slipstreamLast(1,v,side);
   assert(f.every(Number.isFinite));assert(Math.hypot(...last.map((x,i)=>x-f[i]))<1e-8);
   const a=slipstreamShaft(0,v,L,rings,side),z=slipstreamShaft(1,v,L,rings,side);
   assert(Math.hypot(...a.map((x,i)=>x-z[i]))<1e-8);
   const k=slipstreamShaft(.74,v,L,rings,side),y=k[1];
   if(y<-.26*L){
    const [rx,rz,cz,cx]=ringAt(rings,y),[px,_,pz]=tuckAuroraAnkle([.072,y,.090],rings,L);
    assert(Math.hypot((px-cx)/(rx+.003),(pz-cz)/(rz+.003))<1.002);
   }
  }
 }
});
test('Measured Slipstream mouth uses the native trouser section and not nominal boot template radius',()=>{
 const bind=[],tri=[];
 for(let i=0;i<24;i++){
  const a=i*2*Math.PI/24,inner=.032*Math.sin(a)+.004,depth=.045*Math.cos(a)-.009;
  bind.push({h:0,points:[null,null,{x:inner,y:-.385,z:depth}]},{h:0,points:[null,null,{x:inner,y:-.180,z:depth}]});
  const n=(2*i+2)%48;tri.push(2*i,n,2*i+1,2*i+1,n,n+1);
 }
 const measured=slipContact(bind,tri,1,0);
 assert.equal(measured.length,9);assert.equal(slipContact(bind,tri,1,1).length,0);
 for(const [y,rx,rz,cz,cx] of measured){
  assert(Math.abs(rx-.032)<1e-6&&Math.abs(rz-.045)<1e-6);
  assert(Math.abs(cx-.004)<1e-6&&Math.abs(cz+.009)<1e-6&&y<-.185);
 }
});
