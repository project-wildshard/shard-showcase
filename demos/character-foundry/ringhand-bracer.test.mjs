import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {ringhandBracePoint,RINGHAND_BRACERS} from './ringhand-bracer.mjs';
test('the wrist reinforcement is an independent slot and scales from measured arm rings',()=>{
 const item=CATALOG.find(c=>c.id===RINGHAND_BRACERS);
 assert.deepEqual(equip({robe:'mirror-duelist-robe-ringhand'},item),{robe:'mirror-duelist-robe-ringhand',gloves:RINGHAND_BRACERS});
 for(const L of [.935,1.024]){
  const f=[[-.226*L,.025,.028,0,0],[-.157*L,.035,.037,0,0],[-.052*L,.043,.049,0,0],[.014*L,.031,.030,0,0]];
  for(let i=0;i<=53;i++)for(let j=0;j<=22;j++){
   const a=ringhandBracePoint(f,-1,L,i/53,j/22),b=ringhandBracePoint(f,1,L,1-i/53,j/22);
   assert([...a,...b].every(Number.isFinite));
   assert(Math.hypot(a[0]+b[0],a[1]-b[1],a[2]-b[2])<1e-10);
   assert(a[1]/L<-.079&&a[1]/L>-.218);
  }
 }
});
