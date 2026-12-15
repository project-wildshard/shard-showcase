import assert from 'node:assert/strict';
import {windowPlan,groundAtWalk,renderedHeight,TILE} from './world.mjs';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
const p=frostglassSeat(490,-724);
const hi=windowPlan(p.x,p.z,false,true),normal=windowPlan(p.x,p.z,false,false),fly=windowPlan(p.x,p.z,true,true);
const detail=hi.tiles.filter(c=>c.hero),bytes=t=>t.tiles.reduce((n,c)=>n+(c.n+1)**2,0);
assert(hi.tiles.length===121&&detail.length>=6&&detail.length<=12&&bytes(hi)-bytes(normal)<19000);
assert(!fly.tiles.some(c=>c.hero)&&!windowPlan(0,0,false,true).tiles.some(c=>c.hero));
const a=detail[0],x=(a.x+1)*TILE;
for(let i=0;i<47;i++){const z=(a.z+i/46)*TILE;
 assert(Math.abs(renderedHeight(a.x,a.z,x,z,a.n)-renderedHeight(a.x+1,a.z,x,z,16))<1.e-8);
}
assert(Number.isFinite(groundAtWalk(p.x,p.z)));
console.log(JSON.stringify({detail:detail.length,cells:hi.tiles.length,moreVertices:bytes(hi)-bytes(normal),sameSeams:true}));
