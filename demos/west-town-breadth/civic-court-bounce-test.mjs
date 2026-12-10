import * as T from 'three';
import assert from 'node:assert/strict';
import {fitCivicCourtBounce} from './civic-court-bounce.mjs';

const scene=new T.Scene(), original=new T.MeshStandardMaterial({name:'stone'});
original.onBeforeCompile=s=>{s.fragmentShader='// retained finish\n'+s.fragmentShader;};
const geom=new T.BoxGeometry(1,1,1);
function mesh(x,y,z,mat=original){
 const m=new T.Mesh(geom,mat);m.position.set(x,y,z);scene.add(m);return m;
}
const stone=mesh(-39,.3,0),lane=mesh(-14,4,7),park=mesh(-94,1,55),
 outside=mesh(-3,1,0),above=mesh(-39,14,0);
const glass=new T.MeshStandardMaterial({name:'Rebuilt block glass'});
const window=mesh(-14,4,7,glass);
const proof=fitCivicCourtBounce({T,scene});
assert.equal(proof.meshes,2);
assert.equal(proof.materials,1);
assert.equal(scene.children.length,6);
assert.notEqual(stone.material,original);
assert.equal(stone.material,lane.material);
assert([park,outside,above].every(o=>o.material===original));
assert.equal(window.material,glass);
assert(scene.children.every(o=>o.geometry===geom));
assert.equal(proof.lightsAdded,0);
const vert='#include <worldpos_vertex>',
 frag='#include <roughnessmap_fragment>\n#include <lights_fragment_end>';
const s={vertexShader:vert,fragmentShader:frag};
stone.material.onBeforeCompile(s,null);
assert(s.vertexShader.includes('modelMatrix*vec4(transformed,1.)'));
assert(s.fragmentShader.includes('// retained finish'));
assert(s.fragmentShader.includes('reflectedLight.indirectDiffuse+='));
assert(s.fragmentShader.includes('if(cg>0.'));
assert(!original.customProgramCacheKey().includes('civic-court-bounce-v1/'));
console.log(JSON.stringify({syntheticScope:proof,originalShaderRetained:true,materialsSharedOnlyInScope:true},null,2));
