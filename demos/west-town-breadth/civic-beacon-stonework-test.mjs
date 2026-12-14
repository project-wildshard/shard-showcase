import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {planWestToShardbreakPrologue} from './west-to-shardbreak-prologue.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
// Geometry-only load. Use GLTFLoader's unmodified triangles and transforms.
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1,close(){}});
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const buffer=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const source=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'');
const scene=new T.Scene(),base=source.scene;scene.add(base);scene.updateMatrixWorld(true);
import {shadeCivicBeaconStonework} from './civic-beacon-stonework.mjs';
const stonework=shadeCivicBeaconStonework(base,{receipt:{originalLandmarkUnchanged:true}});
assert(stonework.receipt.finishBatches===4&&stonework.receipt.physicalLensRetained&&stonework.receipt.newGeometry===0);
const lens=base.getObjectByName('22m_obelisk_source_landmark_3');
for(const o of lens.parent.children.filter(m=>m.isMesh&&m!==lens)){
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <metalnessmap_fragment>\n#include <normal_fragment_maps>'};
 o.material.onBeforeCompile(shader);
 assert(shader.fragmentShader.includes('beaconStoneP')&&shader.vertexShader.includes('beaconStoneP='));
}
stonework.toggle(false);stonework.toggle(true);
console.log(JSON.stringify(stonework.receipt));
