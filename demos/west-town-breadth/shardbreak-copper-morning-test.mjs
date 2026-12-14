import assert from 'node:assert/strict';
import * as T from 'three';
import {buildShardbreakWideCompositionLight} from './shardbreak-wide-composition-light.mjs';
import {resolveWildshardWorkingDistricts as resolve} from './wildshard-working-district-presets.mjs';

const scene=new T.Scene(),sun=new T.DirectionalLight('#fff3e5',2.18),hemi=new T.HemisphereLight('#d8e5ff','#928271',1.08);
scene.add(sun,hemi,sun.target);
const renderer={shadowMap:{autoUpdate:true,needsUpdate:false},toneMappingExposure:1.04};
const a=buildShardbreakWideCompositionLight(scene,sun,renderer,{staticShadows:true,treatment:'long-shadow'});
for(const [setting,offset] of [['weather-break',[-29,34,-48]],['copper-morning',[-31,13,57]]]){
 a.setTreatment(setting);assert(a.place());
 const v=sun.position.clone().sub(sun.target.position).toArray();
 for(let i=0;i<3;i++)assert(Math.abs(v[i]-offset[i])<1e-8);
 assert.equal(a.receipt.lightingTreatment,setting);
 assert.equal(a.receipt.frameSceneSunCount,1);
 a.after();assert.equal(renderer.shadowMap.autoUpdate,false);
}
a.toggle(false);assert.equal(sun.intensity,2.18);assert.equal(hemi.intensity,1.08);assert.equal(renderer.toneMappingExposure,1.04);
const c=resolve('?preset=shardbreak-copper-morning'),w=resolve('?preset=shardbreak-working-forges');
assert(c.has('shardbreak-copper-morning')&&c.has('shardbreak-ironwashed-cliff')&&!c.has('east-ironwash-working-stations'));
assert(w.has('east-ironwash-working-stations')&&!w.has('shardbreak-copper-morning'));
console.log('Original lights restore; staged light directions differ and the workshop alias stays independent.');
