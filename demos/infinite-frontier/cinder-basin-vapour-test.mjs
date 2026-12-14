import assert from 'node:assert/strict';
import {groundAtWalk} from './world.mjs';
import {cinderVapourSources,cinderVapourMotion,buildCinderVapour} from './cinder-basin-vapour.mjs';
const s=cinderVapourSources(),e=buildCinderVapour();
let n=0;
for(const c of s){
 assert(groundAtWalk(c.x,c.z)===c.y);
 for(let t=0;t<30;t+=.31)for(let j=0;j<8;j++){
  const q=cinderVapourMotion(c,j,t);
  assert(q.y>=c.y+.48&&q.y<c.y+26&&q.alpha>=0&&q.alpha<.50);n++;
 }
}
e.update(4.3);assert(e.status().sources===10&&e.status().layers===80&&e.status().batches===1);
e.dispose();console.log(JSON.stringify({checkedMotions:n,sources:10,softLayers:80,sameDrawBatch:true}));
