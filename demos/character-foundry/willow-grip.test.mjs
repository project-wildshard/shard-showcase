import test from 'node:test';
import * as T from 'three';
import assert from 'node:assert/strict';
import {WILLOW_GRIP,bindWillowPads,willowGripMask,willowPadField} from './willow-grip.mjs';
import {CATALOG} from './catalog.mjs';
test('Willow Grip is an independent glove pick with an even narrow cuff and uncovered tips',()=>{
 const item=CATALOG.find(x=>x.id===WILLOW_GRIP);
 assert.equal(item.slot,'gloves');assert(item.variant&&item.status==='prototype');
 assert(willowGripMask(.023,-.071,.024,1,1,1,.91)>.004);
 assert(willowGripMask(.023,-.099,.024,1,1,1,.91)<0);
 assert(willowGripMask(.021,-.002,.021,1,1,1,.83,-.196)<0);
 assert(willowGripMask(.021,-.002,.021,1,1,1,.83,-.212)>0);
});
test('Willow Grip heel pad and four soft knuckle pads have different sides of the native hand',()=>{
 assert(willowPadField(0,-.025,-.042,-.01,1,1,1)>0);
 assert(willowPadField(0,.033,-.042,-.01,1,1,1)<0);
 for(const [i,z,y] of [[1,.024,-.057],[2,-.003,-.065],[3,-.027,-.064],[4,-.046,-.055]]){
  assert(willowPadField(i,.019,y,z,1,1,1)>0);
  assert.equal(willowPadField(i,-.019,y,z,-1,1,1),willowPadField(i,.019,y,z,1,1,1));
  assert(willowPadField(i,-.019,y,z,1,1,1)<0);
 }
});

test('Willow Grip overlays bind before first pose and use live normals on the first grip update',()=>{
 const skin=new T.BufferGeometry().setIndex([0,1,2]);
 const rest=[-.025,-.049,-.030,-.025,-.044,.004,-.025,-.082,-.014];
 const p=new T.Float32BufferAttribute(rest,3);
 skin.setAttribute('position',p).setAttribute('saddleRest',new T.Float32BufferAttribute(rest,3)).setAttribute('willowSide',new T.Float32BufferAttribute([1,1,1],1)).setAttribute('willowBoundary',new T.Float32BufferAttribute([.005,.006,.009],1));
 const parent=new T.Group(),frame=bindWillowPads(parent,skin,[0,1,2],1,1);
 skin.computeVertexNormals();
 p.setX(1,-.030);p.needsUpdate=true;frame();
 assert(parent.children.length>0);
 assert(parent.children.every(o=>o.geometry.attributes.position.array.every(Number.isFinite)));
});
