import assert from 'node:assert/strict';
import {TILE,NEAR,MID,WATER,renderedHeight} from './world.mjs';
import {Matrix4,Vector3} from 'three';
import {makeSaltMeadow,breezeTime} from './blackglass-saltmeadow.mjs';
const total=[0,0,0,0],loc=new Vector3(),m=new Matrix4();
let seated=0;
for(const [cx,cz,n,ring] of [[38,31,NEAR,1],[39,32,NEAR,1],[39,33,MID,2],[40,31,NEAR,1]]){
 const a=makeSaltMeadow(cx,cz,n,ring),b=makeSaltMeadow(cx,cz,n,ring);
 assert.deepEqual(a.counts,b.counts);
 for(const g of a.root.children)for(let j=0;j<g.count;j++){
  g.getMatrixAt(j,m);loc.setFromMatrixPosition(m);
  const y=renderedHeight(cx,cz,cx*TILE+loc.x,cz*TILE+loc.z,n);
  assert(Math.abs(loc.y-(y-.033))<.0002);
  if(y>WATER+.049)seated++;
 }
 a.counts.forEach((v,k)=>total[k]+=v);
}
assert(total.every(n=>n>0)&&seated>200);
assert.deepEqual(makeSaltMeadow(0,0,NEAR,1).counts,[0,0,0,0]);
assert.deepEqual(makeSaltMeadow(39,31,16,3).counts,[0,0,0,0]);
assert.equal(breezeTime.value,0);
console.log(JSON.stringify({rootedSamples:seated,seaOats:total[0],saltBrush:total[1],seaThrift:total[2],wrackRocks:total[3],outsideRegionUnchanged:true}));
