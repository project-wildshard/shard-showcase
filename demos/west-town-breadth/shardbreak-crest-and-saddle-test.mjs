import assert from 'node:assert/strict';
import * as T from 'three';
import {buildMarketBasin} from './market-basin.mjs';
import {buildCliffCistern} from './cliff-cistern.mjs';
import {buildShardbreakEscarpmentRelief} from './shardbreak-escarpment-relief.mjs';
import {buildShardbreakCrestAndSaddle,ridgeTreatment} from './shardbreak-crest-and-saddle.mjs';
const scene=new T.Scene(),base=new T.Group();
scene.add(base,new T.HemisphereLight());scene.fog=new T.Fog('#889799');
const sun=new T.DirectionalLight();scene.add(sun);
const sky=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms:{warm:{},cool:{},white:{}}}));
sky.name='West Town high haze and broken cloud';scene.add(sky);
const mark=new T.Mesh(new T.BoxGeometry(1,1,1));mark.name='22m_obelisk_source_landmark_3';mark.position.set(-34,21.5,0);base.add(mark);
buildMarketBasin({scene,base,sun,renderer:{}});buildCliffCistern({scene});buildShardbreakEscarpmentRelief(scene);
const object=scene.getObjectByName('Stratified rock and vegetated cap'),g=object.geometry,m=object.material;
const p=buildShardbreakCrestAndSaddle(scene),r=p.receipt,n=object.geometry;
assert.equal(object.material,m);assert.notEqual(n,g);
assert.deepEqual(n.index.array,g.index.array);
for(let i=0;i<g.attributes.position.count;i++)if(g.attributes.position.getY(i)<=41.2){
 const q=g.attributes.position,t=n.attributes.position;assert.equal(q.getX(i),t.getX(i));assert.equal(q.getZ(i),t.getZ(i));assert.equal(q.getY(i),t.getY(i));
}
assert.equal(r.addedDrawCalls,0);assert.equal(r.addedColliders,0);assert.ok(r.oldCapSeamExact&&r.lowerCliffAndGalleriesUnchanged);
for(let z=-160;z<160;z+=3)assert.deepEqual(ridgeTreatment(z,39,1).map(x=>x+0),[0,0]);
p.toggle(false);assert.equal(object.geometry,g);
p.toggle(true);assert.equal(object.geometry,n);
console.log(JSON.stringify(r));
