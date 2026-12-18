import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {OXBOW,oxbowLayerField,oxbowTwill,bindOxbowLayers,seatOxbowWaist,tuckOxbowAnkle} from './oxbow-trousers.mjs';
import {CATALOG,equip} from './catalog.mjs';

test('Oxbow equips as trousers only and has separate welt and raised belt geometry',()=>{
 const pants=CATALOG.find(x=>x.id===OXBOW),kit={body:'thornrunner-body-0',boots:'salt-marshal-boots-1'};
 assert.equal(pants.slot,'pants');assert.deepEqual(equip(kit,pants),{...kit,pants:OXBOW});
 assert(oxbowTwill().userData.oxbow);
 assert(oxbowLayerField('waist',.10,-.503,.01)>0);
 assert(oxbowLayerField('waist',.10,-.606,.01)<0);
 assert(oxbowLayerField('panel',.19,-.886,-.002)>0);
 assert(oxbowLayerField('panel',.05,-.886,-.002)<0);
});
test('clipped garment belt moves with the actual posed rig and avoids painterly geometry overlap',()=>{
 const anchor=Float32Array.from([-.05,-.488,.04,.04,-.493,.04,.03,-.538,.04,-.05,-.538,.05]);
 const geom=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(anchor.slice(),3)).setIndex([0,1,2,0,2,3]);
 const root=new T.Mesh(geom,oxbowTwill()),frame=bindOxbowLayers(root,anchor);geom.computeVertexNormals();frame();
 const belt=root.children[0].geometry.attributes.position;
 assert(belt.count>=6);
 const before=belt.array.slice();
 geom.attributes.position.setY(1,-.483);geom.computeVertexNormals();frame();
 assert(belt.array.every(Number.isFinite));assert(belt.array.some((n,i)=>Math.abs(n-before[i])>.001));
});

test('a covered belt tucks at the back and ankle caps affect neither exposed waist nor knees',()=>{
 const bare=[.10,.06,-.095];
 assert.deepEqual(seatOxbowWaist(bare,-.49,1),bare);
 const tucked=seatOxbowWaist(bare,-.49,1,'tide-physician-body-0');
 assert(tucked[1]<bare[1]-.022);assert(tucked[2]>bare[2]+.011);
 for(const boot of ['thornrunner-boots-1','salt-marshal-boots-1','glass-oracle-boots-0']){
  const knee=[.08,-.09,-.04];assert.deepEqual(tuckOxbowAnkle(knee,1,boot),knee);
  const result=tuckOxbowAnkle([.085,-.30,-.094],1,boot);
  assert(Math.abs(result[0])<.054&&Math.abs(result[2])<.059);
  assert.equal(result[1],-.30);
 }
});
