import assert from 'node:assert/strict';
import * as T from 'three';
import {buildEastWaterArch} from './east-water-arch.mjs';
import {groundY} from '../east-gate-verge/terrain.mjs';
const scene=new T.Scene(),root=buildEastWaterArch({scene,sampleEast:(x,z)=>groundY(z,-x)-.014});
assert(root.visualOnly&&root.extent[0]===86);
assert.equal(root.spans.length,7);assert.equal(root.supports.length,8);
assert(root.clearance>=8.55&&root.supports.every(p=>p.insideEdge>6.85));
const ray = new T.Raycaster();
scene.updateMatrixWorld(true);
let vertical=0;
for(let x=59;x<=67;x+=.35)for(let z=-6.25;z<=6.25;z+=.25){
 const floor=groundY(z,-x)-.014;
 ray.set(new T.Vector3(x,floor+.12,z),new T.Vector3(0,1,0));
 ray.far=8.45;
 assert(!ray.intersectObject(scene,true).length, 'Water arch reaches into playable volume '+[x,z]);
 vertical++;
}
assert(vertical>1100);
console.log(JSON.stringify({root,verifiedVolumeRays:vertical}));
