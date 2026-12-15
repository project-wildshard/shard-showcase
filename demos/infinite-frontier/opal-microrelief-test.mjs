import assert from 'node:assert/strict';
import {MeshStandardMaterial,ShaderLib,Vector2} from 'three';
import {coatFrontierLithology} from './frontier-lithology.mjs';
import {coatOpalTravertine,opalSurfaceRevision} from './opal-travertine.mjs';
const material=new MeshStandardMaterial(),s={uniforms:{},vertexShader:ShaderLib.standard.vertexShader,fragmentShader:ShaderLib.standard.fragmentShader};
coatFrontierLithology(material,new Vector2(0,0));coatOpalTravertine(material);material.onBeforeCompile(s);
assert(opalSurfaceRevision==='pitted-chalk-and-gravel');
assert(s.fragmentShader.includes('dFdx(micro)'));
assert(material.customProgramCacheKey().includes('physical-microrelief'));

assert(!/\b(?:float|vec3)\s+(patch|packed)\b/.test(s.fragmentShader));
