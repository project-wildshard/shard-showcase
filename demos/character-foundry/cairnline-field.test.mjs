import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CAIRNLINE,cairnlineDraft,bindCairnline} from './cairnline-field.mjs';
import {CATALOG,equip} from './catalog.mjs';
test('Cairnline is a modular slate jacket with signed cuffs, copper overlap and a fabric lower waist',()=>{
 const jacket=CATALOG.find(x=>x.id===CAIRNLINE);
 const trousers={pants:'ink-cartographer-pants-oxbow',boots:'salt-marshal-boots-1'};
 assert.deepEqual(equip(trousers,jacket),{...trousers,body:CAIRNLINE});
 assert(cairnlineDraft(0,.25,.09,0,0,1).shell>0);
 assert(cairnlineDraft(0,.012,.09,0,0,1).shell<0);
 assert(cairnlineDraft(.427,.18,.045,.99,-.21,1).shell<0);
 assert(cairnlineDraft(.342,.221,.046,.85,-.108,1,.66).shell<0);
 assert(cairnlineDraft(.105,.358,-.073,.11,0,1).yoke>0);
});
test('Cairnline woven shell, pockets and copper seam inherit actual garment movement',()=>{
 const xyz=[-.13,.13,.086,.13,.13,.086,.11,.33,.080,-.08,.32,.088],spine=new T.Group();
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz.slice(),3)).setIndex([0,1,2,0,2,3]);
 const chart=[];for(let i=0;i<xyz.length;i+=3)chart.push([...xyz.slice(i,i+3),0,0]);
 const rig=bindCairnline({spine,geometry:g,index:g.index.array,chart,L:1});
 g.computeVertexNormals();rig.frame();
 const shell=spine.children[0].geometry.attributes.position;
 assert(shell.count>=20);
 const before=shell.array.slice();g.attributes.position.setZ(2,.109);g.computeVertexNormals();rig.frame();
 assert(shell.array.every(Number.isFinite));assert(shell.array.some((n,i)=>Math.abs(n-before[i])>.012));
});
