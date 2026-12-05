import assert from 'node:assert/strict';
import * as T from 'three';
import {dressOuterVerges} from './outer-verges.mjs';
const fresh=()=>{
 const scene=new T.Scene(),base=new T.Group();
 const m=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({name:'meadow',color:'#929779'}));
 m.rotation.x=-Math.PI/2;base.add(m);scene.add(base);
 const proof=dressOuterVerges({scene,base,floorY:()=>0});
 assert.notEqual(m.material.name,'meadow');
 return proof;
};
const got=fresh();assert.deepEqual(got,fresh());
assert.ok(got.visualOnly);
assert.equal(got.pockets.length,6);
assert.equal(got.relief.length,2);
assert.equal(got.draws,4);
assert.ok(got.trees.length>=15);
for(const t of got.trees){
 const p=got.pockets.find(x=>x.gate===t.gate&&t.center[0]>=x.limits[0]&&t.center[0]<=x.limits[1]&&t.center[2]>=x.limits[2]&&t.center[2]<=x.limits[3]);
 assert.ok(p&&t.laneOffset>=p.minimumCentreOffset);
 assert.ok(t.laneOffset-.4*t.height>=3.9);
}
assert.ok(got.relief[0].rect[3]<-132,'North relief must stay past all yard rectangles');
assert.ok(got.relief[1].rect[1]<-228,'West relief must stay behind The Rock footprint');
console.log(JSON.stringify({pockets:got.pockets.length,trees:got.trees.length,meshTriangles:got.treeTriangles,draws:got.draws}));
