import assert from 'node:assert/strict';
import * as T from 'three';
import {ironwashShardbreakCliff} from './shardbreak-ironwashed-cliff.mjs';

const scene=new T.Scene(),geometry=new T.PlaneGeometry(180,54,391,66);
const material=new T.MeshStandardMaterial(),r=new T.Mesh(geometry,material);
r.name='Stratified rock and vegetated cap';scene.add(r);
const b=ironwashShardbreakCliff(scene);
assert(b.receipt.originalCliffGeometryRetained&&b.receipt.materialMeshes===1&&b.receipt.originalCliffVertices===26264);
assert.equal(b.receipt.addedDraws,0);
assert.equal(b.receipt.addedColliders,0);
assert(r.material!==material&&r.geometry===geometry);
b.toggle(false);assert.equal(r.material,material);
b.toggle(true);assert.notEqual(r.material,material);assert.equal(r.geometry,geometry);
const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <lights_physical_fragment>'};
r.material.onBeforeCompile(shader,null);
assert(shader.vertexShader.includes('ironwashedP=')&&shader.fragmentShader.includes('vec3 ironwash=')&&shader.fragmentShader.includes('roughnessFactor='));
console.log(JSON.stringify(b.receipt));
