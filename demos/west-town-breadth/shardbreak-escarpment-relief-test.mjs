import assert from 'node:assert/strict';
import * as T from 'three';
import {buildMarketBasin} from './market-basin.mjs';
import {buildCliffCistern} from './cliff-cistern.mjs';
const scene=new T.Scene(), base=new T.Group(), t=(...x)=>new T.Vector3(...x);
scene.add(base,new T.HemisphereLight());
scene.fog=new T.Fog('#889799');
const sun=new T.DirectionalLight();scene.add(sun);
const sky=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms:{warm:{},cool:{},white:{}}}));
sky.name='West Town high haze and broken cloud';scene.add(sky);
const lens=new T.Mesh(new T.BoxGeometry(1,1,1));lens.name='22m_obelisk_source_landmark_3';lens.position.set(-34,21.5,0);base.add(lens);
buildMarketBasin({scene,base,sun,renderer:{}});
import {buildShardbreakEscarpmentRelief,escarpmentOffset} from './shardbreak-escarpment-relief.mjs';
buildCliffCistern({scene});
const g=scene.getObjectByName('Stratified rock and vegetated cap'),original=g.geometry,m=g.material;
const a=buildShardbreakEscarpmentRelief(scene);
assert(a.receipt.protectedEastRoad&&a.receipt.changedCliffVertices>11000&&g.geometry!==original&&g.material===m);
for(let z=-160;z<162;z+=4)assert.equal(escarpmentOffset(2.5,z,.23),0);
for(let y=3;y<31;y+=.41){
 const z=-38.1+.31*Math.sin(y*.45)+.21*Math.sin(y*.87);
 assert.equal(escarpmentOffset(y,z,.49),0);
 const z2=20.9+.31*Math.sin(y*.45)+.21*Math.sin(y*.87+1.);
 assert.equal(escarpmentOffset(y,z2,.49),0);
}
a.toggle(false);assert(g.geometry===original&&g.material===m);
console.log(JSON.stringify(a.receipt));
