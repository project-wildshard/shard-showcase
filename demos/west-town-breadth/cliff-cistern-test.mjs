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
const q=buildCliffCistern({scene});
assert.equal(q.galleries,4);assert.equal(q.piers,28);
assert(q.streams.length===2 && q.streams.every(x=>x.drop>30&&x.samples===455));
const rock=scene.getObjectByName('Stratified rock and vegetated cap');
const ray=new T.Raycaster();scene.updateMatrixWorld(true);
assert.equal(q.apertures.length,4);
const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <clipping_planes_fragment>\n#include <roughnessmap_fragment>'};
rock.material.onBeforeCompile(shader,undefined);
assert.equal((shader.fragmentShader.match(/discard;/g)||[]).length,4);
for(const [z,y,half,spring,rise,recess] of q.apertures){
 ray.set(t(50,spring+.37*rise,z),t(1,0,0));
 const shell=ray.intersectObject(rock)[0];
 assert(shell&&recess>shell.point.x+1.1&&half>2.4&&spring-y>=1.8);
}
for(const [x,y,z] of q.anchors){ray.set(t(50,y,z),t(1,0,0));const n=ray.intersectObject(rock)[0]?.point.x;
assert(n && x-n>.28 && x-n<.55,[x,y,z,n]);}
console.log(JSON.stringify(q));
