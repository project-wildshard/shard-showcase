import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
import {buildReservoirGallery,buildSailmakerScreen} from './reservoir-and-sailworks.mjs';
function measure(builder,t,w,h){
 const d=drafter(),proof=builder({d,t,w,h}),g=new T.Group(),triangles=d.attach(g);
 g.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(g,true);
 assert.ok(!bounds.isEmpty());
 g.traverse(o=>{
  if(o.isMesh)assert.ok(o.geometry.attributes.normal.array.every(Number.isFinite));
 });
 return {proof,bounds:[bounds.min.toArray(),bounds.max.toArray()],triangles};
}
const r=measure(buildReservoirGallery,new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(-29.6,0,42),13.2,9);
assert.ok(r.bounds[0][0]>-30.12&&r.bounds[0][1]>=3.54&&r.bounds[1][1]<=9.001);
assert.ok(r.bounds[0][2]>=35&&r.bounds[1][2]<=49);
assert.ok(r.proof.lowerDoorsRetained===2&&r.proof.recess>.9&&r.proof.postsInStreet===0);
const s=measure(buildSailmakerScreen,new T.Matrix4().makeTranslation(-85.5,0,-36.4),10.2,7.5);
assert.ok(s.bounds[0][1]>=3.16&&s.bounds[1][1]<=7.51&&s.bounds[1][2]<-35.84);
assert.ok(s.proof.canvasPanels===5&&s.proof.lowerDoorRetained&&s.proof.keepsPassage);
console.log(JSON.stringify({reservoir:r,sailmaker:s}));
