import assert from 'node:assert/strict';
import * as T from 'three';
import {makeScupper,runoffCourse,runoffPoint,runoffLength,verifyRunoff} from './wash-runoff.mjs';
assert.ok(runoffLength>2&&runoffLength<3.2);
const scene=new T.Scene(),clock={value:0},scupper=makeScupper(scene,clock);
let z0=-Infinity;
for(let i=0;i<=100;i++){
 const [x,z]=runoffPoint(i/100);
 assert.ok(x> -4.55&&x< -2.87&&z>z0&&z<=-2.83+1e-8);
 z0=z;
}
assert.deepEqual(runoffPoint(0),runoffCourse[0]);
assert.deepEqual(runoffPoint(1),runoffCourse.at(-1));
scupper.setTime(.22);const a=scupper.root.children.at(-1).position.clone();
scupper.setTime(.57);
assert.equal(clock.value,.57);
assert.ok(scupper.root.children.at(-1).position.distanceTo(a)>.003);
const b=new T.Box3().setFromObject(scupper.root,true);
assert.ok(b.min.x>=-3.02&&b.max.x<=-2.729&&b.max.y<.371&&b.min.y>.062&&b.max.z< -4.69);
const paved=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshBasicMaterial());
paved.rotation.x=-Math.PI/2;paved.position.y=.056;scene.add(paved);scene.updateMatrixWorld(true);
const curve=new T.CatmullRomCurve3([[-12,1.66,-.30],[-4,1.66,-1.10],[6,1.66,-1.03]].map(v=>new T.Vector3(...v)));
const q=verifyRunoff({paved,layers:new T.Group(),curve});
assert.equal(q.groundRays,49);
assert.ok(q.routeMarginM>.57);
console.log(JSON.stringify({minimum:b.min.toArray(),maximum:b.max.toArray(),courseM:runoffLength,scupperPulse:true}));
