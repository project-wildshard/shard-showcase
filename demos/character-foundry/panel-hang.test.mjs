import * as T from 'three';
import test from 'node:test';
import assert from 'node:assert/strict';
import {layerClearance,panelFollow,weightedHem,mantleFall,mantleDrift,ribbonSway,lamellaSettle,vampFlex,pocketWeight,stoleWeight,hangStole} from './panel-hang.mjs';
test('a sewn skirt stays at the waist and follows the lower thigh progressively',()=>{
 for(const L of [.88,1,1.08]){
  assert(panelFollow(.04*L,L)<.06);
  assert(panelFollow(-.40*L,L)>.5);
  assert(panelFollow(-.77*L,L)<.70);
  assert(panelFollow(-.35*L,L)>panelFollow(-.16*L,L));
 }
});

test('more thigh carry leaves the sewn join fixed and only affects the moving skirt',()=>{
 assert.equal(panelFollow(0,1,.86),panelFollow(0,1));
 assert(panelFollow(-.50,1,.86)>panelFollow(-.50,1)+.20);
});

test('robe avoids the covered thigh, without shifting the sewn waist or flared edge',()=>{
 const rings=[[-.4,.05,.05,.004,0],[-.10,.083,.073,.006,0],[.02,.09,.078,.006,0]];
 assert.equal(layerClearance(0,-.02,.02,rings,1,1),0);
 assert.equal(layerClearance(.102,-.15,.03,rings,1,1),0);
 const back=layerClearance(0,-.15,-.039,rings,-1,1);
 const front=layerClearance(0,-.15,.048,rings,1,1);
 assert(back<-.019&&front>.019);
 assert.equal(layerClearance(.03,-.15,.25,rings,1,1),0);
});

test('weighted hems keep the sewn edge fixed and let the lower rear panel lag opposite legs',()=>{
 assert.deepEqual(weightedHem(0,1,-1,true,1.1,true),{release:0,delay:0,lift:0});
 assert.deepEqual(weightedHem(-.52,1,-1,true,1.1,false),{release:0,delay:0,lift:0});
 const a=weightedHem(-.52,1,-1,true,1.1,true),b=weightedHem(-.52,1,1,true,1.1,true);
 assert(a.release>.24&&a.release<.30&&b.delay*a.delay<0);
 assert(a.lift>0&&a.lift<=.0101);
});

test('silk edge flutters independently while the other garments and the sewn edge stay put',()=>{
 const y=-.52,L=1,phase=2.35;
 assert.deepEqual(weightedHem(0,L,1,false,phase,true,'silk'),{release:0,delay:0,lift:0,sweep:0,flare:0});
 const silk=weightedHem(y,L,1,true,phase,true,'silk');
 const wool=weightedHem(y,L,1,true,phase,true);
 assert(silk.release>wool.release&&Math.abs(silk.flare)>.001);
 assert(Math.abs(silk.sweep)<.014&&Math.abs(silk.flare)<.009);
 assert(!Object.hasOwn(wool,'flare'));
});

test('capelet remains attached across the neck seam and releases progressively below it',()=>{
 assert.equal(mantleFall(.32,.33,.12),0);
 assert.equal(mantleFall(.21,.33,.12),1);
 assert(mantleFall(.25,.33,.12)>mantleFall(.28,.33,.12));
});

test('weighted hood concentrates motion toward the fold, not a light cape swing',()=>{
 for(let i=0;i<16;i++){
  const p=i*Math.PI/8,heavy=mantleDrift(p,true,'hood');
  assert(heavy.spread<1&&heavy.pitch>.25&&heavy.pitch<.9);
  assert(Math.abs(heavy.shake)<=.32);
 }
 assert.equal(mantleDrift(1,true).pitch,0);
});

test('linen tails swing on separate phases and never pitch into the body',()=>{
 let separate=false;
 for(let i=0;i<16;i++){
  const a=ribbonSway(i*Math.PI/8,true,-1),b=ribbonSway(i*Math.PI/8,true,1);
  assert(a.pitch>=0&&b.pitch>=0&&Math.abs(a.roll)<.22);
  separate ||= Math.abs(a.roll-b.roll)>.08;
 }
 assert(separate);
});

test('split vent opens one rear edge at a time and leaves the front edge against the leg',()=>{
 const left=weightedHem(-.51,1,-1,true,.25,true,'vent'),right=weightedHem(-.51,1,1,true,.25,true,'vent');
 const front=weightedHem(-.51,1,-1,false,.25,true,'vent');
 assert(left.sweep<-.01&&right.sweep===0&&front.sweep===0&&front.flare===0);
 assert(left.lift>front.lift&&left.lift<.014);
 assert(Math.abs(weightedHem(-.05,1,-1,true,.25,true,'vent').sweep)===0);
});

test('rider plates have small staggered responses rather than moving in unison',()=>{
 for(let i=0;i<16;i++)for(let k=0;k<3;k++)assert(Math.abs(lamellaSettle(i*Math.PI/8,true,k))<.054);
 assert.notEqual(lamellaSettle(1.25,true,0),lamellaSettle(1.25,true,2));
 assert(Math.abs(lamellaSettle(1.25,false,0))<.008);
});

test('deck boots only flex upper leather and keep their sole and heel unaltered',()=>{
 assert.equal(vampFlex(-.068,.106,.4),0);
 assert.equal(vampFlex(-.024,.106,0),0);
 assert(Math.abs(vampFlex(-.023,.089,.44))>.002);
 assert(Math.abs(vampFlex(-.023,-.005,.44))<.00001);
 assert(Math.abs(vampFlex(-.023,.089,1))<.008);
});

test('seed pouch load is concentrated in the sewn face rather than its perimeter',()=>{
 assert.equal(pocketWeight(.5,.5),1);
 for(const p of [[0,.5],[1,.5],[.5,0],[.5,1]])assert.equal(pocketWeight(...p),0);
 assert(pocketWeight(.12,.52)>0&&pocketWeight(.12,.52)<.25);
});

test('court silk is restrained at both clasp and waist so only its middle ripples',()=>{
 assert.equal(stoleWeight(.1,.1,.34),0);
 assert.equal(stoleWeight(.34,.1,.34),0);
 assert.equal(stoleWeight(.22,.1,.34),1);
});

test('court silk keeps its authored depth at the anchor vertices',()=>{
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([.04,.1,.12,.07,.23,.17,.1,.34,.19],3)).setIndex([0,1,2]);
 const parent=new T.Group();parent.add(new T.Mesh(g,new T.MeshStandardMaterial()));
 const point=hangStole(parent,.10,.34,1);
 point(1.27,true);
 const data=g.attributes.position;
 assert(Math.abs(data.getZ(0)-.12)<1e-6&&Math.abs(data.getZ(2)-.19)<1e-6);
 assert(data.getZ(1)>.169&&data.getZ(1)<.174);
});

test('a hung tabard clears either advancing thigh with a bounded swing',async()=>{
 const {tabardMotion}=await import('./panel-hang.mjs');
 const rest=tabardMotion(.7,true),left=tabardMotion(.7,true,-.3,.12),right=tabardMotion(.7,true,.12,-.3);
 assert.deepEqual(left,right);
 assert(left.pitch>rest.pitch+.10);
 assert(tabardMotion(1,true,-3,.3).pitch<.30);
 assert(Math.abs(tabardMotion(1,false).roll)<.02);
});

test('the rain yoke pins the neck and lets only the free hem move back',async()=>{
 const {hangRainYoke}=await import('./panel-hang.mjs');
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([-.1,.34,-.08,.1,.34,-.08,.02,.20,-.14],3)).setIndex([0,1,2]);
 const parent=new T.Group();parent.add(new T.Mesh(g,new T.MeshStandardMaterial()));
 const motion=hangRainYoke(parent,.34,.132);
 motion(.97,true);
 const data=g.attributes.position;
 assert(Math.abs(data.getZ(0)+.08)<1e-6&&Math.abs(data.getZ(1)+.08)<1e-6);
 const first=data.getZ(2);
 assert(first<-.1408&&first>-.145);
 motion(3.93,true);
 assert(data.getZ(2)>first+.002&&data.getZ(2)<-.1398);
 assert(Math.abs(data.getX(0)+.10)<1e-6);
});
