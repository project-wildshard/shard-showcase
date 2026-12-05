import assert from 'node:assert/strict';
import * as T from 'three';
import {awningDatum,awningShape,buildJoinedCanopy} from './joined-canopy.mjs';
const cover=buildJoinedCanopy();
cover.position.set(0,3.01,.19);
cover.updateMatrixWorld(true);
const b=new T.Box3().setFromObject(cover,true);
assert.ok(b.min.y>2.53&&b.max.y<3.47&&b.max.z<1.60);
assert.ok(b.min.x<-3.49&&b.max.x>3.49);
const cloth=cover.getObjectByName('Continuous sloped cloth');
const hem=cover.getObjectByName('Single stitched valance');
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0);
let n=0,min=Infinity,max=-Infinity;
for(const x of [-3.36,-2.48,-1.47,-.92,-.48,0,.69,1.16,1.72,2.22,2.74,3.33]){
 for(const z of [.31,.49,.75,1.00,1.29,1.48]){
  ray.set(new T.Vector3(x,3.8,z),down);
  const hits=ray.intersectObject(cloth);
  assert.ok(hits.length, `Cloth coverage gap at ${x}, ${z}`);
  assert.ok(hits[0].point.y>2.91);
  n++;
  min=Math.min(min,hits[0].point.y);max=Math.max(max,hits[0].point.y);
 }
}
const p=cloth.geometry.attributes.position,q=hem.geometry.attributes.position;
const N=111,first=p.count-N;
for(let i=0;i<N;i++){
 assert.ok(Math.abs(p.getX(first+i)-q.getX(i))+Math.abs(p.getY(first+i)-q.getY(i))+Math.abs(p.getZ(first+i)-q.getZ(i))<1e-8);
 const x=awningShape.left+(awningShape.right-awningShape.left)*i/(N-1);
 assert.ok(awningDatum(x,0)[1]-awningDatum(x,1)[1]>.48);
}
const shell={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
hem.material.onBeforeCompile(shell);
assert.ok(shell.fragmentShader.includes('float tape='));
console.log(JSON.stringify({canopy:cover.userData.canopy,roofRays:n,clearance:[min,max],bounds:[b.min.toArray(),b.max.toArray()],joinedHemVertices:N,
 triangles:(cloth.geometry.index.count+hem.geometry.index.count)/3}));
