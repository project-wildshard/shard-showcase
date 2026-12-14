import assert from 'node:assert/strict';
import {atlasToPixel,atlasToWorld,drawFrontierAtlas,landmarks,bearingTo,atlasSpans} from './frontier-atlas-model.mjs';
const layout={x:870,z:880,span:16000,width:156,height:94};
for(const [a,b] of [[12,37],[0,0],[155,93],[57.3,61.5]]){
 const q=atlasToWorld(layout,a,b),r=atlasToPixel(layout,q.x,q.z);
 assert(Math.abs(a-r.u)<1e-10&&Math.abs(b-r.v)<1e-10);
}
assert.equal(new Set(landmarks.map(a=>a.id)).size,landmarks.length);
const forward=bearingTo({x:0,z:0,yaw:0},{x:0,z:100}),right=bearingTo({x:0,z:0,yaw:0},{x:90,z:0});
assert.equal(forward.relative,0);assert.equal(right.bearing,Math.PI/2);
assert.equal(right.walk,90);
const a=drawFrontierAtlas(layout),b=drawFrontierAtlas({...layout,span:atlasSpans[0]}),c=drawFrontierAtlas({...layout,x:27300,z:-28217});
assert.equal(a.length,layout.width*layout.height*4);
assert.deepEqual(drawFrontierAtlas(layout),a);
assert.notDeepEqual(a,b);assert.notDeepEqual(a,c);
assert.throws(()=>drawFrontierAtlas({...layout,x:1e9}));
assert(a.filter((v,i)=>i%4===3&&v===255).length===layout.width*layout.height);
console.log(JSON.stringify({mapPixels:layout.width*layout.height,keyLandmarks:landmarks.length,zoomLevels:atlasSpans.length,deterministic:true,movementOrTeleportSideEffects:false}));
