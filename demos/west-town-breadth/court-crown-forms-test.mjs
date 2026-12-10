import assert from 'node:assert/strict';
import * as T from 'three';
import {seedCourtTrees} from './court-trees.mjs';
const floorY=()=>.061;
const includePockets=new Set(['north lime tree','stable service pear']);
const oldScene=new T.Scene(),newScene=new T.Scene();
const old=seedCourtTrees({scene:oldScene,lots:[],floorY,includePockets});
const newTrees=seedCourtTrees({scene:newScene,lots:[],floorY,includePockets,advancedCrowns:true});
assert.equal(old.pockets.length,2);
assert.equal(newTrees.addedMeshes,old.addedMeshes);
assert.equal(newTrees.collidersChanged,false);
assert.equal(newTrees.triangles<70000,true);
for(const [i,tree] of newTrees.pockets.entries()){
 const {revised,...root}=tree;
 assert.deepEqual(root,old.pockets[i]);
 assert.ok(revised.crownBase>2.37&&revised.maximumCrownRadius<=2.05);
 assert.ok(revised.shoots>=52&&revised.leaves>=1800);
}
assert.ok(newTrees.pockets[0].revised.maximumCrownRadius/newTrees.pockets[1].revised.maximumCrownRadius>1.4);
const data=scene=>scene.children[0].children[0].geometry.attributes.position.array;
assert.deepEqual(data(oldScene),data(newScene));
console.log(JSON.stringify({oldTriangles:old.triangles,newTriangles:newTrees.triangles,trees:newTrees.pockets}));
