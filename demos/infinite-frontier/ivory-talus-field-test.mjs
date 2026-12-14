import assert from 'node:assert/strict';
import {makeRegionFormations as make} from './region-formations.mjs';
import {ivoryGorgeSeat,IVORY} from './ivory-gorge-field.mjs';
import {ivoryTalusStyle} from './ivory-talus-field.mjs';
import {TILE,NEAR} from './world.mjs';
let mineral=0,legacy=0;
const cx=Math.floor(IVORY.x/TILE),cz=Math.floor(IVORY.z/TILE);
for(let i=-2;i<=2;i++)for(let j=-5;j<=5;j++){
 const a=make(cx+i,cz+j,NEAR);
 if(a){mineral+=a.ivoryTalus;legacy+=a.hoodoos;assert(a.mesh.geometry.attributes.position.array.every(Number.isFinite));a.mesh.geometry.dispose();}
}
assert(mineral===140&&legacy===0);
for(let v=-1550;v<=1550;v+=41)for(const d of [-35,0,35]){
 const p=ivoryGorgeSeat(v,d);assert(!ivoryTalusStyle(p.x,p.z)?.want);
}
assert.equal(ivoryTalusStyle(33271,-62348),null);
console.log(JSON.stringify({formations:mineral,legacyDesertPillars:legacy,preservedWalkingCorridorMetres:70}));
