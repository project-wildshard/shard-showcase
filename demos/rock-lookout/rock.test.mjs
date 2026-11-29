import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Raycaster,Vector3} from 'three';
import {site,rim,trailZ,trailY,topY,buildLookout} from './rock.mjs';

test('The 2.28 m trail surface stays continuous and opens onto the 16 m bench origin',()=>{
 const g=buildLookout();g.updateMatrixWorld(true);
 const rc=new Raycaster();
 for(let q=0;q<=40;q++){
   const x=site.trailMin+(site.trailMax-site.trailMin)*q/40;
   const y=trailY(x),z=trailZ(x);
   if(q>0)assert.ok(Math.abs(y-trailY(x-.5))<.065);
   for(const dx of [-site.footHalf,0,site.footHalf]){
     assert.equal(topY(x,z+dx),y);
     rc.set(new Vector3(x,21,z+dx),new Vector3(0,-1,0));
     const h=rc.intersectObject(g.children[0],false)[0];
     assert.ok(h&&Math.abs(h.point.y-y)<.081,JSON.stringify({x,z:z+dx,y,hit:h?.point.y}));
   }
 }
 assert.deepEqual(site.bench,[0,16,0]);
 assert.equal(topY(site.bench[0],site.bench[2]),16);
});
test('Cliff mesh starts at the same riven rim as the top mesh',()=>{
 const g=buildLookout(), [top,wall]=g.children;
 const a=top.geometry.attributes.position,b=wall.geometry.attributes.position;
 for(let i=0;i<113;i++){
   assert.equal(a.getX(a.count-113+i),b.getX(i));
   assert.equal(a.getY(a.count-113+i),b.getY(i));
   assert.equal(a.getZ(a.count-113+i),b.getZ(i));
 }
 assert.ok(rim(0)[0]>5);
});
