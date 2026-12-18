import test from 'node:test';import assert from 'node:assert/strict';import * as T from 'three';
import {addFluxBob,fluxPart,fluxPoint} from './liora-flux-bob.mjs';
test('Flux bob is a continuous part-to-hem sheet with a pinned crown and mobile ends',()=>{
 const p=[],n=[];
 for(let j=0;j<=40;j++)for(let i=0;i<=64;i++){const a=i/64*Math.PI*2,v=j/40*Math.PI*.49,x=Math.sin(a)*Math.cos(v),y=Math.sin(v),z=Math.cos(a)*Math.cos(v);p.push(x*.083,y*.086+.039,z*.092);n.push(x,y,z);}
 const cap=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('normal',new T.Float32BufferAttribute(n,3));
 const head=new T.Group(),g=addFluxBob(head,cap),P=g.geometry.attributes.position;
 assert.equal(head.children.length,1);assert(P.array.every(Number.isFinite));
 for(let t=0;t<=1;t+=.02)assert(fluxPoint(cap,0,t).distanceTo(fluxPoint(cap,1,t))<1e-6);
 assert(Math.abs(fluxPart(.25)-fluxPart(.8))>.01);
 const crown=P.array.slice(0,163*3),tips=P.array.slice(-163*3);
 head.userData.fitGroom(1.05,true);
 assert.deepEqual(P.array.slice(0,163*3),crown);assert.notDeepEqual(P.array.slice(-163*3),tips);
});
