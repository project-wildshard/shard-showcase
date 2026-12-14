import {outerEntry} from './outer-entry.mjs';
const clamp=t=>Math.max(0,Math.min(1,t));
const sm=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q);};
const settled=Object.values(outerEntry);
export function unchartedMix(x,z){
 let n=1;
 for(const p of settled){
  const dx=x-p.x,dz=z-p.z;
  if(Math.abs(dx)>4350||Math.abs(dz)>4350)continue;
  n=Math.min(n,sm(1660,4350,Math.hypot(dx,dz)));
 }
 return n;
}
// Warp only the geologic lookup, never the player's world coordinates,
// tile sample positions, render-state origin or networked positions.
export function geomorphKey(x,z,noise,m=unchartedMix(x,z)){
 if(!m)return {x,z,m};
 const r=x*.000153,s=z*.000153;
 const a=noise(r+30.1,s-43.2,856913)-.5,b=noise(r-69.0,s+17.8,856919)-.5;
 const u=noise(r*2.13+74.3,s*2.13-41.1,856921)-.5,v=noise(r*2.09-2.8,s*2.09+51.61,856923)-.5;
 return {x:x+m*(3650*a+1330*u),z:z+m*(3950*b+1100*v),m};
}
