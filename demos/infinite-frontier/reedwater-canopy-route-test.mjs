import assert from 'node:assert/strict';
import {groundAtWalk,WATER} from './world.mjs';
import {localRookery,onRookery,walkRookeryY} from './reedwater-crossing.mjs';
import {canopyRoute,canopyCentre,canopyDeck,canopyFloor,canopyWalkMark,nearCanopyBlind,canopyAllowed} from './reedwater-canopy-route.mjs';
import {buildCanopyWalk} from './reedwater-canopy-walk.mjs';
const a=buildCanopyWalk();assert(a.blind()===0);a.update(.18,true);assert(a.blind()>.26);
let widestGrade=0,waterSpan=0;
for(let v=223;v<=343;v+=.4){
 const p=canopyWalkMark(v),under=groundAtWalk(p.x,p.z),deck=canopyFloor(p.x,p.z,under);
 assert(Math.abs(localRookery(p.x,p.z).v-v)<.00001&&deck>=under);
 widestGrade=Math.max(widestGrade,Math.abs(canopyDeck(v+.11)-canopyDeck(v))/.11);
 if(under<WATER)waterSpan+=.4;
 if(v>225&&v<341)assert(!canopyAllowed(p,onRookery(canopyCentre(v)+11,v).x,onRookery(canopyCentre(v)+11,v).z));
}
assert(Math.abs(canopyDeck(223)-walkRookeryY(223))<.025);
const mark=canopyWalkMark();assert(nearCanopyBlind(mark.x,mark.z,canopyDeck(canopyRoute.blind)));
assert(widestGrade<.68&&waterSpan>25&&a.receipt.boards>250);
console.log(JSON.stringify({...a.receipt,widestGrade,wetSpan:waterSpan,hingedBlind:true}));
