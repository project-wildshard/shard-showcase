import assert from 'node:assert/strict';
import * as T from 'three';
import {buildWorkshop} from './workshop.mjs';
import {buildServiceArcade} from './service-arcade.mjs';
import {shopLink,linkedWallBands} from './shop-link.mjs';
const mesh=(linked)=>{
 const g=new T.Group();
 g.add(buildWorkshop(true,true,linked),buildServiceArcade(linked));
 g.updateMatrixWorld(true);
 return g;
};
const closed=mesh(false),open=mesh(true);
function h(g,y,z) {
 const r=new T.Raycaster(new T.Vector3(1.53,y,z),new T.Vector3(-1,0,0),0,2.0);
 return r.intersectObject(g,true).filter(v=>v.point.x>1.032&&v.point.x<1.26);
}
const samples=[];
for(const y of [.72,1.04,1.39,1.81])for(const z of [-1.34,-1.67,-1.96,-2.28,-2.67]){
 assert.ok(h(closed,y,z).length>0,[y,z,'existing side walls close the partition']);
 assert.equal(h(open,y,z).length,0,[y,z,'new sight line stays clear of both room liners']);
 samples.push([y,z]);
}
for(const [y,z] of [[1.3,-.7],[1.3,-3.13],[2.3,-1.7],[2.22,-2.58]])
 assert.ok(h(open,y,z).length>0,[y,z,'head and outer piers remain solid']);
assert.equal(linkedWallBands(0,-3.4,0,2.7).length,4);
const linked=open.children[1].userData.arcade;
assert.deepEqual(linked.sharedPassage,shopLink);
assert.deepEqual(open.children[0].userData.bellows,closed.children[0].userData.bellows);
console.log(JSON.stringify({sharedPassage:shopLink,sightRays:samples.length,solidControlRays:4,workpiece:linked.workpiece}));
