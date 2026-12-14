import assert from 'node:assert/strict';
import * as T from 'three';
import {dressCrossTownRoadCourses} from './cross-town-road-courses.mjs';
const scene=new T.Scene(), ground=[], material=new T.MeshStandardMaterial();
for(const z of [-29,-9,12,40]){
 const g=new T.Mesh(new T.BoxGeometry(9,.02,25),material);
 g.name='Native stone setts';g.position.set(-95,.03,z);scene.add(g);ground.push(g);
}
const hidden=new T.Mesh(new T.BoxGeometry(8,5,13),material);hidden.name='Reservoir water surface';hidden.position.set(-95,.4,-39);scene.add(hidden);
const overlay=dressCrossTownRoadCourses(scene,{route:{length:142,samples:693}});
assert.equal(overlay.receipt.materialBatches,4);
assert.equal(overlay.receipt.materialFamilies,1);
assert.equal(hidden.material,material);
for(const o of ground){
 assert.notEqual(o.material,material);
 const s={vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};
 o.material.onBeforeCompile(s);
 assert(s.vertexShader.includes('ctCourseWorld=(modelMatrix*vec4(transformed,1.)).xyz;'));
 assert(s.fragmentShader.includes('ctHeight=streetCourse*'));
 assert(s.fragmentShader.indexOf('ctHeight=streetCourse*')<s.fragmentShader.indexOf('dFdx(ctHeight)'));
}
overlay.toggle(false);assert(ground.every(o=>o.material===material));
assert.throws(()=>dressCrossTownRoadCourses(scene,{route:{length:121}}),/Signed Movers/);
console.log('Four signed road batches share one projected material, with original geometries protected');
