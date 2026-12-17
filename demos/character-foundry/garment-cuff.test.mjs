import * as T from 'three';
import test from 'node:test';
import assert from 'node:assert/strict';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
const rings=[[-.23,.02,.026,0,0],[-.17,.035,.037,.003,0],[-.08,.047,.043,.007,0]];
test('cuff profile interpolates native wrist and forearm without extrapolation',()=>{
 assert.deepEqual(ringAt(rings,-1),rings[0].slice(1));
 assert.deepEqual(ringAt(rings,1),rings[2].slice(1));
 assert(Math.abs(ringAt(rings,-.20)[0]-.0275)<1e-9);
});
test('short desert cuff finishes below the cold-weather cuff and sleeve allowance is local',()=>{
 const cold=wristPattern(rings,1,1),sand=wristPattern(rings,1,1,{desert:true});
 const over=wristPattern(rings,1,1,{longSleeve:true,desert:true});
 for(const u of [0,.25,.5,.75,1]){
  assert(sand(u,1)[1]<cold(u,1)[1]);
  const p=sand(u,.4),q=over(u,.4);
  assert(Math.abs(Math.hypot(q[0]-p[0],q[2]-p[2])-.0048)<1e-9);
 }
});

test('ankle gusset follows the foot while keeping the shaft seam pinned',()=>{
 const lower=new T.Group(),foot=new T.Group();lower.add(foot);
 foot.position.y=-.394;
 const ring=(u,y)=>[.045*Math.sin(u*2*Math.PI),y,.066*Math.cos(u*2*Math.PI)];
 const run=fitAnkleGusset({lower,foot},new T.MeshBasicMaterial(),u=>ring(u,.029),u=>ring(u,-.332));
 const position=lower.getObjectByName('flexing ankle gusset').geometry.attributes.position;
 const before=Float32Array.from(position.array);
 foot.rotation.x=.39;run();
 assert(position.array.every(Number.isFinite));
 assert(Math.abs(position.array[1]-before[1])>.015);
 assert.deepEqual(position.array.slice(-47*3),before.slice(-47*3));
});
