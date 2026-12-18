import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {ASHVALE,ashvalePanel,ridingContact} from './liora-ashvale.mjs';
import {CATALOG,gradeLoadout} from './catalog.mjs';
const dimensions={waist:.114,hip:.164,depth:1.03};
test('Ashvale is an independent pants option without changing a normal Thornrunner ensemble',()=>{
 const item=CATALOG.find(x=>x.id===ASHVALE);assert.equal(item?.slot,'pants');assert(item?.variant);
 assert(!Object.values(gradeLoadout('thornrunner',1)).includes(ASHVALE));
});
test('Pinned hip root and local eased panels follow the moving thigh without inflating opposite flank',()=>{
 for(const s of [-1,1]){
  const clear={walk:true,phase:2.6,envelope:()=>0},moving={...clear,envelope:a=>Math.sign(a)===s?.238:0};
  assert.deepEqual(ashvalePanel(dimensions,1,s,.51,0,moving),ashvalePanel(dimensions,1,s,.51,0,clear));
  const p=ashvalePanel(dimensions,1,s,.51,.72,moving);
  assert(Math.abs(Math.hypot(p[0],p[2]-.016)-.2438)<1e-7);
  assert.deepEqual(ashvalePanel(dimensions,1,-s,.51,.72,moving),ashvalePanel(dimensions,1,-s,.51,.72,clear));
 }
});
test('Polar fit uses the actual animated tube intersection, not an untransformed hip radius',()=>{
 const spine=new T.Group(),parent=new T.Group(),thigh=new T.Mesh(new T.CylinderGeometry(.11,.11,.6,86,5,true));
 parent.add(thigh);thigh.position.set(0,-.13,.016);
 const r=ridingContact([thigh],spine,1);r.update();
 assert(Math.abs(r.at(0,-.133)-.11)<.0002);
 parent.position.z=.035;r.update();
 assert(Math.abs(r.at(0,-.133)-.145)<.0002);
 spine.position.z=.020;r.update();
 assert(Math.abs(r.at(0,-.133)-.125)<.0002);
});
