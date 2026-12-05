import assert from 'node:assert/strict';
import * as T from 'three';
import {stoneRillGeometry,installStoneRill} from './stone-rill.mjs';
import {runoffPoint} from './wash-runoff.mjs';
const scene=new T.Scene(),g=stoneRillGeometry(),proof=installStoneRill(scene,{value:0});
assert.equal(proof.blocks,7);
assert.equal(proof.triangles,1680);
const pos=g.attributes.position,n=g.attributes.normal;
assert.equal(pos.count,1001);
assert.ok([...pos.array,...n.array].every(Number.isFinite));
const [lo,hi]=proof.bounds;
assert.ok(lo[1]<.06&&hi[1]>.09&&hi[1]<.102);
assert.ok(lo[0]>-4.59&&hi[0]<-2.65&&hi[2]<-2.79);
assert.ok(Math.hypot(proof.drainApproach[0]+4.54,proof.drainApproach[1]+2.83)<.12);
const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),target=scene.children[0];
const rayY=(x,z)=>{
 ray.set(new T.Vector3(x,1,z),down);
 const result=ray.intersectObject(target)[0];
 assert.ok(result,`Missing stone surface at ${x},${z}`);
 return result.point.y;
};
let minDepth=Infinity,maxDepth=0;
for(const f of [.061,.21,.35,.51,.65,.78,.901]){
 const [x,z]=runoffPoint(f),[a,b]=runoffPoint(f-.014),[c,d]=runoffPoint(f+.014);
 const h=Math.hypot(c-a,d-b),nx=(d-b)/h,nz=-(c-a)/h;
 const span=f>.87?.072:.096;
 const floor=rayY(x,z),left=rayY(x-nx*span,z-nz*span),right=rayY(x+nx*span,z+nz*span);
 const depth=(left+right)/2-floor;
 minDepth=Math.min(minDepth,depth);maxDepth=Math.max(maxDepth,depth);
 assert.ok(depth>.0055&&depth<.020,{f,depth,floor,left,right});
}
console.log(JSON.stringify({...proof,sections:7,
 depthM:[+minDepth.toFixed(4),+maxDepth.toFixed(4)]}));
