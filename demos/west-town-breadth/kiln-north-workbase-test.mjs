import assert from 'node:assert/strict';
import * as T from 'three';
import {drafter,frontWall,prism} from './rebuilt-block.mjs';
import {setKilnClerestory} from './south-court-trade-faces.mjs';
import {kilnNorthWorkbase} from './kiln-north-workbase.mjs';
const w=12.14,h=12,s={id:37,wall:'#a9967e',base:'#897762',oak:'#5e4c3d',roof:'#825f4b',trim:'#af9a7d',door:'#6c533d',sets:[4.41,7.56],bay:4};
const t=new T.Matrix4().makeRotationY(Math.PI).setPosition(-58.5,0,36.43);
const q=drafter(),a=drafter(),after=new T.Group(),before=new T.Group();
const p=setKilnClerestory({d:q,t,w,h,s,frontWall,prism,sealTrade:true,lowerWorkbase:kilnNorthWorkbase({d:q,t,w,s,prism})});
const old=setKilnClerestory({d:a,t,w,h,s,frontWall,prism,sealTrade:true});
const {workbase,...held}=p;
assert.deepEqual(held,old);
const tri=q.attach(after);a.attach(before);
after.updateMatrixWorld(true);before.updateMatrixWorld(true);
const shoot=(o,x,y,m=null)=>{
 const ray=new T.Raycaster(new T.Vector3(x,y,1.0).applyMatrix4(t),new T.Vector3(0,0,-1).transformDirection(t),0,2);
 const f=ray.intersectObject(o,true).find(h=>!m||h.object.name.endsWith(m));
 return f?36.43-f.point.z:null;
};
for(const x of [-4.08,-3.57,2.92,3.51]){
 assert.equal(shoot(after,x,1.69,'plaster') < -.45,true);
 assert.ok(Math.abs(shoot(before,x,1.69,'plaster'))<.01);
}
for(const [x,y] of [[0,1.27],[.44,2.13],[0,4.65],[-3.31,6.06]]){
 const a=shoot(after,x,y),b=shoot(before,x,y);
 assert.notEqual(a,null); assert.ok(Math.abs(a-b)<.00002);
}
const b=new T.Box3().setFromObject(after,true);
assert.ok(b.min.x>=-65&&b.max.x<=-52&&b.min.z>=36&&b.max.z<=45.5);
assert.ok(workbase.foundationBlocks>55);
console.log(JSON.stringify({actualGeometry:{bounds:[b.min.toArray(),b.max.toArray()],triangles:tri},workbase,retainedProduction:held},null,2));
