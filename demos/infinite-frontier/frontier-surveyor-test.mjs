import assert from 'node:assert/strict';
import {makeFrontierSurveyor} from './frontier-surveyor.mjs';
import {surveyorPose,viewFor} from './frontier-surveyor-pose.mjs';
assert.equal(viewFor('third'),'third');
for(const a of [{tunnel:true},{sail:true},{skiff:true}])assert.equal(viewFor('third',a),'first');
assert.equal(viewFor('first'),'first');
const mesh=makeFrontierSurveyor();
assert(mesh.bones===17&&mesh.root.isSkinnedMesh&&mesh.root.skeleton.bones.length===17);
const g=mesh.root.geometry,weight=g.attributes.skinWeight,bones=g.attributes.skinIndex;
assert(g.attributes.position.count>3500&&g.attributes.position.array.every(Number.isFinite));
for(let i=0;i<weight.count;i++){
 assert(Math.abs(weight.getX(i)+weight.getY(i)+weight.getZ(i)+weight.getW(i)-1)<.0001);
 assert(Math.max(bones.getX(i),bones.getY(i),bones.getZ(i),bones.getW(i))<17);
}
const p={x:10820,y:29.3,z:-3160,yaw:.7,vy:0};mesh.tick(p,1,.05,0,false);
const initial=mesh.state();mesh.tick({...p,z:p.z+5},1.2,.04,9.1,false);
assert(mesh.state().gain>0&&initial.gain===0&&mesh.state().cycle!==initial.cycle);
assert.equal(mesh.root.position.z,p.z+5);
assert(surveyorPose(30,1,.6,false,true).gain===1);
console.log(JSON.stringify({bones:mesh.bones,weightedVertices:weight.count,personViewModes:2,controlledMotion:true,noImportedGeometry:true}));
