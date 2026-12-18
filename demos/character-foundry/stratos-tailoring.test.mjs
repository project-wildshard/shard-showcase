import * as T from 'three';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {stratosTwill,sailClasp} from './stratos-tailoring.mjs';

test('the front and bias-cut wool use authored cloth UVs with filtered twill and no metal response',()=>{
 const face=stratosTwill(0xbab09a,-.14),bias=stratosTwill(0x23484c,.49,true);
 const shaders=[face,bias].map(material=>{
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <normal_fragment_maps>'};
  material.onBeforeCompile(shader);
  assert.equal(material.metalness,0);
  assert(material.userData.surfaceUV);
  assert(shader.vertexShader.includes('stPattern=uv;'));
  assert(shader.fragmentShader.includes('fwidth(q)'));
  assert(shader.fragmentShader.includes('dFdx(microLift)'));
  return shader;
 });
 assert.notEqual(shaders[0].uniforms.stCloth.value.x,shaders[1].uniforms.stCloth.value.x);
});
test('the single sail clasp is constructed with a flexible backing and low profile metal',()=>{
 const seen=[],edges=[];
 const root=new T.Group();
 sailClasp(root,(x,y,d)=>[x,y,d],{
  surface(p,m,s){
   const points=[s(0,0),s(.5,.5),s(1,1)];assert(points.flat().every(Number.isFinite));
   seen.push({m,points});const o=new T.Group();p.add(o);return o;
  },
  strip(p,m,points){ edges.push({p,m,points}); }
 });
 assert.equal(seen.length,3);assert.equal(edges.length,3);
 assert.equal(seen[0].m.metalness,0);
 assert(seen.slice(1).every(({m,points})=>m.metalness>.70&&points.every(o=>o[2]<.0045)));
});
