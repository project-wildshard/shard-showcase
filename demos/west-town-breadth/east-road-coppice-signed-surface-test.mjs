import assert from 'node:assert/strict';
import * as T from 'three';
import {terrain} from '../east-gate-verge/terrain.mjs';
import {buildEastRoadCoppiceCanopy} from './east-road-coppice-canopy.mjs';
const scene=new T.Scene(),native=terrain();
native.name='Clipped existing East road terrain';
native.rotation.y=-Math.PI/2;scene.add(native);
const orchard=new T.Group();orchard.name='East Valley panorama · two flanks of broadleaf terraces';scene.add(orchard);
for(const [x,z] of [[26,-18],[33,18],[46,-24],[53,24]]){
 const o=new T.Mesh(new T.BoxGeometry(3.4,4,3.9),new T.MeshStandardMaterial());
 o.name='Existing furnace and shed clearance fixture';o.position.set(x,2,z);scene.add(o);
}
const nativeGeometry=native.geometry,result=buildEastRoadCoppiceCanopy(scene),a=result.receipt;
assert(a.rootedNearTrees>=11&&a.originalTerrainRayChecks>=a.rootedNearTrees*4);
assert(a.minCanopyRoadCenterMeters>=7.44&&a.originalRoadAndTerrainUnchanged&&a.addedColliders===0);
assert(native.geometry===nativeGeometry);
console.log(JSON.stringify(a,null,2));
