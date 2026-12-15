import assert from 'node:assert/strict';
import {ashwindRouteSeat} from './arc-ashwind-station.mjs';
import {sillMapPin} from './arc-vault-sill-site.mjs';
import {groundAtWalk,TILE} from './world.mjs';
import {crosswindCruiseStep} from './frontier-crosswind-cruise.mjs';
const a=ashwindRouteSeat(),viewed=new Set();
let s={...a,y:groundAtWalk(a.x,a.z),vy:0},peak=s.y,arrival,n=0;
for(;n<1500;n++){
 const q=crosswindCruiseStep(s,sillMapPin,.08,groundAtWalk);s=q.s;peak=Math.max(peak,s.y);
 assert(q.mode!=='blocked'&&q.moved<=540*.08+.00001);
 viewed.add(Math.floor(s.x/TILE)+':'+Math.floor(s.z/TILE));
 if(q.mode==='arrival'){arrival=q;break;}
}
assert(arrival?.distance<44&&Math.hypot(a.x-s.x,a.z-s.z)>8200&&viewed.size>32);
assert(peak<=985&&groundAtWalk(s.x,s.z)>710);
console.log(JSON.stringify({advance:Math.hypot(a.x-s.x,a.z-s.z),iterations:n,viewed:viewed.size,peak}));
