import assert from 'node:assert/strict';
import * as T from 'three';
import {fitTownSurfaceFabric} from './town-surface-fabric.mjs';
const scene=new T.Group(), box=new T.BoxGeometry(1,2,3);
const lime=new T.MeshStandardMaterial({name:'W0b ivory · worked lime',color:'#959078',roughness:.8});
const path=new T.MeshStandardMaterial({name:'W0b path · settled joints'});
const textured=new T.MeshStandardMaterial({name:'W0b stone',map:new T.Texture()});
const other=new T.MeshStandardMaterial({name:'W0b glass'});
const a=new T.Mesh(box,lime), b=new T.Mesh(box,[path,other,lime,textured]);
const c=new T.InstancedMesh(box,lime,1);a.position.x=-92;
const hidden=new T.Group();hidden.visible=false;const hiddenMesh=new T.Mesh(box,lime);hidden.add(hiddenMesh);
lime.customProgramCacheKey=()=>"test-stock";lime.onBeforeCompile=s=>{s.fragmentShader="// stock shader\n"+s.fragmentShader;};
scene.add(a,b,c,hidden);
const r=fitTownSurfaceFabric(scene);
assert.deepEqual(r,{materials:{'W0b ivory':2,'W0b path':1},meshes:2,geometryChanged:false,artReviewOnly:true});
assert.equal(a.material,b.material[2]);assert.notEqual(a.material,lime);
assert.equal(box,a.geometry);assert.equal(box,b.geometry);
assert.equal(a.position.x,-92);assert.equal(c.material,lime);assert.equal(hiddenMesh.material,lime);
assert.equal(a.material.color.getHex(),lime.color.getHex());
assert.equal(lime.roughness,.8);
assert.equal(b.material[1],other);assert.equal(b.material[3],textured);
const fake={
 vertexShader:'#include <worldpos_vertex>',
 fragmentShader:'#include <roughnessmap_fragment>\n#include <normal_fragment_maps>'
};
a.material.onBeforeCompile(fake);
assert.match(fake.vertexShader,/modelMatrix\*vec4\(transformed/);
assert.match(fake.fragmentShader,/dFdx\(wtBump\)/);
assert.match(fake.fragmentShader,/stock shader/);
assert.match(a.material.customProgramCacheKey(),/test-stock/);
assert.notEqual(a.material.customProgramCacheKey(),b.material[0].customProgramCacheKey());
console.log('Surface fabric keeps stock geometry, transforms, and untargeted materials; material clones share their original.');
