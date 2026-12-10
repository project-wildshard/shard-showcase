import assert from 'node:assert/strict';
import * as T from 'three';
import {buildParkHallVaults,hallVaults} from './park-hall-vaults.mjs';
import {drafter,prism,surf} from './rebuilt-block.mjs';
const t=new T.Matrix4(),d=drafter(),g=new T.Group();
let surfaces=0;
const inspect={...d,add:(m,g,...args)=>{
 if(m==='limestone'&&g.index?.count===12){
  const n=g.getAttribute('normal');assert.equal(n.count,8);
  for(let i=0;i<n.count;i++)assert.ok(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))>.99);
  surfaces++;
 }
 d.add(m,g,...args);
}};
const r=buildParkHallVaults({d:inspect,t,w:8.7,prism,surf});
assert.equal(surfaces,258);
const stats=d.attach(g);
g.updateMatrixWorld(true);
const b=new T.Box3().setFromObject(g,true);
assert.ok(b.min.x>=-4.353&&b.max.x<=4.353);
assert.ok(b.max.z<.23&&b.min.z > -2.30);
assert.ok(b.max.y <= 4.132);
assert.equal(r.bays.length,3);
assert.equal(new Set(r.bays.map(a=>a.store)).size,3);
assert.equal(r.soffitSegments,252);
assert.ok(r.coursedStones>=20&&stats.limestone>3000,JSON.stringify({r,stats}));
assert.ok(r.bays[1].span>r.bays[0].span);
assert.throws(()=>buildParkHallVaults({d,t,w:8.1,prism,surf}),/surveyed width/);
for(const q of hallVaults){
 const ray=new T.Raycaster(new T.Vector3(q.u+.039,.62,4),new T.Vector3(0,0,-1));
 const a=ray.intersectObject(g,true)[0];
 assert.ok(a.object.name.endsWith(' oak')&&a.point.z<-.32,[q.store,a.object.name,a.point.toArray()]);
}
console.log(JSON.stringify({bounds:[b.min.toArray(),b.max.toArray()],stats,...r}));
