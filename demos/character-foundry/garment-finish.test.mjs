import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {anchorWeave,finish} from './garment-finish.mjs';
test('moving fabric keeps yarn coordinates while static cloth shares its own material',()=>{
 const mat=finish(0x716757,'linen'),geom=new T.PlaneGeometry(.1,.3);
 const mesh=new T.Mesh(geom,mat),tile=new T.Mesh(geom.clone(),mat);
 const neutral=Float32Array.from(geom.attributes.position.array);
 anchorWeave(mesh,neutral);
 const anchored=mesh.material;
 geom.attributes.position.setXYZ(0,9,9,9);
 assert.notEqual(anchored,mat);
 assert.equal(tile.material,mat);
 assert.notEqual(anchored.customProgramCacheKey(),mat.customProgramCacheKey());
 assert.equal(geom.getAttribute('wardrobeRest').getX(0),neutral[0]);
 anchorWeave(tile,Float32Array.from(tile.geometry.attributes.position.array));
 assert.equal(tile.material,anchored);
 const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 anchored.onBeforeCompile(shader);
 assert.match(shader.vertexShader,/kitRest=wardrobeRest/);
});

test('forged plate and textile mail do not replace the legacy steel shader',()=>{
 const mat=(k)=>finish(0x68777a,k);
 const compile=(m)=>{
  const sh={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
  m.onBeforeCompile(sh);
  return sh.fragmentShader;
 };
 const steel=mat('steel'),forge=mat('forged'),mail=mat('mail');
 assert.ok(forge.roughness>steel.roughness);
 assert.ok(mail.roughness>forge.roughness);
 assert.equal(new Set([steel,forge,mail].map(m=>m.customProgramCacheKey())).size,3);
 assert.match(compile(forge),/float forgedBend/);
 assert.match(compile(mail),/float linkPattern/);
 assert.doesNotMatch(compile(steel),/forgedBend|linkPattern/);
});

test('silk has directional low-metal luster and stays distinct from the velvet substrate',()=>{
 const silk=finish(0x745780,'silk'),velvet=finish(0x3e334e,'velvet');
 assert.equal(silk.metalness,0);
 assert.equal(silk.anisotropy,0); // trim geometry can lack stable UV tangents
 assert.ok(silk.sheen>0&&silk.sheen<velvet.sheen);
 assert.ok(silk.roughness<velvet.roughness);
 assert.equal(velvet.anisotropy,0);
 const sample={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 silk.onBeforeCompile(sample);
 assert.match(sample.fragmentShader,/satinWarp/);
 assert.doesNotMatch(sample.fragmentShader,/float pile/);
});

test('carved bone retains a matte nonmetallic grain separate from pearl',()=>{
 const bone=finish(0xd8c2a1,'bone'),pearl=finish(0xd8c2a1,'pearl');
 assert.equal(bone.metalness,0);
 assert.ok(bone.roughness>pearl.roughness+.24);
 const sample={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 bone.onBeforeCompile(sample);
 assert.match(sample.fragmentShader,/float chalk=/);
 assert.doesNotMatch(sample.fragmentShader,/float tide=/);
});

test('cast bronze catches light without borrowing the steel oxide shader',()=>{
 const bronze=finish(0xad8b56,'bronze'),steel=finish(0xad8b56,'steel');
 assert.ok(bronze.roughness>steel.roughness);
 assert.notEqual(bronze.customProgramCacheKey(),steel.customProgramCacheKey());
 const sample={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 bronze.onBeforeCompile(sample);
 assert.match(sample.fragmentShader,/float tarnish=/);
 assert.doesNotMatch(sample.fragmentShader,/float hammer=/);
});

test('wool uses soft nap without the linen weave shader',()=>{
 const wool=finish(0x69776f,'wool'),linen=finish(0x69776f,'linen');
 assert.ok(wool.sheen>linen.sheen);
 const shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
 wool.onBeforeCompile(shader);
 assert.match(shader.fragmentShader,/float heather/);
 assert.doesNotMatch(shader.fragmentShader,/float linenTwill/);
});
