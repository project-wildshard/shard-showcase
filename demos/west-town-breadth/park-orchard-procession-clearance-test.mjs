import * as T from 'three';
import assert from 'node:assert/strict';
import {buildParkConservatory} from './park-conservatory.mjs';
import {buildParkOrchardProcession} from './park-orchard-procession.mjs';
const scene=new T.Scene(),base=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial());
m.name='WIP_precinct_ground';base.add(m);scene.add(base);const terrain=m.geometry;
buildParkConservatory({scene,floorY:()=>.02,pathRay:x=>x>-122.8});
const p=new Float32Array(90*3),n=new Float32Array(90*3),c=new Float32Array(90*3);
for(let i=0;i<90;i++){
 const j=i*3,x=i<45?-106.2:-95.42,z=i<45?94.2:77.2;
 p.set([x+(i%3)*.007,.022+(i%3)*.048,z],j);n.set([0,1,0],j);c.set([.3,.4,.1],j);
}
const geometry=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(p,3)).setAttribute('normal',new T.BufferAttribute(n,3)).setAttribute('color',new T.BufferAttribute(c,3));
const grass=new T.Mesh(geometry,new T.MeshStandardMaterial());grass.name='Park meadow verge staggered grass blades';scene.add(grass);
const r=buildParkOrchardProcession(scene,base,()=>.02);
assert.equal(r.receipt.clearedPlantedTufts,1);assert.equal(r.receipt.retainedOriginalPlantedTufts,1);
assert.equal(grass.geometry.attributes.position.count,45);
assert(grass.geometry.attributes.position.getX(0)>-96);assert.equal(m.geometry,terrain);
r.toggle(false);assert.equal(grass.geometry,geometry);r.toggle(true);assert.equal(grass.geometry.attributes.position.count,45);
assert(r.receipt.unchangedOriginalGround&&r.receipt.addedColliders===0&&r.receipt.nativeSamples===315);
console.log(JSON.stringify(r.receipt));
