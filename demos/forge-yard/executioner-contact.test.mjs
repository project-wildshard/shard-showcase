import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {executionerContact} from './executioner-contact.mjs';

function actor() {
 const parent = new T.Group();
 const skeleton = new T.Group();
 const keys = ['footL', 'footR', 'pelvis', 'chest', 'head', 'handL', 'handR'];
 for (const [i, key] of keys.entries()) {
  const bone = new T.Bone();
  bone.name = key;
  bone.position.set(.11 * i, .09 * i, -.13 * i);
  skeleton.add(bone);
 }
 parent.add(skeleton);
 return {parent, skeleton, keys};
}
test('ground contact follows animated joint locations without double rotation', () => {
 const {parent, skeleton, keys} = actor();
 parent.position.set(4, 0, -2);
 parent.rotation.y = Math.PI / 2;
 const contact = executionerContact(parent, skeleton);
 contact.update();
 const mesh = parent.children[1];
 const centers = mesh.material.uniforms.centers.value;
 assert.equal(centers.length, keys.length);
 assert(centers[2].distanceTo(new T.Vector3(.22, .18, -.26)) < 1e-9);
 skeleton.getObjectByName('chest').position.set(-.05, .23, .42);
 contact.update();
 assert(centers[3].distanceTo(new T.Vector3(-.05, .23, .42)) < 1e-9);
 assert.equal(mesh.material.depthWrite, false);
 assert.equal(mesh.material.transparent, true);
 let disposals = 0;
 for(const resource of [mesh.geometry, mesh.material]) resource.addEventListener('dispose', () => disposals++);
 contact.dispose();
 assert.deepEqual(parent.children, [skeleton]);
 assert.equal(disposals, 2);
});
test('non-featured or incomplete rigs can fall back to existing shadows', () => {
 const {parent, skeleton} = actor();
 skeleton.getObjectByName('footL').removeFromParent();
 assert.equal(executionerContact(parent, skeleton), null);
 assert.deepEqual(parent.children, [skeleton]);
});
