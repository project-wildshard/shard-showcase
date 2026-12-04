import * as T from 'three';
import assert from 'node:assert/strict';
import {faceStone} from './footing.mjs';
import {serviceLamp} from './lantern.mjs';
const {root:lamp}=serviceLamp();lamp.updateMatrixWorld(true);
const b=new T.Box3().setFromObject(lamp,true);
// All new lamp geometry remains behind the wall and out of pedestrian eye-height.
assert.ok(b.min.x>=-3.85&&b.max.x<=-3.54);
assert.ok(b.min.y>=2.035&&b.max.y<=2.58);
assert.ok(b.min.z>=-5.80&&b.max.z<=-5.29);
let blocks=0;
for(let row=0;row<2;row++)for(let i=0;i<24;i++){
 const group=new T.Group(),x=-7.188+i*.62,y=.151+row*.27,z=.059;
 faceStone(group,.60,.244,.235,x,y,z,row*149+i);
 const a=new T.Box3().setFromObject(group,true),e=.000002;
 assert.ok(a.min.x>=x-.30-e&&a.max.x<=x+.30+e);
 assert.ok(a.min.y>=y-.122-e&&a.max.y<=y+.122+e);
 assert.ok(a.min.z>=z-.1175-e&&a.max.z<=z+.1175+e);
 blocks++;
}
console.log(JSON.stringify({blocks,lampBounds:[b.min.toArray(),b.max.toArray()]}));
