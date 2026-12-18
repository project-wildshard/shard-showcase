import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {pewterPage,sculptVeyra,veyraBody,veyraStyle} from './veyra-study.mjs';
import {FACES,HAIR} from './appearance.mjs';
import {CATALOG} from './catalog.mjs';
test('Veyra card and Glass Choir ensemble reference editable, equip-ready inputs',()=>{
 assert(veyraBody.feminine&&veyraBody.height>1.6);assert(FACES[veyraStyle.face]&&HAIR.includes(veyraStyle.hair));
 assert.equal(CATALOG.find(x=>x.id===veyraStyle.ensemble)?.status,'prototype');
});
test('localized Veyra facial study does not detach the cornea rim or neck seam',()=>{
 for(const [x,y,z] of [[.0308,.0113,.070],[0,-.13,.03],[-.0308,.0113,.070]]){
  const out=[x,y,z];sculptVeyra(out,0,x,y,z);out.forEach((a,i)=>assert(Math.abs(a-[x,y,z][i])<.0001));
 }
 const cheek=[.047,-.015,.074],out=[...cheek];sculptVeyra(out,0,...cheek);assert(out[0]-cheek[0]>.001);
});
test('the bob uses section geometry and tapering tips, including a distinct user-selected pigment',()=>{
 const silver=new T.Group(),dark=new T.Group();pewterPage(silver,4);pewterPage(dark,0);
 assert.equal(silver.children.length,3);
 assert.notEqual(silver.children[0].material.color.getHex(),dark.children[0].material.color.getHex());
 for(const m of silver.children){m.geometry.computeBoundingBox();const box=m.geometry.boundingBox;
  assert(box.max.y<.15&&box.min.y>-.13);assert(box.min.x<-.059&&box.max.x>.059);assert(m.geometry.index.count>1000);}
});
