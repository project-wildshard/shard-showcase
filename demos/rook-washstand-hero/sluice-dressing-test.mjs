import assert from 'node:assert/strict';
import * as T from 'three';
import {buildLandmark as original} from '../rook-sluice/sluice.mjs';
import {buildLandmark as dressed} from './sluice-slate.generated.mjs';

const a=original(new T.Scene()),b=dressed(new T.Scene(),true);
a.updateMatrixWorld(true);b.updateMatrixWorld(true);
const box=r=>new T.Box3().setFromObject(r,true);
assert.ok(box(a).equals(box(b)),'Do not enlarge or relocate the visible landmark');
assert.deepEqual(a.position.toArray(),b.position.toArray());
assert.equal(a.rotation.y,b.rotation.y);
const ray=new T.Raycaster();
let clearSampleCount=0,hits=[];
for(const x of [-.87,-.435,0,.435,.87])for(const y of [.52,1.37,2.18,2.54]){
 for(const g of [a,b]){
  const from=g.localToWorld(new T.Vector3(x,y,2.3));
  const to=g.localToWorld(new T.Vector3(x,y,-2.6));
  ray.set(from,to.sub(from).normalize());ray.far=4.9;
  assert.equal(ray.intersectObject(g,true).length,0);
 }
 clearSampleCount++;
}
for(const side of [-1,1]){
 const from=b.localToWorld(new T.Vector3(.19,4.72,-.71+side*1.65));
 const to=b.localToWorld(new T.Vector3(.19,4.72,-.71));
 ray.set(from,to.sub(from).normalize());ray.far=1.64;
 const hit=ray.intersectObject(b,true)[0];
 assert.ok(hit);
 const depth=b.worldToLocal(hit.point.clone()).z+.71;
 assert.ok(Math.abs(depth)> .17&&Math.abs(depth)<.373,'First surface behind the stone face');
 hits.push(depth);
}
const stone=b.children[0].children.find(o=>o.material.name==='Wet-cut stone for the sluice gate');
assert.ok(stone&&stone.material.vertexColors);
const glsl={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
stone.material.onBeforeCompile(glsl);
assert.ok(glsl.fragmentShader.includes('sluiceGateNoise')&&glsl.vertexShader.includes('gateP=position'));
const roof=b.children[0].children.find(o=>o.material.vertexColors&&o!==stone);
assert.ok(roof);assert.equal(roof.geometry.index.count/3,304);
const attr=roof.geometry.getAttribute('normal');
for(let i=0;i<attr.count;i++)assert.ok(attr.getY(i)>.12,'Slate facets face upward');
console.log(JSON.stringify({gateDressing:b.userData.gateDressing,bounds:[box(b).min.toArray(),box(b).max.toArray()],clearSampleCount,firstLouverDepth:hits}));
