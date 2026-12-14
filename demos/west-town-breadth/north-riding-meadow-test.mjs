import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildNorthernRidingMeadow} from './north-riding-meadow.mjs';
globalThis.self=globalThis;
const raw=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'original north grass',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'');
const before=new Map();base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible]);});
const r=buildNorthernRidingMeadow(base),g=base.getObjectByName('WIP_precinct_ground');
const mock={vertexShader:'unchanged',fragmentShader:'#include <metalnessmap_fragment>'};g.material.onBeforeCompile(mock,undefined);
assert(mock.vertexShader==='unchanged'&&mock.fragmentShader.includes('smoothstep(-157.,-128.')&&!mock.fragmentShader.includes('varying '));
const track=base.getObjectByName('479m_oval_actual_geometry');
const anchors=track.geometry.getAttribute('position').count;
assert(anchors===384&&track.material===before.get(track)[1]);
let changed=0;for(const [o,[g,m,v]] of before){assert(o.geometry===g&&o.visible===v);if(o.material!==m)changed++;}
r.toggle(false);for(const [o,[g,m,v]] of before)assert(o.geometry===g&&o.material===m&&o.visible===v);
assert(changed===1);
console.log(JSON.stringify({...r.receipt,ovalBoundaryVertices:anchors,materialChanges:changed}));
