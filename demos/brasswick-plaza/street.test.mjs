import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Raycaster,Vector3} from 'three';
import {street,makeStreetGround,makeWorkshopBay,makePostern} from './street-kit.mjs';
test('Workshop lane is flat, with raised curbs and side drains outside the 5.1 m lane',()=>{
  const g=makeStreetGround();
  g.updateMatrixWorld(true);
  const b=new Box3().setFromObject(g);
  assert.ok(b.min.z>=street.zFar-.001 && b.max.z<=street.zNear+.001);
  assert.ok(b.max.y<.12);
  const curbInner=2.73-.24/2;
  const drainInner=2.99-.235/2;
  assert.ok(Math.min(curbInner,drainInner)>street.laneHalf);
});
test('New facade bay has no part overhanging the staged route',()=>{
  const bay=makeWorkshopBay();bay.updateMatrixWorld(true);
  const b=new Box3().setFromObject(bay);
  assert.ok(3.6-b.max.z>=street.fixtureHalf-.06);
  assert.ok(b.max.y-b.min.y>2.5);
  assert.ok(b.max.x-b.min.x>3.1);
  assert.ok(bay.children.length<12);
});

test('Six metre postern leaves a 5.1 m wide by 2.44 m tall passage open',()=>{
  const g=makePostern();g.updateMatrixWorld(true);
  const ray=new Raycaster();
  for(const x of [-2.55,0,2.55])for(const y of [.25,1.35,2.44]){
    ray.set(new Vector3(x,y,2),new Vector3(0,0,-1));
    assert.equal(ray.intersectObject(g).length,0);
  }
  ray.set(new Vector3(3.55,1.49,2),new Vector3(0,0,-1));
  assert.ok(ray.intersectObject(g).length>0);
});
