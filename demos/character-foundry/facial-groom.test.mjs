import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {COPPERCLASP,claspDensity,addFacialStrands} from './facial-groom.mjs';
import {FACIAL_HAIR} from './appearance.mjs';
test('independent moustache keeps the philtrum, lip and cheek bare',()=>{
 assert.deepEqual(FACIAL_HAIR,['Clean-shaven','Stubble','Short beard',COPPERCLASP]);
 assert(claspDensity(.016,-.040,.093)>.67);
 for(const [x,y,z] of [[0,-.039,.094],[.018,-.056,.094],[.054,-.040,.093],[.018,-.039,.032]])assert.equal(claspDensity(x,y,z),0);
 assert.equal(claspDensity(-.016,-.040,.093),claspDensity(.016,-.040,.093));
});
test('Copperclasp is real geometry with separate cached shape and taper',()=>{
 const a=new T.Group(),m=new T.MeshStandardMaterial(),g=new T.PlaneGeometry(.10,.12,60,60);g.translate(0,-.037,.09); 
 addFacialStrands(a,m,g,'test-facial',COPPERCLASP);
 addFacialStrands(a,m,g,'test-facial','Short beard');
 assert.notEqual(a.children[0].geometry.index.count,a.children[1].geometry.index.count);
 assert(a.children[0].geometry.index.count>200);
 assert(a.children[0].geometry.attributes.position.array.every(Number.isFinite));
});
