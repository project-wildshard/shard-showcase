import assert from 'node:assert/strict';
import {makeFrostHarborSoundings,FROST_HARBOR_SOUNDINGS as b} from './frostglass-bathymetry.mjs';
const q=makeFrostHarborSoundings();
assert(!q.fill(3)&&q.count()===3&&q.fill(300)&&q.count()===b.rows);
const t=q.texture.image;
assert(t.width===b.cols&&t.height===b.rows);
let lo=255,hi=0;for(const d of t.data){lo=Math.min(lo,d);hi=Math.max(hi,d);}
assert(lo===0&&hi>127&&t.data.length===b.cols*b.rows);
q.dispose();
console.log(JSON.stringify({rows:b.rows,cols:b.cols,depthSamples:t.data.length,lo,hi}));
