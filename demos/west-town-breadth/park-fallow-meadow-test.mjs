import * as T from 'three';
import assert from 'node:assert/strict';
import {buildParkFallowMeadow} from './park-fallow-meadow.mjs';
const scene=new T.Scene(),base=new T.Group();scene.add(base);
const floor=new T.Mesh(new T.BoxGeometry(250,.41,400));floor.name='WIP_precinct_ground';floor.position.set(-100,-.205,0);base.add(floor);
const p=new T.Mesh(new T.BoxGeometry(9,.22,3));p.position.set(-144,.10,110.55);p.name='Native route fixture';base.add(p);
const g=floor.geometry,route=p.geometry,prev=p.visible;
const x=buildParkFallowMeadow(scene,base),r=x.receipt;
assert(r.sceneryOnly&&r.nativeMeadowUnchanged&&r.noRoadChanges);
assert.equal(r.addedColliders,0);assert.equal(r.drawBatches,2);
assert(r.meanderSupport.length===3&&r.meanderSupport.every(n=>n>=80));
assert(r.groundedOatClumps>=300&&r.groundedYarrowClumps>=80);
assert(floor.geometry===g&&p.geometry===route&&p.visible===prev);
const m=new T.Matrix4(),v=new T.Vector3();
for(const o of x.root.children)for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,m);v.setFromMatrixPosition(m);
 assert(Math.abs(v.x+144)>=4.5||Math.abs(v.z-110.55)>=1.5,'Root intersects native path');
}
x.toggle(false);assert(!x.root.visible);
console.log(JSON.stringify(r));
