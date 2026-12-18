import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitTrouserLeg,kneeBlend,tuckShinRing,kneePatchUV} from './trouser-leg.mjs';
test('ankle and hip stay attached while the knee and weave remain continuous',()=>{
 const upper=new T.Group(),lower=new T.Group();lower.position.set(0,-.393,.009);upper.add(lower);
 const ribs=[[-.40,.04,.055,0,0],[-.10,.083,.074,.005,0],[.02,.08,.080,.008,0]];
 const frame=fitTrouserLeg(finish(0x555555,'linen'),{upper,lower},1,ribs,ribs);
 frame();
 const m=upper.getObjectByName('sewn trouser leg'),p=m.geometry.attributes.position,rest=m.geometry.attributes.wardrobeRest;
 const before=p.getZ(20*41+20),restZ=rest.getZ(20*41+20),hip=p.getZ(20);
 lower.rotation.x=.39;frame();
 assert.equal(p.getZ(20),hip);assert.equal(rest.getZ(20*41+20),restZ);assert.notEqual(p.getZ(20*41+20),before);
 assert(m.geometry.index.array.every(i=>i>=0&&i<p.count));assert(p.array.every(Number.isFinite));
 assert.equal(kneeBlend(-.30,1),0);assert.equal(kneeBlend(-.49,1),1);
 assert(kneeBlend(-.40,1)>kneeBlend(-.38,1));
});

test('Salt Marshal gaiter tapers mixed trousers below its opening, not above it or with other boots',()=>{
 const shin=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]];
 const wide=[.062,.074,.005,.004],tight=[.031,.040,.004,0];
 const boot='salt-marshal-boots-0';
 assert.equal(tuckShinRing(shin,-.20,1,boot,wide),wide);
 assert.equal(tuckShinRing(shin,-.32,1,'ink-cartographer-boots-0',wide),wide);
 assert.deepEqual(tuckShinRing(shin,-.39,1,boot,tight),tight);
 const foot=tuckShinRing(shin,-.39,1,boot,wide);
 assert(foot[0]<.038&&foot[1]<.049);
 const overlap=tuckShinRing(shin,-.23,1,boot,wide);
 assert(overlap[0]>foot[0]&&overlap[0]<wide[0]);
 assert(foot[3]<wide[3]);
});

test('Tide Physician masterwork gaiter clears the tighter ankle without recutting the visible shin',()=>{
 const shin=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]],cloth=[.061,.073,.004,.001];
 assert.equal(tuckShinRing(shin,-.211,1,'tide-physician-boots-1',cloth),cloth);
 assert(tuckShinRing(shin,-.38,1,'tide-physician-boots-1',cloth)[0]<tuckShinRing(shin,-.38,1,'salt-marshal-boots-0',cloth)[0]);
});

test('Kilnmaster boots tuck trousers below the fitted gaiter without widening the boot',()=>{
 const shin=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]],cloth=[.061,.073,.004,.001];
 assert.equal(tuckShinRing(shin,-.24,1,'ember-smith-boots-1',cloth),cloth);
 assert(tuckShinRing(shin,-.36,1,'ember-smith-boots-1',cloth)[0]<.041);
 assert(tuckShinRing(shin,-.26,1,'ember-smith-boots-1',cloth)[0]<cloth[0]);
});
test('Cinder Witch trousers taper inside the gaiter only below its opening',()=>{
 const shin=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]],cloth=[.061,.073,.004,.001];
 assert.equal(tuckShinRing(shin,-.207,1,'cinder-witch-boots-0',cloth),cloth);
 assert(tuckShinRing(shin,-.36,1,'cinder-witch-boots-0',cloth)[0]<.041);
});
test('sewn knee facing spans the flex seam and stays outside its parent triangles',()=>{
 const [u,v,h]=kneePatchUV(.5,.5,1,.02,-.79);
 assert.equal(u,0);assert(v>.45&&v<.55);assert(h>.006);
 const upper=new T.Group(),lower=new T.Group();lower.position.set(0,-.393,.009);upper.add(lower);
 const rings=[[-.40,.04,.055,0,0],[-.10,.083,.074,.005,0],[.02,.08,.080,.008,0]];
 const mat=finish(0x555555,'linen');
 const run=fitTrouserLeg(mat,{upper,lower},1,rings,rings,{face:mat,rim:mat});
 run();const p=upper.getObjectByName('knee appliqué face').geometry.attributes.position;
 const before=Float32Array.from(p.array);
 lower.rotation.x=.52;run();
 assert(p.array.every(Number.isFinite));
 assert(p.array.some((x,i)=>Math.abs(x-before[i])>.014));
});

test('Field waders from Frost, Reef and Mire only taper the trouser under their lip',()=>{
 const shin=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]],cloth=[.061,.073,.004,.001];
 for(const id of ['frost-shepherd-boots-0','reef-weaver-boots-0','mire-stalker-boots-0']){
  assert.equal(tuckShinRing(shin,-.19,1,id,cloth),cloth);
  assert(tuckShinRing(shin,-.36,1,id,cloth)[0]<.041);
 }
});

test('Ravene trousers retain the upper line and taper inside the riding boot',()=>{
 const rings=[[-.4,.034,.043,.004,0],[-.15,.054,.065,-.001,0]],cloth=[.061,.073,.004,.001];
 assert.equal(tuckShinRing(rings,-.180,1,'ravene-fitted-boot',cloth),cloth);
 assert.ok(tuckShinRing(rings,-.33,1,'ravene-fitted-boot',cloth)[0]<.045);
 assert.ok(tuckShinRing(rings,-.33,1,'ravene-fitted-boot',cloth)[1]<.054);
});
