import assert from 'node:assert/strict';
import {MeshStandardMaterial,ShaderLib,Vector2} from 'three';
import {coatFrontierLithology} from './frontier-lithology.mjs';

const origin=new Vector2(),base=new MeshStandardMaterial({vertexColors:true}),mat=coatFrontierLithology(base,origin);
assert.equal(mat,base);
const shader={vertexShader:ShaderLib.standard.vertexShader,fragmentShader:ShaderLib.standard.fragmentShader,uniforms:{}};
mat.onBeforeCompile(shader);
assert.match(shader.vertexShader,/modelMatrix\*vec4\(transformed,1\.\)/);
assert.equal(shader.uniforms.frontierOrigin.value,origin);
origin.set(2**18,-(2**18));
assert.equal(shader.uniforms.frontierOrigin.value.x,2**18);
assert.equal(shader.uniforms.frontierOrigin.value.y,-(2**18));
assert.match(shader.fragmentShader,/roughnessFactor=mix/);
assert.match(shader.fragmentShader,/dFdx\(p\)/);
assert.match(mat.customProgramCacheKey(),/frontier-.*lithology/);
console.log('Material patches real Three.js templates with a shared mutable world origin.');
