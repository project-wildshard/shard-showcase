import test from 'node:test';
import assert from 'node:assert/strict';
import {raveneLast,raveneShaft} from './ravene-boots.mjs';

import {tuckShinRing} from './trouser-leg.mjs';
const rings=[[-.45,.036,.039,.002,.000],[-.35,.039,.043,.003,.001],[-.20,.049,.052,.002,.000]];

test('Black Tides tapered last and fitted shaft meet at a closed circumference',()=>{
 for(const side of [-1,1]){
  for(let n=0;n<=64;n++){
   const v=n/64;
   for(const [a,b] of [
    [raveneLast(0,v,side),raveneLast(1,v,side)],
    [raveneShaft(0,v,1,rings,side),raveneShaft(1,v,1,rings,side)]
   ]){
    assert.ok(a.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b[i])<1e-10));
   }
   assert.ok(Math.abs(raveneLast(v,0,side)[1]+.061)<1e-10);
  }
 }
});
test('Black Tides has a narrower forward tread, a weight-bearing sole and a true rising cuff',()=>{
 const low=raveneLast(.50,0,1);
 const top=raveneLast(.50,1,1);
 assert.ok(low[2]-top[2]>.09);
 assert.ok(top[1]-low[1]>.07);
 assert.ok(raveneShaft(.5,1,1,rings,1)[1]-raveneShaft(.5,0,1,rings,1)[1]>.20);
 assert.ok(raveneShaft(.5,1,1,rings,1)[1]>raveneShaft(0,1,1,rings,1)[1]);
});

test('Evenshade lowers the asymmetric shaft and narrows the last without opening a seam',async()=>{
 const {CHARACTER_STYLES}=await import('./appearance.mjs');
 const {CATALOG}=await import('./catalog.mjs');
 const {RaveneVigil:a,RaveneEvenshade:b}=CHARACTER_STYLES;
 for(const key of ['body','face','hair'])assert.equal(a[key],b[key]);
 assert(b.ensemble!==a.ensemble&&b.boots!==a.boots);
 assert(CATALOG.some(x=>x.id===b.boots&&x.slot==='boots')&&CATALOG.some(x=>x.id===b.ensemble&&x.slot==='robe'));
 for(const side of [-1,1])for(let k=0;k<=30;k++){
  const v=k/30;
  const a=raveneLast(0,v,side,0,true),b=raveneLast(1,v,side,0,true);
  const c=raveneShaft(0,v,1,rings,side,0,true),d=raveneShaft(1,v,1,rings,side,0,true);
  assert(a.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b[i])<1e-10));
  assert(c.every((x,i)=>Number.isFinite(x)&&Math.abs(x-d[i])<1e-10));
 }
 assert(raveneShaft(.5,1,1,rings,1,0,true)[1]<raveneShaft(.5,1,1,rings,1)[1]-.02);
 assert(raveneLast(.75,.2,1,0,true)[0]<raveneLast(.75,.2,1)[0]-.0019);
});

test('Evenshade trousers stay clear of the close shaft only below the cuff',async()=>{
 const {tuckShinRing}=await import('./trouser-leg.mjs');
 const cloth=[.050,.057,.002,.001];
 assert.strictEqual(tuckShinRing(rings,-.169,1,'cinder-witch-evenshade-boots',cloth),cloth);
 const hem=tuckShinRing(rings,-.336,1,'cinder-witch-evenshade-boots',cloth);
 assert(hem[0]<cloth[0]-.005&&hem[1]<cloth[1]-.005);
});
