import assert from 'node:assert/strict';
import * as T from 'three';
import {buildEastWaterArch} from './east-water-arch.mjs';
import {groundY} from '../east-gate-verge/terrain.mjs';
const scene=new T.Scene(),root=buildEastWaterArch({scene,sampleEast:(x,z)=>groundY(z,-x)-.014});
assert(root.visualOnly&&root.extent[0]===86);
assert.equal(root.spans.length,7);assert.equal(root.supports.length,8);
assert(root.clearance>=8.55&&root.supports.every(p=>p.insideEdge>6.85));
import {buildBraidedWeirChannel} from './braided-weir-channel.mjs';
const a=new Map();scene.traverse(o=>{if(o.isMesh)a.set(o,[o.geometry,o.material]);});
const r=buildBraidedWeirChannel(scene);
assert.equal(r.receipt.waterChannelLength,86);assert.equal(r.receipt.originalWaterVertices,1593);
let touched=0;
for(const [o,[g,m]] of a){assert(o.geometry===g);if(o.material!==m)touched++;}
assert.equal(touched,2);
r.toggle(false);for(const [o,[g,m]] of a)assert(o.geometry===g&&o.material===m);
console.log(JSON.stringify(r.receipt));
