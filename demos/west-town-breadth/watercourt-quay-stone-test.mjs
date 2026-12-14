import assert from 'node:assert/strict';
import * as T from 'three';
import {paintWatercourtQuayStone} from './watercourt-quay-stone.mjs';
const scene=new T.Scene();
const stone=new T.MeshStandardMaterial(),base=new T.PlaneGeometry(5,31).rotateX(-Math.PI/2);
stone.name='native limestone';stone.onBeforeCompile=s=>s.uniforms.nativeWetness={value:.1};
const paths=[];
for(let j=0;j<3;j++){
 const mesh=new T.Mesh(base,stone);mesh.name='native road '+j;mesh.position.set(-37.3+j*2.2,.07,41);paths.push(mesh);scene.add(mesh);
}
const bridge=new T.Mesh(base,stone);bridge.name='original oak timber bridge planks';bridge.position.set(-38,.14,43);scene.add(bridge);
const outside=new T.Mesh(base,stone);outside.name='external road';outside.position.set(-37,.07,81);scene.add(outside);
const result=paintWatercourtQuayStone(scene,(x,z)=>.071+ .022*Math.sin(x*.71+z*.37));
assert.equal(result.receipt.paintedMeshes,3);assert.equal(result.receipt.materialVariants,1);
assert(result.receipt.originalFloorProbes>=135&&result.receipt.walkwayPreserved);
assert(paths.every(o=>o.geometry===base&&o.material===paths[0].material&&o.material!==stone));
assert(bridge.material===stone&&outside.material===stone);
const target=paths[0].material,s={
 uniforms:{},vertexShader:'#include <worldpos_vertex>',fragmentShader:'#include <normal_fragment_begin>'};
target.onBeforeCompile(s,{});
assert(s.uniforms.nativeWetness&&s.vertexShader.includes('wildQuay'));
assert(s.fragmentShader.includes('wqFace')&&s.fragmentShader.includes('diffuseColor.rgb'));
result.toggle(false);assert(paths.every(o=>o.material===stone));
result.toggle(true);assert(paths.every(o=>o.material===target));
