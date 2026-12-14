import assert from 'node:assert/strict';
import {groundAtWalk,move} from './world.mjs';
import {nearThermalSurvey,thermalArrival,thermalOutline,thermalPools,thermalWorld,whitecrownThermalRelief} from './whitecrown-thermal-field.mjs';
import {buildWhitecrownThermals} from './whitecrown-thermal-look.mjs';
const valid=thermalPools.map(f=>{
 const bottom=f.y-groundAtWalk(f.x,f.z);assert(bottom>1.6&&bottom<3.1);
 let bank=0;
 for(let j=0;j<48;j++){
  const a=j/48*Math.PI*2,r=thermalOutline(f,a)*1.10,xx=thermalWorld(f,r*Math.cos(a),r*Math.sin(a));
  if(groundAtWalk(xx.x,xx.z)>f.y+.10)bank++;
 }
 assert(bank>=46);return {bottom,ringAboveSurface:bank};
});
assert.equal(whitecrownThermalRelief(40,-16501,19),19);
let s={...thermalArrival,y:groundAtWalk(thermalArrival.x,thermalArrival.z),vy:0},clear=0;
for(let i=0;i<175&&!nearThermalSurvey(s.x,s.z);i++){
 const before=s;s=move(s,{forward:true,fast:true,back:false,left:false,right:false,jump:false},.035,groundAtWalk,()=>true);
 assert(before.z>s.z);clear++;
}
assert(nearThermalSurvey(s.x,s.z)&&clear>50);
const t=buildWhitecrownThermals();t.update(5,555);
assert.deepEqual(t.receipt,{pools:3,steamSources:138});
console.log(JSON.stringify({valid,clearSteps:clear,walkMetres:thermalArrival.z-s.z,...t.receipt}));
