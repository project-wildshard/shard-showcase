import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CAIRNLINE,CAIRNLINE_RAGLAN,cairnlineDraft,bindCairnline,isCairnline} from './cairnline-field.mjs';
import {CATALOG,equip} from './catalog.mjs';
test('Raglan is separately equipable with Glenmark and the original Cairnline remains untouched',()=>{
 const top=CATALOG.find(x=>x.id===CAIRNLINE_RAGLAN),bottom='salt-marshal-pants-glenmark';
 assert(isCairnline(CAIRNLINE)&&isCairnline(CAIRNLINE_RAGLAN)&&!isCairnline('plain'));
 assert.deepEqual(equip({body:CAIRNLINE,pants:bottom},top),{body:CAIRNLINE_RAGLAN,pants:bottom});
 assert(cairnlineDraft(.143,.314,-.061,.32,0,1).saddle>0);
 assert(cairnlineDraft(.143,.314,.061,.32,0,1).saddle<0);
});
test('Bias sleeve and stitch are actual cut meshes, both tracking the moving shoulder independently',()=>{
 const xyz=[.08,.306,.038,.228,.326,.028,.205,.232,-.032,.075,.214,-.027],chart=[];
 for(let i=0;i<4;i++)chart.push([...xyz.slice(i*3,3*i+3),i===0||i===3?.21:.56,-.01,0]);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setIndex([0,1,2,0,2,3]);
 const spine=new T.Group(),rig=bindCairnline({spine,geometry:g,index:g.index.array,chart,L:1,raglan:true});
 g.computeVertexNormals();rig.frame();
 const named=n=>spine.children.find(m=>m.name.includes(n)).geometry.attributes.position;
 const sleeve=named('bias-cut raglan sleeve'),stitch=named('lapped raglan sleeve stitch');
 assert(sleeve.count>4&&stitch.count>4);
 const before=stitch.array.slice(),src=g.attributes.position;
 for(let i=0;i<src.count;i++)src.setZ(i,src.getZ(i)+(i%2?.015:-.008));
 g.computeVertexNormals();rig.frame();
 assert(stitch.array.some((q,i)=>Math.abs(q-before[i])>.002));
 assert(stitch.array.every(Number.isFinite));
});
