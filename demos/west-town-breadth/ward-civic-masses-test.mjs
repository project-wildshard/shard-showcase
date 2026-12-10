import * as T from 'three';
import assert from 'node:assert/strict';
import {drafter} from './rebuilt-block.mjs';
import {buildParkHallUpper,buildNorthCisternEnd} from './ward-civic-masses.mjs';
function stage(build,t,opts={}){
 const d=drafter(),proof=build({d,t,...opts}),g=new T.Group(),triangles=d.attach(g);
 g.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(g,true);
 assert.ok(!bounds.isEmpty());
 g.traverse(o=>{if(o.isMesh)assert.ok([...o.geometry.attributes.normal.array].every(Number.isFinite));});
 return {proof,g,bounds,triangles};
}
const north=stage(buildNorthCisternEnd,new T.Matrix4().makeTranslation(-54,0,-59.5));
assert.ok(north.proof.noDoor&&north.proof.existingDrainRoute&&north.bounds.max.z< -59.188);
assert.ok(north.bounds.max.y>5.24&&north.bounds.max.y<5.27&&north.proof.courseStones>26);
const hall=stage(buildParkHallUpper,new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(-90.6,0,54.25),{w:8.7,h:12});
assert.ok(hall.proof.groundLoggiaRetained&&hall.proof.originalRoofRetained&&hall.proof.upperOpenings===4);
assert.ok(hall.bounds.min.x> -91&&hall.bounds.max.x< -89.75);
assert.ok(hall.bounds.min.z>=49.5&&hall.bounds.max.z<=59&&hall.bounds.min.y>=4.11&&hall.bounds.max.y<=12);
// The additions don't cover the original pedestrian-height loggia.
const ray=new T.Raycaster(new T.Vector3(-94,1.7,54.25),new T.Vector3(1,0,0),0,6);
assert.equal(ray.intersectObject(hall.g,true).length,0);
const summarize=({proof,bounds,triangles})=>({proof,bounds:[bounds.min.toArray(),bounds.max.toArray()],triangles});
console.log(JSON.stringify({north:summarize(north),hall:summarize(hall)}));
