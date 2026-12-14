import {groundAtWalk,hash,SEED,clip,mix} from './world.mjs';
import {brasswaterWorld} from './brasswater-basin.mjs';

const homes=[[-171,-117],[-187,-105],[-181,-128],[-198,-115],[-183,-139],[-208,-129]];
const ease=t=>{const u=clip(t);return u*u*(3-2*u);};
export const oryxHomes=homes.map(([u,v],i)=>({
 u,v,key:i,scale:.86+.23*hash(i,17,SEED+3434),phase:.93*i+hash(i,69,SEED+3435),
 colour:i%3,lag:.12+.193*i,
 ...brasswaterWorld(u,v)
}));
export const nearOryx=(x,z,y)=>y<68&&oryxHomes.some(q=>Math.hypot(x-q.x,z-q.z)<33.9);
export function oryxState(home,age,t){
 const elapsed=Math.max(0,age-home.lag),start=age<home.lag;
 const ramp=ease(elapsed/1.48),settle=1-ease((elapsed-7.8)/8.2),pace=start?.08:.32+8.4*ramp*settle;
 const displacement=start?.34*Math.sin(t*.74+home.phase):82.5*ease(elapsed/11.2);
 const veer=-.30*displacement+.79*Math.sin(displacement*.085+home.phase)-.79*Math.sin(home.phase);
 const u=home.u+veer,v=home.v+displacement,where=brasswaterWorld(u,v);
 const direction=.35;
 const bearing=direction+Math.atan2(-.30+.079*Math.cos(displacement*.085+home.phase),1)+.12*Math.sin(t*.45+home.phase)*(1-ramp*settle);
 return {
  ...where,y:groundAtWalk(where.x,where.z),heading:bearing,phase:t*.53+displacement*1.18+home.phase,pace,
  startled:elapsed>.14&&settle>.04,browse:.47+.50*Math.sin(t*.62+home.phase),fled:age>home.lag+2.0,
  displacement,scale:home.scale,key:home.key
 };
}
// Continuously transforms a requested ankle point into a two-bone bend.
export function oryxLegIK(dy,dz,L1,L2,bend){
 const D=Math.max(Math.abs(L1-L2)+.003,Math.min(L1+L2-.003,Math.hypot(dy,dz)));
 const arc=Math.atan2(-dz,Math.max(.0001,-dy)),near=Math.acos(clip((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1));
 const knee=Math.PI-Math.acos(clip((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1));
 return {hip:arc+bend*near,knee:-bend*knee};
}
