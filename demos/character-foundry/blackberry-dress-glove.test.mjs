import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {BLACKBERRY_GLOVE,blackberryWrist,blackberryMask,bindBlackberrySilk} from './blackberry-dress-glove.mjs';
import {CATALOG} from './catalog.mjs';
test('Blackberry is a thin independent dress glove with clean individual open finger tips',()=>{
 const item=CATALOG.find(a=>a.id===BLACKBERRY_GLOVE);
 assert.equal(item.slot,'gloves');assert(item.variant&&item.status==='prototype');
 assert(blackberryMask(.012,-.055,.024,1,1,1,.98)>0);
 assert(blackberryMask(.012,-.084,.024,1,1,1,.98)<0);
 assert(blackberryWrist(.02,-.002,-.008,1,1,1,-.209)>blackberryWrist(.02,-.002,.040,1,1,1,-.209)+.005);
});
test('Blackberry raised silk geometry samples live changed normals and positions, rather than coloring skin',()=>{
 const mesh=new T.BufferGeometry().setIndex([0,1,2]);
 const p=new T.Float32BufferAttribute([0,0,0,.02,0,0,0,.02,0],3);
 mesh.setAttribute('position',p).setAttribute('blackberryWrist',new T.Float32BufferAttribute([.001,.003,.01],1));
 const spine=new T.Group(),move=bindBlackberrySilk(spine,mesh,[0,1,2],1);
 mesh.computeVertexNormals();move();
 const g=spine.children[0].geometry, first=g.attributes.position.array.slice();
 p.setY(1,.012);p.needsUpdate=true;mesh.computeVertexNormals();move();
 assert(g.attributes.position.array.every(Number.isFinite));assert.notDeepEqual(g.attributes.position.array,first);
});
