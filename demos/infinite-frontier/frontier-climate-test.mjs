import assert from 'node:assert/strict';
import {climate} from './frontier-climate.mjs';
const seats=[[205,2930,'Rainwood watershed'],[-1005,17770,'Ochre waste'],[-400,-16680,'Whitecrown uplands']];
for(const [x,z,name] of seats){const r=climate(x,z);assert.equal(r.name,name);assert(Math.abs(r.w.reduce((a,b)=>a+b,0)-1)<1e-10);}
for(let i=0;i<140;i++){
 const x=i*1709,z=-i*771,p=climate(x,z),q=climate(x+.1,z+.1);
 assert(p.w.every((v,j)=>Math.abs(v-q.w[j])<.03));
}
console.log(JSON.stringify(seats.map(([x,z])=>({x,z,...climate(x,z)}))));
