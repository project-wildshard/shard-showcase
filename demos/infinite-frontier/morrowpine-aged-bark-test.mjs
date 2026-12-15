import {bakeMorrowBark} from './morrowpine-aged-bark.mjs';
import assert from 'node:assert/strict';
const a=bakeMorrowBark(),b=bakeMorrowBark();
assert.deepEqual(a,b);assert(a.color[3]===255&&a.depth[3]===255);
let low=255,high=0;for(let i=0;i<a.depth.length;i+=4){low=Math.min(low,a.depth[i]);high=Math.max(high,a.depth[i]);}
assert(high-low>80);
console.log(JSON.stringify({dimensions:a.size,relief:[low,high]}));
