import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CHARACTER_STYLES,HAIR} from './appearance.mjs';
import {fitBramRidgeline} from './bram-ridgeline.mjs';
test('Bram keeps his original face, beard and equipment with a separate rooted matte crop',()=>{
 const base=CHARACTER_STYLES.BramGroom,alt=CHARACTER_STYLES.BramRidgeline;
 for(const k of ['body','face','eyes','facialHair','boots','ensemble'])assert.equal(alt[k],base[k]);
 assert.notEqual(alt.hair,base.hair);assert(HAIR.includes(alt.hair));
 const cap=new T.BufferGeometry(),pos=[],n=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){
  const a=2*Math.PI*i/64,e=.10+1.47*j/40,x=Math.sin(a)*Math.cos(e),y=Math.sin(e),z=Math.cos(a)*Math.cos(e);
  pos.push(.079*x,.040+.077*y,.084*z);n.push(x,y,z);
 }
 cap.setAttribute('position',new T.Float32BufferAttribute(pos,3));cap.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 const head=new T.Group(),fiber=fitBramRidgeline(head,cap,new T.MeshPhysicalMaterial({color:0x3e3328}));
 assert.equal(head.children.length,2);assert(fiber.material.roughness>.70);
 for(const mesh of head.children){assert(mesh.geometry.attributes.position.array.every(Number.isFinite));mesh.geometry.computeBoundingBox();assert(mesh.geometry.boundingBox.max.y<.142);}
});
