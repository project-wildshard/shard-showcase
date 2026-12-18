import test from 'node:test';
import assert from 'node:assert/strict';
import {CATALOG,equip} from './catalog.mjs';
import {silvercourtWrist,SILVERCOURT} from './silvercourt-gloves.mjs';
test('Silvercourt occupies the glove slot and keeps both wrist hems periodic and close to the wrist',()=>{
 const item=CATALOG.find(x=>x.id===SILVERCOURT);
 assert(item?.slot==='gloves'&&item.variant===true);
 assert.deepEqual(equip({body:'moon-cantor-ivory-bias-tunic',pants:'moon-cantor-after-dark-trousers'},item),{body:'moon-cantor-ivory-bias-tunic',pants:'moon-cantor-after-dark-trousers',gloves:SILVERCOURT});
 for(const side of [-1,1])for(const [radius,depth] of [[.019,.026],[.023,.030]]){
  const rows=[[-.226,radius,depth,0,0],[-.170,radius+.006,depth+.007,0,0],[-.11,radius+.01,depth+.014,0,0]];
  for(let i=0;i<=25;i++){
   const v=i/25,a=silvercourtWrist(rows,side,1,0,v),z=silvercourtWrist(rows,side,1,1,v);
   assert(a.every((x,i)=>Number.isFinite(x)&&Math.abs(x-z[i])<1e-10));
   assert(silvercourtWrist(rows,side,1,.75,v)[0]<radius+.016);
  }
 }
});
