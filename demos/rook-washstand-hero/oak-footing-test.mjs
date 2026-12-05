import assert from 'node:assert/strict';
import * as T from 'three';
import {buildSluiceTerrace} from './sluice-terrace.mjs';
import {rootCourses,seatOakRootGeometry} from './oak-footing.mjs';
const sw=(x,z)=>.45+.012*(x-26.95)-.025*(z+5.37);
const courses=rootCourses(sw),skeins=seatOakRootGeometry(sw);
assert.equal(courses.length,6);
for(const [i,{pts,radii,ground}] of courses.entries()){
 const d=pts.length-1;
 assert.ok(pts[0].y-ground[0]>.155);
 assert.ok(pts[d].y<ground[d]-.025&&radii[d]<.022);
 assert.ok(pts[0].distanceTo(pts[d])>.8&&pts[0].distanceTo(pts[d])<1.6);
 assert.ok(radii[0]>.14&&radii[d]<radii[0]*.12);
 const g=skeins[i].g, p=g.attributes.position,n=g.attributes.normal;
 assert.ok(g.index.count/3===144&&p.count===81);
 const at=new T.Vector3().fromBufferAttribute(p,9),normal=new T.Vector3().fromBufferAttribute(n,9);
 const out=at.sub(pts[1]).normalize();
 assert.ok(normal.dot(out)>.7,'Root skin must face outward');
}
const old=buildSluiceTerrace(true),bed=buildSluiceTerrace(true,true);
assert.deepEqual(old.userData.terrace,bed.userData.terrace);
assert.equal(old.userData.oakLeaves,bed.userData.oakLeaves);
const oldMeshes=new Map(old.children.map(m=>[m.name,m]));
for(const o of bed.children.filter(m=>m.name!=='Sluice terrace bark')){
 const q=oldMeshes.get(o.name);assert.ok(q);
 assert.deepEqual(o.geometry.attributes.position.array,q.geometry.attributes.position.array);
}
const bark=bed.getObjectByName('Sluice terrace bark').geometry.attributes.position.array;
const prior=old.getObjectByName('Sluice terrace bark').geometry.attributes.position.array;
assert.deepEqual(bark.slice(bark.length-prior.length),prior);
const increase=(bark.length-prior.length)/9;
assert.equal(increase,864);
const dirt=bed.getObjectByName('Sluice terrace earth');
const shell={vertexShader:'#include <begin_vertex>',fragmentShader:'#define STANDARD\n#include <color_fragment>\n#include <normal_fragment_maps>'};
dirt.material.onBeforeCompile(shell);
assert.ok(/\n\s*#define STANDARD/.test(shell.fragmentShader)&&shell.fragmentShader.includes('distanceToSeat'));
console.log(JSON.stringify({oakFooting:bed.userData.oakFooting,addedRootTriangles:increase,unchangedStructure:true,retainedTrunk:true,terrainBounds:bed.userData.terrace.bounds}));
