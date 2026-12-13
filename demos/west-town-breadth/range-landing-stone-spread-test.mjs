import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRangeLandingStoneSpread} from './range-landing-stone-spread.mjs';
globalThis.self=globalThis;
const r=await readFile(new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'range-floor',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength),'');
const names=[1,2,3].map(i=>'green_footprint_with_pedestrian_square_and_curbs_'+i);
const donor=names.map(n=>{const o=base.getObjectByName(n);return {o,g:o.geometry,m:o.material};});
const a=buildRangeLandingStoneSpread({base});
assert(a.receipt.sceneryOnly&&!a.receipt.geometryChanged&&a.receipt.addsVaryings===0&&a.receipt.sourceSurfaces.length===3);
for(const {o,g,m} of donor){
 assert(o.geometry===g&&o.material!==m);
 const s={vertexShader:'void main(){}',fragmentShader:'void main(){\n#include <metalnessmap_fragment>\n}'};
 o.material.onBeforeCompile(s,undefined);
 assert(s.fragmentShader.includes('vec3 eye=-vViewPosition')&&!/^ *varying /m.test(s.fragmentShader)&&s.vertexShader==='void main(){}');
}
a.toggle(false);assert(donor.every(v=>v.o.geometry===v.g&&v.o.material===v.m));
a.toggle(true);assert(donor.every(v=>v.o.geometry===v.g&&v.o.material!==v.m));
console.log(JSON.stringify(a.receipt));
