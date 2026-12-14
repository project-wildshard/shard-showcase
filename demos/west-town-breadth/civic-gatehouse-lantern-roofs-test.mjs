import * as T from 'three';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
globalThis.self=globalThis;
const loader=new GLTFLoader().register(()=>({name:'read-only donors',loadTexture:()=>Promise.resolve(new T.Texture())}));
const bytes=await readFile(process.argv[2]??new URL("../baseline/range-landscape-WIP.glb",import.meta.url)),doc=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
doc.scene.updateMatrixWorld(true);
import assert from 'node:assert/strict';
import {buildCivicGatehouseLanternRoofs} from './civic-gatehouse-lantern-roofs.mjs';
const s=new T.Scene(),b=doc.scene,g=new T.Group();g.name='Paired civic gatehouses with carved masonry';s.add(b,g);
for(const z of [-12.5,12.5])for(const y of [11.20,11.25]){
 const q=new T.Mesh(new T.BoxGeometry(5.97,.13,10.14),new T.MeshStandardMaterial());q.position.set(-12.5,y,z);g.add(q);
}
s.updateMatrixWorld(true);
const a=buildCivicGatehouseLanternRoofs(s,b),r=a.receipt;
assert(r.sceneryOnly&&r.originalCentralDeckKept&&r.originalRoofAndDoorsKept&&r.nativeGameplayAndRoutesUnchanged);
assert.equal(r.verifiedMasonryBearings.length,12);assert.equal(r.addedColliders,0);
assert(r.highestRoof>15.9&&r.highestRoof<16.5&&r.foldedCopperSheets===672);
a.toggle(false);assert(!a.root.visible);
console.log(JSON.stringify(r));
