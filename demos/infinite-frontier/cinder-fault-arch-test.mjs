import assert from 'node:assert/strict';
import {findCinderRimTrail} from './cinder-basin-traverse.mjs';
import {buildCinderFaultArch,cinderArchSite} from './cinder-fault-arch.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
const p=findCinderRimTrail(),a=cinderArchSite(p),g=buildCinderFaultArch(p);
assert(g.status.openingWidth>18&&g.status.peakY>a.y+15&&g.root.children.length===1);
let c=cliffPathSeat(p,381),n=0;
for(let d=382;d<452;d+=.4){
 const q=cliffPathSeat(p,d);assert(g.clear(c,q.x,q.z));c=q;n++;
}
g.dispose();
console.log(JSON.stringify({nonObstructedTrailPoints:n,clearOpening:a.width-5.1,stopsFloating:false}));
