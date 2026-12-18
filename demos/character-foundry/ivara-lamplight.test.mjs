import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {addLamplight} from './ivara-lamplight.mjs';
import {HAIR,CHARACTER_STYLES} from './appearance.mjs';
test('Lamplight uses valid chart ribbon topology, dark dyed fibers and animated ends',()=>{
 const cap=new T.SphereGeometry(.102,64,40),head=new T.Group();
 const mesh=addLamplight(head,cap,new T.Color(0x352a24)),g=mesh.geometry;
 assert.equal(CHARACTER_STYLES.IvaraLamplight.hair,'Lamplight sweep');assert(HAIR.includes('Lamplight sweep'));
 const coords=g.getAttribute('position'),color=g.getAttribute('color'),motion=g.getAttribute('lamplightMotion');
 assert(coords.count>10000&&g.index.count>30000);
 assert(g.index.array.every(index=>index>=0&&index<coords.count));
 assert(coords.array.every(Number.isFinite));assert(color.array.every(x=>x>=0&&x<.20));
 assert(motion.array.some(x=>x>.55));assert(motion.array.some(x=>x===0));
 head.userData.fitGroom(2.7,true);
});

test('the Velvet sweep changes length, tuck and side wave without editing the Lamplight preset',async()=>{
 const {lamplightPoint}=await import('./ivara-lamplight.mjs');
 const cap=new T.SphereGeometry(.102,64,40);
 assert.equal(CHARACTER_STYLES.RaveneVelvet.hair,'Velvet sweep');
 assert.equal(CHARACTER_STYLES.RaveneVelvet.face,CHARACTER_STYLES.RaveneEvenshade.face);
 assert.notEqual(CHARACTER_STYLES.RaveneVelvet.hair,CHARACTER_STYLES.IvaraLamplight.hair);
 const left=lamplightPoint(cap,.25,.97,true),right=lamplightPoint(cap,.75,.97,true),long=lamplightPoint(cap,.75,.97,false);
 assert(Math.abs(left.y-right.y)>.026);assert(Math.abs(long.y-right.y)>.022);
});
