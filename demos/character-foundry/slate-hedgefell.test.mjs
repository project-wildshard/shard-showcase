import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {buildHedgefell} from './slate-hedgefell.mjs';
import {CHARACTER_STYLES,HAIR} from './appearance.mjs';
test('Hedgefell is separately selectable and generates short continuous-root fibres',()=>{
 const a=CHARACTER_STYLES.Slate,b=CHARACTER_STYLES.SlateHedgefell;
 for(const k of ['body','face','eyes','boots','ensemble'])assert.equal(b[k],a[k]);
 assert.notEqual(b.hair,a.hair);assert(HAIR.includes(b.hair));
 const pos=[],norm=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const a=2*Math.PI*i/64,e=.037+1.529*j/40,x=Math.sin(a)*Math.cos(e),y=Math.sin(e),z=Math.cos(a)*Math.cos(e);
  pos.push(.072*x,.043+.079*y,.078*z);norm.push(x,y,z);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('normal',new T.Float32BufferAttribute(norm,3));
 const m=buildHedgefell(new T.Group(),g,new T.MeshPhysicalMaterial({color:0x694c43}));
 const p=m.geometry.attributes.position;assert(p.count>10000);assert(p.array.every(Number.isFinite));assert(m.material.roughness>.69);
 m.geometry.computeBoundingBox();assert(m.geometry.boundingBox.min.y>.040&&m.geometry.boundingBox.max.y<.133);
});
