import test from 'node:test';
import assert from 'node:assert/strict';
import {terraceLast,terraceShaft,TERRACE_BOOT} from './terrace-riding-boot.mjs';
import {tuckShinRing} from './trouser-leg.mjs';
import {CHARACTER_STYLES} from './appearance.mjs';
test('Terrace calfskin boots have a mirrored last and tuck inside their actual shaft',()=>{
 const L=.981,rings=[[-.395*L,.034,.042,.004,0],[-.272*L,.038,.053,0,0],[-.126*L,.053,.067,-.002,0],[.014*L,.046,.058,.012,0]];
 assert.equal(CHARACTER_STYLES.IvaraTerrace.boots,TERRACE_BOOT);
 for(let i=0;i<=64;i++)for(let j=0;j<=24;j++){
  const u=i/64,v=j/24,left=terraceLast(-1,u,v),right=terraceLast(1,1-u,v);
  assert(Math.abs(left[0]+right[0])<1e-10&&Math.abs(left[1]-right[1])<1e-10&&Math.abs(left[2]-right[2])<1e-10);
  assert([...right,...terraceShaft(u,v,0,L,rings)].every(Number.isFinite));
 }
 const top=[.057,.066,-.003,0],inside=tuckShinRing(rings,-.269*L,L,TERRACE_BOOT,top);
 assert(inside[0]<top[0]&&inside[1]<top[1]);
 assert.deepEqual(tuckShinRing(rings,-.140*L,L,TERRACE_BOOT,top),top);
 assert(terraceLast(1,.5,0)[2]>.136);
});
