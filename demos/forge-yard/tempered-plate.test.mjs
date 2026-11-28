import test from 'node:test';
import assert from 'node:assert/strict';
import {BoxGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial} from 'three';
import {temperedPlateFor} from '../executioner-look/tempered-plate.mjs';

function part(name,materialName,geo=new BoxGeometry(2,3,4)){
 const m=new Mesh(geo,new MeshStandardMaterial({name:materialName}));
 m.name=name;
 return m;
}

test('only selected forged steel gets a shaped finish',()=>{
 for(const [name,material,role] of [
  ['Rightpauldron_drawnflange','Forged charcoal steel',1],
  ['Cuirass_compound','Forged charcoal steel',2],
  ['Forged_curved_thigh_lames_L','Hammered steel | temper-blue hip shell',3],
  ['Shin_taperedsabatonguardR','Blue-black quenched steel',4],
 ]){
  const p=temperedPlateFor(part(name,material));
  assert.equal(p.role,role);
  assert.deepEqual(p.span.toArray(),[2,3,4]);
  assert.deepEqual(p.min.toArray(),[-1,-1.5,-2]);
 }
});

test('shared fabrics, masks and degenerate steel geometry retain their old finish',()=>{
 for(const m of [
  part('Cuirass_compound','Cured leather'),
  part('Ceramicface__lowerjaw','Annealed slate steel'),
  part('Neckcowl','Quenched steel'),
  part('Vambrace','Forged charcoal steel',new BoxGeometry(0,1,1)),
 ])assert.equal(temperedPlateFor(m),null);
});


test('authored rim masks are only used when selected and provided',()=>{
 const m=part('Rightpauldron_drawnflange','Forged charcoal steel');
 assert.equal(temperedPlateFor(m,true).authored,false);
 m.geometry.setAttribute('_wsc_rim_weight',new Float32BufferAttribute(new Float32Array(m.geometry.attributes.position.count),1));
 assert.equal(temperedPlateFor(m).authored,false);
 assert.equal(temperedPlateFor(m,true).authored,true);
});
