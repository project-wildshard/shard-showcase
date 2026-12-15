import assert from 'node:assert/strict';
import {OPAL_PUNT,OPAL_PUNT_WALK,opalPuntCanBoard,opalPuntCanMoor,opalPuntHull,opalPuntStep} from './opal-punt-route.mjs';
import {buildOpalPunt} from './opal-punt.mjs';
const o=OPAL_PUNT,g=buildOpalPunt();
assert(opalPuntCanBoard({...OPAL_PUNT_WALK,y:o.waterY+1.85}));
assert(opalPuntHull(o.x,o.z,o.yaw)&&opalPuntCanMoor({...o,vesselSpeed:0}));
let a={...o,bearing:o.yaw,vesselSpeed:0,y:o.waterY};
let t=0;while(Math.hypot(a.x-o.x,a.z-o.z)<185&&t<19){a=opalPuntStep(a,{forward:true,back:false,left:false,right:false,fast:true},.05,t);t+=.05;}
assert(Math.hypot(a.x-o.x,a.z-o.z)>178&&Math.abs(a.y-154)<.10);
assert(opalPuntHull(a.x,a.z,a.yaw)&&g.receipt.opalPuntOars===2);
g.tick(a.x,a.z,a.yaw,t,a.vesselSpeed,0);console.log({...g.receipt,testDistance:Math.hypot(a.x-o.x,a.z-o.z)});g.dispose();
