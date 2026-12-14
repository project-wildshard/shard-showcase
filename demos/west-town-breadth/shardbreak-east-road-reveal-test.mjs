import assert from 'node:assert/strict';
import * as T from 'three';
import {buildMarketBasin} from './market-basin.mjs';
import {buildCliffCistern} from './cliff-cistern.mjs';
import {buildShardbreakEscarpmentRelief} from './shardbreak-escarpment-relief.mjs';
import {buildShardbreakCrestAndSaddle,ridgeTreatment} from './shardbreak-crest-and-saddle.mjs';
const scene=new T.Scene(),base=new T.Group();
scene.add(base,new T.HemisphereLight());scene.fog=new T.Fog('#889799');
const sun=new T.DirectionalLight();scene.add(sun);
const sky=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms:{warm:{},cool:{},white:{}}}));
sky.name='West Town high haze and broken cloud';scene.add(sky);
const mark=new T.Mesh(new T.BoxGeometry(1,1,1));mark.name='22m_obelisk_source_landmark_3';mark.position.set(-34,21.5,0);base.add(mark);
buildMarketBasin({scene,base,sun,renderer:{}});buildCliffCistern({scene});buildShardbreakEscarpmentRelief(scene);
const object=scene.getObjectByName('Stratified rock and vegetated cap'),g=object.geometry,m=object.material;
import {buildShardbreakDolomite} from './shardbreak-dolomite.mjs';
import {buildShardbreakRidgeKeeperHamlet} from './shardbreak-ridge-keeper-hamlet.mjs';
import {resolveShardbreakRidgePreset} from './shardbreak-ridge-preset.mjs';
buildShardbreakCrestAndSaddle(scene);buildShardbreakDolomite(scene);const retained=object.geometry;
const id=resolveShardbreakRidgePreset('?preset=shardbreak-ridge&arrival-play');
assert(id.has('east-outside')&&id.has('shardbreak-keepers-stairs')&&!id.has('arrival-play'));
assert(!resolveShardbreakRidgePreset('?preset=west-junction').has('shardbreak-ridge-keeper-hamlet'));
const hamlet=buildShardbreakRidgeKeeperHamlet(scene),r=hamlet.receipt;
assert.equal(r.buildings.length,4);
assert(r.buildings.every(row=>row.supportSamples===72&&row.sectionRise<=7.3));
assert(r.masonry>800&&r.slateCount===1472&&r.addedColliders===0);
assert.equal(object.geometry,retained);assert.equal(object.geometry.index.count,g.index.count);
hamlet.toggle(false);assert(!hamlet.root.visible);hamlet.toggle(true);assert(hamlet.root.visible);


import {terrain} from '../east-gate-verge/terrain.mjs';
import {buildEastValleyContinuousWatershed} from './east-valley-continuous-watershed.mjs';
const nativeEast=terrain();nativeEast.name='Clipped existing East road terrain';nativeEast.rotation.y=-Math.PI/2;scene.add(nativeEast);
const nativeGeom=nativeEast.geometry,nativeRock=object.geometry;

import {buildEastWaterArch} from './east-water-arch.mjs';
import {buildEastIronwashSettlingPools} from './east-ironwash-settling-pools.mjs';
import {makeEastTerrainProbe} from './east-terrain-probe.mjs';
const probe=makeEastTerrainProbe(nativeEast,[3,105,-49,49]);
scene.updateMatrixWorld(true);
const ray=new T.Raycaster(new T.Vector3(0,9,0),new T.Vector3(0,-1,0),0,15);
for(let i=0;i<133;i++){
 const x=13+(i*73.49)%91,z=-48+(i*53.89)%96;
 ray.ray.origin.set(x,9,z);
 const donor=ray.intersectObject(nativeEast,false)[0]?.point.y,sampled=probe(x,z);
 assert(Math.abs(donor-sampled)<1e-8);
}
buildEastWaterArch({scene,sampleEast:probe});
const ponds=buildEastIronwashSettlingPools(scene),q=ponds.receipt;
assert(q.standingWaterArea>240&&q.ponds.length===2&&q.boardwalkLength>17&&q.originalObstacleClearances===171);
assert(q.collisionChanges===0&&q.sourceFloorSamples>=4500);
assert(nativeEast.geometry===nativeGeom&&object.geometry===nativeRock);
ponds.toggle(false);assert(!ponds.root.visible);ponds.toggle(true);assert(ponds.root.visible);


import {planShardbreakEastRoadReveal} from './shardbreak-east-road-reveal.mjs';
const session=planShardbreakEastRoadReveal(scene,(x,z)=>probe(x,z,.65,1.2)),r0=session.receipt;
assert(r0.routeMeters>87&&r0.checkedGeometryRays>7000&&r0.sampledNativeFloorPositions>1300);
assert.equal(r0.chapters.length,8);
assert(r0.originalGradeMaxStep<.2&&r0.originalRouteUnchanged);
const values=[0,.145,.319,.473,.61,.737,.863,1].map(t=>session.shot(t));
assert(values.every((s,i)=>!i||s.eye[0]>values[i-1].eye[0]));
assert.equal(values.at(-1).chapter,'Shardbreak Pass threshold');
console.log(JSON.stringify({route:r0,views:values},null,2));
