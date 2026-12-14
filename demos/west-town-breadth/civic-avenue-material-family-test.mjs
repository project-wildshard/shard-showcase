import assert from 'node:assert/strict';
import * as T from 'three';
import {harmonizeCivicAvenueMaterials} from './civic-avenue-material-family.mjs';
const scene=new T.Scene(),roots=['Main Street lease lots: dressed approaches, different roof frames','Guild Market: five working frontages'].map(name=>{
 const g=new T.Group();g.name=name;scene.add(g);return g;
});
const old=new T.MeshStandardMaterial(),geometry=new T.BoxGeometry(1,1,1);
for(const g of roots)for(const key of ['plaster','limestone','oak','tile','road','iron','copper']){
 const o=new T.Mesh(geometry,old);o.name='Rebuilt block '+key;g.add(o);
}
const a=harmonizeCivicAvenueMaterials(scene),m=roots[0].children[0];
assert(a.receipt.compatibleSurfaceBatches===14&&a.receipt.surfaceFamilies.length===7&&a.receipt.additionalColliders===0);
const shade={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <metalnessmap_fragment>'};
m.material.onBeforeCompile(shade);assert(shade.fragmentShader.includes('world')||shade.fragmentShader.includes('civicAvenueWorld'));
a.toggle(false);assert(m.material===old&&m.geometry===geometry);a.toggle(true);assert(m.material!==old&&m.geometry===geometry);
console.log(JSON.stringify(a.receipt,null,2));
