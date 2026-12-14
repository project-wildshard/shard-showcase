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


import {buildShardbreakRockPocketWoodland} from './shardbreak-rock-pocket-woodland.mjs';
const immutable=object.geometry,cliffMaterial=object.material;
const green=buildShardbreakRockPocketWoodland(scene);
assert.equal(immutable,object.geometry);assert.notEqual(cliffMaterial,object.material);
assert(green.receipt.plantedCliffPockets>=165&&green.receipt.crestTrees>=92);
assert(green.receipt.addedColliders===0&&green.receipt.frustumCullableLeafTriangles<1710000);
green.toggle(false);assert.equal(object.material,cliffMaterial);assert(!green.root.visible);
green.toggle(true);assert.notEqual(object.material,cliffMaterial);assert(green.root.visible);


import {finishShardbreakCliffOutcrop} from './shardbreak-weathered-cliff-outcrop.mjs';
import {isNearShardbreakKeeperSwitchback} from './shardbreak-keeper-switchbacks.mjs';
const s=object.material,works=finishShardbreakCliffOutcrop(scene,isNearShardbreakKeeperSwitchback),r2=works.receipt;
assert(object.geometry===immutable&&r2.addedColliders===0&&r2.rootedFallMats>=61&&r2.foliageLeaves>=1450);
assert.notEqual(object.material,s);works.toggle(false);assert(!works.root.visible);assert.equal(object.material,s);
works.toggle(true);assert(works.root.visible);console.log(JSON.stringify(r2,null,2));
