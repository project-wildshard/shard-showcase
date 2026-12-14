import assert from 'node:assert/strict';
import * as T from 'three';
import {terrain} from '../east-gate-verge/terrain.mjs';
import {addEastRoadWatercatchRunnels} from './east-road-watercatch-runnels.mjs';

const s=new T.Scene(),old=terrain();old.name='Clipped existing East road terrain';old.rotation.y=-Math.PI/2;s.add(old);
s.updateMatrixWorld(true);
const ray=new T.Raycaster(new T.Vector3(0,11,0),new T.Vector3(0,-1,0),0,15);
const floor=(x,z)=>{ray.ray.origin.set(x,11,z);return ray.intersectObject(old,false)[0]?.point.y??null;};
const g=old.geometry,r=addEastRoadWatercatchRunnels(s,floor);
assert(old.geometry===g&&r.receipt.originalRoadAndTerrainUnchanged&&r.receipt.addedColliders===0);
assert(r.receipt.rows.length===3&&r.receipt.metres===49&&r.receipt.closestRoadCenter>6.35&&r.receipt.realTerrainChecks>450);
const u={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
r.root.children[0].material.onBeforeCompile(u);
r.time(2.7);assert.equal(u.uniforms.catchwayFlowClock.value,2.7);
r.toggle(false);assert(!r.root.visible);r.toggle(true);assert(r.root.visible);
console.log(JSON.stringify(r.receipt));
