import test from 'node:test';
import assert from 'node:assert/strict';
import {larkPoint,larkSurface,LARK_EYE} from './sera-lark.mjs';
test('Lark preserves the rig ring and the back of skull bit for bit',()=>{
 for(const v of [[.036,-.112,.031],[-.045,-.129,.04],[.026,.031,-.088],[0,-.092,.010]])assert.deepEqual(larkPoint(...v),v);
});
test('Lark has a distinct profile with a nasal tip, chin, cheeks and a closed lip seam',()=>{
 assert(larkSurface(0,-18)-larkSurface(0,-30)>11);
 assert(larkSurface(0,-54)>larkSurface(0,-61));
 assert(larkSurface(0,-77)>larkSurface(0,-83));
 for(const x of [-60,-31,0,32,61])for(let y=-80;y<60;y++)assert(Number.isFinite(larkSurface(x,y)));
 assert(LARK_EYE[1]>1.30&&LARK_EYE[1]<1.42);
});
