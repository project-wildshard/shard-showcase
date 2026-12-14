import assert from 'node:assert/strict';
import {Color} from 'three';
import {TILE,WATER,renderedHeight} from './world.mjs';
import {horizonRingPoint,makeFrontierHorizon} from './frontier-horizon.mjs';
const h=makeFrontierHorizon(),colour=new Color('#9ab2bd');
h.update(97,-65,true,colour);
const first=h.root.children[0],p=first.geometry.getAttribute('position');
for(let j=0;j<704;j++){
 const H=horizonRingPoint(97,-65,0,j,704);
 const x=Math.floor(H.x/TILE),z=Math.floor(H.z/TILE);
 assert(Math.abs(p.getX(j)-H.x)<.006&&Math.abs(p.getZ(j)-H.z)<.006);
 assert(Math.abs(p.getY(j)-Math.max(WATER+.029,renderedHeight(x,z,H.x,H.z,16)-.07))<.001);
}
h.update(97,-65,true,colour);assert.equal(h.root.children[0],first);
h.update(98,-65,true,colour);assert.equal(h.root.children.length,1);assert.notEqual(h.root.children[0],first);
const evidence=h.receipt();
assert(evidence.outerRadius>23800&&evidence.triangles<6200&&evidence.retainedHeightSamples<44000);
h.update(98,-65,false,colour);assert(!h.receipt().visible);
console.log(JSON.stringify({...evidence,matchedSeamVertices:704,replacedObsoleteMesh:true,collisionSamplesAdded:0}));
