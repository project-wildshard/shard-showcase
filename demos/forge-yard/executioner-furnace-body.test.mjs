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
 const brow=scene.getObjectByName('Scorched ivory forehead'), shoulder=scene.getObjectByName('Domed iron shoulder hood');
 const shutter=scene.getObjectByName('Furnace louver 1'), hot=scene.getObjectByName('Recessed live furnace slit');
 assert.equal(brow.parent.name,'head');assert.equal(shoulder.parent.name,'upperL');assert.equal(shutter.parent.name,'upperL');
 const closed=shutter.quaternion.clone();
 const figureFinger=scene.getObjectByName('Gauntlet digit L1');const grip=figureFinger.quaternion.clone();
 const sparks=scene.getObjectByName('Released furnace scale');assert.equal(sparks.visible,false);
 const mantle=scene.getObjectByName('Crimson mourning mantle');
 assert.equal(mantle.morphTargetInfluences[0],0);
 body.update(1,1,false,0,1.05);
 assert.equal(sparks.visible,true);assert(figureFinger.quaternion.angleTo(grip)>.53);
 assert(shutter.quaternion.angleTo(closed)>.7);assert(hot.material.emissiveIntensity>1);assert(mantle.morphTargetInfluences[0]>.7);
 body.update(0,0,true,0,0);
 assert.equal(sparks.visible,false);assert(figureFinger.quaternion.angleTo(grip)<1e-6);
 assert(shutter.quaternion.angleTo(closed)<1e-6);assert(hot.material.emissiveIntensity<.02);assert.equal(mantle.morphTargetInfluences[0],0);
});
