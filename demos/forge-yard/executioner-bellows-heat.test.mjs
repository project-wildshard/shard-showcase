import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {createBellowsHeat} from './executioner-bellows-heat.mjs';

test('the furnace treatment uses the live Bellows center, radius and release clock',()=>{
 const scene=new T.Scene(),radius=1.36;
 const fx=createBellowsHeat(scene,radius);
 const [plane,scale]=fx.group.children;
 assert.equal(fx.group.visible,false);
 assert.equal(plane.geometry.parameters.width,2.12*radius);
 const origin={x:2.1,z:-1.8};
 fx.update({origin,casting:true,time:3.5,progress:.7});
 assert.deepEqual(fx.group.position.toArray(),[2.1,0,-1.8]);
 assert.equal(scale.visible,false);
 assert.equal(plane.material.uniforms.charge.value,.7);
 assert.equal(plane.material.uniforms.after.value,0);
 fx.update({origin,casting:false,time:4.19,releaseAge:.12});
 assert(scale.visible);
 assert.equal(plane.material.uniforms.after.value,1);
 assert.equal(plane.material.uniforms.age.value,.12);
 const position=scale.geometry.attributes.position;
 for(let i=0;i<position.count;i++){
  assert(Math.hypot(position.getX(i),position.getZ(i))<=radius);
  assert(position.getY(i)>0);
 }
 fx.update({origin,casting:false,time:4.6,releaseAge:.43});
 assert.equal(fx.group.visible,false);
 assert.equal(scale.visible,false);
 fx.update({origin:null,casting:false,time:0});
 assert.equal(fx.group.visible,false);
});
