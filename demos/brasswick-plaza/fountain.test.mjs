import { test } from 'node:test';
import assert from 'node:assert/strict';
import { design, jetPoint, makeFountain } from './fountain.mjs';

test('eight continuous streams descend inside the existing basin, clear of coping',()=>{
  const {startRadius,splashRadius,copingRadius,waterRadius,nozzleY,waterY,count}=design;
  assert.equal(count,8);
  assert.ok(waterRadius<copingRadius);
  assert.ok(splashRadius+.35<waterRadius);
  for(let i=0;i<count;i++){
    const a=(i+.5)*2*Math.PI/count;
    const start=jetPoint(a,0), end=jetPoint(a,1);
    assert.ok(Math.abs(Math.hypot(start.x,start.z)-startRadius)<1e-7);
    assert.ok(Math.abs(Math.hypot(end.x,end.z)-splashRadius)<1e-7);
    assert.equal(start.y,nozzleY); assert.equal(end.y,waterY);
    assert.ok(jetPoint(a,.33).y>start.y);
    for(let t=0;t<1;t+=.01) assert.ok(jetPoint(a,t).y>waterY);
  }
});
test('water phase advances without rebuilding geometry and without changing footprint',()=>{
  const f=makeFountain(), list=f.group.children;
  const geometries=list.map(x=>x.geometry);
  const water=list.find(x=>x.name==='In-basin animated water');
  const before=JSON.stringify(list.map(x=>x.scale));
  f.setTime(1.25); assert.notEqual(JSON.stringify(list.map(x=>x.scale)),before);
  assert.equal(water.material.uniforms.time.value,1.25);
  assert.deepEqual(list.map(x=>x.geometry),geometries);
});
