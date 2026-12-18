import test from 'node:test';
import assert from 'node:assert/strict';
import {inkpetalLast,inkpetalBootleg} from './inkpetal-boots.mjs';

const rings=[[-.43,.031,.044,.001,.002],[-.30,.039,.054,.003,.001],[-.12,.052,.066,.002,.0]];
test('Short Moon Courier wraps keep the last and shaft closed at both welts',()=>{
 for(const side of [-1,1])for(let j=0;j<=96;j++){
  const v=j/96;
  for(const [a,b] of [[inkpetalLast(0,v,side),inkpetalLast(1,v,side)],
   [inkpetalBootleg(0,v,1,rings,side),inkpetalBootleg(1,v,1,rings,side)]]) {
   assert.ok(a.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b[i])<1e-10));
  }
  assert.equal(inkpetalLast(v,0,side)[1],-.061);
 }
});
test('short boot releases at the smooth overlap and projects its toe forward',()=>{
 assert.ok(inkpetalBootleg(.5,1,1,rings,1)[1]-inkpetalBootleg(.5,.116,1,rings,1)[1]>.14);
 assert.ok(inkpetalLast(.50,0,1)[2]-inkpetalLast(.50,1,1)[2]>.09);
 assert.ok(inkpetalLast(.50,1,1)[1]-inkpetalLast(.50,0,1)[1]>.07);
});
