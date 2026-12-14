import * as T from 'three';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const bytes=await readFile(process.argv[2]??new URL('../baseline/range-landscape-WIP.glb',import.meta.url));
const {scene:base}=await new GLTFLoader().register(()=>({name:'native bridge',loadTexture:()=>Promise.resolve(new T.Texture())})).parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
import {buildJunctionReservoirApron,reservoirApronWeight as w} from './junction-reservoir-apron.mjs';
const g=base.getObjectByName('WIP_precinct_ground'),before=new Map();
base.traverse(o=>{if(o.isMesh)before.set(o,[o.geometry,o.material,o.visible]);});
const r=buildJunctionReservoirApron(base);
assert.equal(w(-206,-104),0);assert.equal(w(-231,-104),1);assert.equal(w(-244,-104),0);
assert.equal(w(-139,-104),0);assert.equal(w(-206,-70),0);assert.equal(w(-206,-135),0);
assert.equal(w(-186,-104),.5);assert.equal(w(-185,-103),.15625);
assert(g.material!==before.get(g)[1]);
for(const [o,[geometry,m,v]] of before){assert(geometry===o.geometry&&v===o.visible);if(o!==g)assert(m===o.material);}
r.toggle(false);assert.equal(g.material,before.get(g)[1]);
console.log(JSON.stringify(r.receipt));
