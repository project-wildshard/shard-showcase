import assert from 'node:assert/strict';
import * as T from 'three';
import {buildForgePortal} from './forge-portal.mjs';
import {buildWorkshop} from './workshop.mjs';
import {benchTool} from './repair-bench.mjs';
const gate=buildForgePortal();
gate.updateMatrixWorld(true);
// A preprocessor directive must start on its own line after custom shader text.
const lintel=gate.getObjectByName('Waned oak lintel');
const shell={vertexShader:'#include <begin_vertex>',fragmentShader:'#define STANDARD\n#include <color_fragment>'};
lintel.material.onBeforeCompile(shell);
assert.ok(/\n\s*#define STANDARD/.test(shell.fragmentShader));
const {portal}=gate.userData,bounds=new T.Box3().setFromObject(gate,true);
assert.equal(portal.jambUnits,16);
assert.ok(bounds.min.x>-1.36&&bounds.max.x<1.36&&bounds.max.y<2.93&&bounds.max.z<.30);
const ray=new T.Raycaster(),v=(...a)=>new T.Vector3(...a),fronts=[];
for(const x of [-1.09,1.09])for(const y of [.27,.51,.91,1.29,1.67,2.05,2.45]){
 ray.set(v(x,y,2),v(0,0,-1));
 const h=ray.intersectObject(gate,true)[0];
 assert.equal(h?.object.name,'Chisel-dressed jambs');
 fronts.push(h.point.z);
}
for(const y of [.29,.80,1.45,1.9,2.43])for(const x of [-.89,-.73,-.45,0,.45,.73,.89]){
 ray.set(v(x,y,2),v(0,0,-1));
 assert.equal(ray.intersectObject(gate,true).length,0,`Portal opening blocked at ${x},${y}`);
}
ray.set(v(.0,2.74,2),v(0,0,-1));
assert.equal(ray.intersectObject(gate,true)[0]?.object.name,'Waned oak lintel');
const room=buildWorkshop(true,true,true,true,true,true);room.updateMatrixWorld(true);
const reach=[];
for(const x of [-3.1,-2.7,-2.3,-1.9,-1.5,-1.05,-.62,-.13,.40,.80]){
 const eye=v(x,1.604,4.72),q=v(...benchTool);
 ray.set(eye,q.clone().sub(eye).normalize());
 const hits=ray.intersectObjects([gate,room],true);
 if(hits[0]?.object.name==='Rook bay: black iron'&&hits[0].point.distanceTo(q)<.19)reach.push(x);
}
assert.ok(reach.length>=9,reach);
console.log(JSON.stringify({portal,bounds:[bounds.min.toArray(),bounds.max.toArray()],fronts:[Math.min(...fronts),Math.max(...fronts)],jambFaceRays:fronts.length,openingRays:35,anvilReach:reach}));
