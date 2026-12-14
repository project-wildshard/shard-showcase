import assert from 'node:assert/strict';
import * as T from 'three';
import {composeCivicRevealLight} from './civic-reveal-directional-light.mjs';
const scene=new T.Scene(),hemi=new T.HemisphereLight('#cecec0','#736a57',1.1),sun=new T.DirectionalLight('#ffe0cb',2.88);
scene.add(hemi,sun,sun.target);scene.environmentIntensity=.45;
const r={capabilities:{maxTextureSize:4096},toneMappingExposure:1.18,shadowMap:{autoUpdate:true}};
const original={color:sun.color.getHexString(),direct:sun.intensity,hemi:hemi.intensity,env:scene.environmentIntensity,exposure:r.toneMappingExposure,
 dims:sun.shadow.mapSize.toArray(),near:sun.shadow.camera.near};
const p=composeCivicRevealLight(scene,sun,r);assert(p.place()&&p.receipt.shadowResolution===3072);
assert.deepEqual(sun.target.position.toArray(),[-57.5,6.2,14.9]);assert(r.shadowMap.needsUpdate);
p.toggle(false);assert(!p.place());
assert.deepEqual({color:sun.color.getHexString(),direct:sun.intensity,hemi:hemi.intensity,env:scene.environmentIntensity,exposure:r.toneMappingExposure,
 dims:sun.shadow.mapSize.toArray(),near:sun.shadow.camera.near},original);
console.log(JSON.stringify(p.receipt,null,2));
