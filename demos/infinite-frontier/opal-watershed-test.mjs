import {MeshStandardMaterial,ShaderLib} from 'three';
import {coatOpalTravertine} from './opal-travertine.mjs';
import assert from 'node:assert/strict';
import {opalBasins,opalBasinOffset,opalBasinRadius,opalSeat,opalSpillways,opalSpillPoint} from './opal-terraces.mjs';
import {groundAtWalk} from './world.mjs';
let checked=0,outlets=0,lowestRim=999;
for(const b of opalBasins)for(let i=0;i<115;i++){
 const a=i/115*2*Math.PI,[s,t]=opalBasinOffset(b,a,.971);
 assert(Math.abs(opalBasinRadius(b,s,t)-.971)<.000001);
 assert(opalBasins.every(g=>g===b||opalBasinRadius(g,s,t)>1.02));
 const [u,v]=opalBasinOffset(b,a,1.02),w=opalSeat(u,v),y=groundAtWalk(w.x,w.z);
 const outlet=opalSpillways.some(c=>{
  const k=((u-c.a[0])*c.dx+(v-c.a[1])*c.dz)/(c.span*c.span),p=opalSpillPoint(c,k);
  return k>-.16&&k<1.16&&Math.hypot(u-p.s,v-p.t)<26;
 });
 if(outlet){outlets++;continue;}
 lowestRim=Math.min(lowestRim,y-b.y);checked++;
}
assert(lowestRim>.08&&checked>765&&outlets>0,JSON.stringify({lowestRim,checked,outlets}));
console.log({checked,outlets,lowestRim});

const material=new MeshStandardMaterial();coatOpalTravertine(material);
const source={vertexShader:ShaderLib.standard.vertexShader,fragmentShader:ShaderLib.standard.fragmentShader};material.onBeforeCompile(source);
assert(!/float dx=.*--/.test(source.fragmentShader),'parenthesize signed shader coefficients');
