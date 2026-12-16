import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three';
import {buildFurnaceExecutioner} from './executioner-furnace-body.mjs';

test('procedural body replaces the visible asset and follows the bind joints',()=>{
 const scene=new T.Group();
 for(const label of ['head','neck','chest','pelvis','apron','upperL','foreL','handL','thighL','shinL','footL','upperR','foreR','handR','thighR','shinR','footR']){
  const node=new T.Group();node.name=label;scene.add(node);
 }
 const legacy=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial()); scene.add(legacy);
 const body=buildFurnaceExecutioner(scene);
 assert.equal(legacy.visible,false);
 const brow=scene.getObjectByName('Slashed ivory brow'), shoulder=scene.getObjectByName('Hooked counterweight carapace');
 const shutter=scene.getObjectByName('Furnace louver 1'), hot=scene.getObjectByName('Recessed live furnace slit');
 assert.equal(brow.parent.name,'head');assert.equal(shoulder.parent.name,'upperL');assert.equal(shutter.parent.name,'upperL');
 const closed=shutter.quaternion.clone();
 body.update(1,1,false);
 assert(shutter.quaternion.angleTo(closed)>.7);assert(hot.material.emissiveIntensity>1);
 body.update(0,0,true);
 assert(shutter.quaternion.angleTo(closed)<1e-6);assert(hot.material.emissiveIntensity<.02);
});
