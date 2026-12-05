import assert from 'node:assert/strict';
import * as T from 'three';
import {finishTownEnvelopes} from './envelopes.mjs';
const scene=new T.Scene(),base=new T.Group(),sun=new T.DirectionalLight();
scene.add(base,sun,new T.HemisphereLight());
scene.fog=new T.Fog('#aab2ae',86,220);
const material=(n,c)=>new T.MeshStandardMaterial({name:n,color:c});
const roof=material('W0b roof','#8e6956'),stucco=material('W0b lime','#a39276');
const zipskin=material('Roof deck','#6a968a'),padMat=material('Original landing pad','#303643');
const geo=new T.BoxGeometry(1,1,1);
const shapes=[];
for(let i=1;i<=42;i++){
 const lot=new T.Group();lot.name='TOWN__LOT_'+i;lot.position.set(-80+i*.3,2.5,-14);
 const roof1=new T.Mesh(geo,roof),wall1=new T.Mesh(geo,stucco);
 roof1.position.y=1;
 lot.add(roof1,wall1);base.add(lot);shapes.push(roof1,wall1);
}
const d=new T.Mesh(geo,zipskin);d.name='ZIP__Zip_House_rooftop_plane';
const pad=new T.Mesh(geo,padMat);pad.name='PROP-035 Landing Pad';
base.add(d,pad);scene.updateMatrixWorld(true);
const r={toneMappingExposure:1.02};
const geometry=shapes.map(x=>({bbox:new T.Box3().setFromObject(x,true),identity:x.geometry}));
const m=finishTownEnvelopes({scene,base,sun,renderer:r});
assert.equal(m.lotIds.length,42);
assert.deepEqual(m.roofAndWallPrimitiveCounts,{wall:42,tile:42,deck:1});
assert.equal(m.protectedZipDeckNodes.length,1);
assert.equal(pad.material,padMat);
assert.notEqual(d.material,zipskin);
for(const [i,o] of shapes.entries()){
 assert.ok(geometry[i].bbox.equals(new T.Box3().setFromObject(o,true)));
 assert.equal(geometry[i].identity,o.geometry);
}
const render=scene.children.find(x=>x.name==='West Town high haze and broken cloud');
assert.ok(render&&render.material.depthWrite===false&&render.renderOrder<0);
console.log(JSON.stringify(m));
