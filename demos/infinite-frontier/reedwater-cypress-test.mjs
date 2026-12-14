import assert from 'node:assert/strict';
import {WATER,groundAtWalk} from './world.mjs';
import {onRookery,localRookery,rookeryWidth} from './reedwater-crossing.mjs';
import {cypressField} from './reedwater-cypress-field.mjs';
import {buildCypressBasin} from './reedwater-cypress-look.mjs';
const sites=cypressField(),model=buildCypressBasin();
assert.deepEqual(sites,cypressField());assert(sites.length>175&&sites.length<260&&model.receipt.floodedRoots>55);
assert(model.receipt.instancedDraws===6);
for(const p of sites){
 assert(Math.abs(p.y+.17-groundAtWalk(p.x,p.z))<.001);
 assert(p.y>WATER-5.3&&!model.clear(p.x,p.z));
 const b=localRookery(p.x,p.z);
 if(b.v>-34&&b.v<246)assert(Math.abs(b.u)>=rookeryWidth(b.v)+8.6);
}
for(let t=-8;t<227;t+=.5){const p=onRookery(0,t);assert(model.clear(p.x,p.z));}
console.log(JSON.stringify({...model.receipt,openBoardwalkCheckpoints:470,reproducibleSiteList:true}));
