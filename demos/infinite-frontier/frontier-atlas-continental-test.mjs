import assert from 'node:assert/strict';
import {CONTINENTAL_ATLAS_SPAN,atlasSpans,atlasToPixel,atlasToWorld,continentalLandmarks,drawFrontierAtlas} from './frontier-atlas-model.mjs';
const D={x:-285,z:-425,span:CONTINENTAL_ATLAS_SPAN,width:298,height:180};
assert(atlasSpans.includes(D.span)&&D.span>600000);
for(const a of continentalLandmarks){
 const p=atlasToPixel(D,a.x,a.z),r=atlasToWorld(D,p.u,p.v);
 assert(p.u>6&&p.u<D.width-6&&p.v>6&&p.v<D.height-6);
 assert(Math.hypot(a.x-r.x,a.z-r.z)<.001);
}
const q=drawFrontierAtlas({...D,width:145,height:86});assert(q.length===145*86*4);
console.log(JSON.stringify({span:D.span,regions:continentalLandmarks.length,realWorldProjection:true}));
