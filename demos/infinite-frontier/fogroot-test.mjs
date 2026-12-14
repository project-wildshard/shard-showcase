import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {TILE,NEAR,MID,FAR,renderedHeight,groundAtWalk,move} from './world.mjs';
import {fogrootStrength,forestEntry,forestPathAt} from './fogroot-field.mjs';
import {rootedFogroot} from './fogroot-canopy.mjs';
import {forestFloor} from './fogroot-floor.mjs';
const tiles=[[4,14,NEAR,0],[4,13,NEAR,1],[3,14,NEAR,1],[3,15,MID,2],[5,16,FAR,3]];
const tmp=new Matrix4(),position=new Vector3(),all=[0,0];let triangles=0,measured=0;
for(const [cx,cz,n,ring] of tiles){
 const a=rootedFogroot(cx,cz,n,ring),b=forestFloor(cx,cz,n,ring);
 assert.deepEqual(a.total,rootedFogroot(cx,cz,n,ring).total);
 all[0]+=a.total;all[1]+=b.count;
 for(const {root,depth} of [{root:a.root,depth:.19},{root:b.root,depth:.028}])for(const g of root.children){
  assert(g.geometry.attributes.position.array.every(Number.isFinite));
  triangles+=g.geometry.index.count*g.count/3;
  for(let j=0;j<g.count;j++){
   g.getMatrixAt(j,tmp);position.setFromMatrixPosition(tmp);
   const x=cx*TILE+position.x,z=cz*TILE+position.z,u=renderedHeight(cx,cz,x,z,n);
   assert(Math.abs(position.y+depth-u)<.00021);
   assert(fogrootStrength(x,z)>0);
   measured++;
  }
 }
}
assert(all[0]>120&&all[1]>180&&triangles<900000);
assert(!rootedFogroot(0,0,NEAR,0).total);
const start=forestEntry['fogroot-trail'];
let q={...start,y:groundAtWalk(start.x,start.z),vy:0};
for(let j=0;j<150;j++)q=move(q,{forward:true,back:false,fast:false,left:false,right:false,jump:false},.046,groundAtWalk);
const m=Math.hypot(q.x-start.x,q.z-start.z);
assert(m>60&&forestPathAt(q.x,q.z)<2.6);
console.log(JSON.stringify({trees:all[0],ferns:all[1],rootPositions:measured,activeGeometryTriangles:triangles,simulatedTrailMetres:m,unmodifiedGround:true}));
