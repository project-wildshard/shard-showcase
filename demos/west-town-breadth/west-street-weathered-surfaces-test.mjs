import assert from 'node:assert/strict';
import * as T from 'three';
import {repairWestStreetSurfaces} from './west-street-weathered-surfaces.mjs';
const scene=new T.Scene(),rows=[];
for(const name of ['West Gate and four Zip House warehouse faces','Main Street lease lots: dressed approaches, different roof frames','West Gate trade street · signed working porch sequence']){
 const g=new T.Group();g.name=name;scene.add(g);
 for(const family of ['plaster','limestone','oak','tile','iron']){
  const geometry=new T.BoxGeometry(),m=new T.MeshStandardMaterial(),o=new T.Mesh(geometry,m);
  const key=m.customProgramCacheKey();
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nfloat oldFinish=1.;');};
  o.name='Rebuilt block '+family;g.add(o);rows.push({o,m,geometry,key,family});
 }
}
let groups=scene.children;
const s=repairWestStreetSurfaces(scene);
assert.equal(s.receipt.surfaceBatches,15);assert.equal(s.receipt.extraDraws+s.receipt.addedCollision,0);
const defaultFrag=T.ShaderLib.standard.fragmentShader, defaultVert=T.ShaderLib.standard.vertexShader;
for(const {o,m,geometry,family} of rows){
 assert.equal(o.geometry,geometry);assert.notEqual(o.material,m);
 assert.equal(o.material.customProgramCacheKey(),m.customProgramCacheKey()+'|west-street-wear-v1|'+({plaster:'lime',limestone:'stone',oak:'oak',tile:'tile',iron:'iron'}[family]));
 const shader={vertexShader:defaultVert,fragmentShader:defaultFrag};
 o.material.onBeforeCompile(shader);
 assert(shader.vertexShader.includes('wsWorld=(modelMatrix*vec4(transformed,1.)).xyz'));
 assert(shader.fragmentShader.includes('oldFinish=1.'));
 assert(shader.fragmentShader.includes('dFdx(wsHeight)*wsR1'));
 assert(shader.fragmentShader.indexOf('float wsHeight=0.;')<shader.fragmentShader.indexOf('dFdx(wsHeight)*wsR1'));
 assert.equal((shader.fragmentShader.match(/float wsHeight=/g)||[]).length,1);
}
s.toggle(false);assert(rows.every(v=>v.o.material===v.m));
scene.remove(groups.at(-1));assert.throws(()=>repairWestStreetSurfaces(scene),/Missing established street surface scope/);
console.log('15 mock signed batches; five shader families, retained native hook/geometries, reversible material toggle');
