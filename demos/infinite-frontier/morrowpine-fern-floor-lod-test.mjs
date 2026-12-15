import assert from 'node:assert/strict';
import {morrowFernFloor} from './morrowpine-fern-floor.mjs';
import {TILE} from './world.mjs';
import {morrowEntry} from './morrowpine-basin-field.mjs';
const a=morrowEntry(),x=Math.floor(a.x/TILE),z=Math.floor(a.z/TILE);
let same=0,fine=0,coarse=0,fronds=0;
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 const b=morrowFernFloor(x+i,z+j,64),c=morrowFernFloor(x+i,z+j,64,null,true);
 if(!b){assert.equal(c,null);continue;}
 assert.equal(b.ferns,c.ferns);assert.equal(b.stones,c.stones);
 assert.equal(b.deadwood,c.deadwood);assert.equal(b.grass,c.grass);
 fine+=b.mesh.geometry.index.count/3;coarse+=c.mesh.geometry.index.count/3;
 fronds+=c.compactFronds;same+=c.ferns;b.dispose();c.dispose();
}
assert(same>500&&fronds>1500&&coarse<fine*.7);
console.log(JSON.stringify({sameRoots:same,compactFronds:fronds,detailedTriangles:fine,compactTriangles:coarse}));
