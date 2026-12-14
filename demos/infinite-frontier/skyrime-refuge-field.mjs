import {groundAtWalk} from './world.mjs';
import {planSkyrimeMoraine} from './skyrime-moraine-trail.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
let cached;
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x)=>Math.max(0,Math.min(1,x));
export function getSkyrimeRefuge(){
 if(cached!==undefined)return cached;
 const t=planSkyrimeMoraine();if(!t){cached=null;return null;}
 const p=cliffPathSeat(t,t.length-12),dx=Math.cos(p.yaw),dz=Math.sin(p.yaw);
 const a={x:p.x+8.2*dx,z:p.z-8.2*dz,yaw:p.yaw,w:3.7,l:5.0};
 const ys=[];
 for(const u of [-a.w,0,a.w])for(const v of [-a.l,0,a.l]){
  const q=refugeWorld(a,u,v);ys.push(groundAtWalk(q.x,q.z));
 }
 a.floor=Math.max(...ys)+.14;
 return cached=a;
}
export function refugeWorld(a,u,v){
 const s=Math.sin(a.yaw),c=Math.cos(a.yaw);return {x:a.x+u*c+v*s,z:a.z-u*s+v*c};
}
export function refugeLocal(a,x,z){
 const s=Math.sin(a.yaw),c=Math.cos(a.yaw),dx=x-a.x,dz=z-a.z;return {u:dx*c-dz*s,v:dx*s+dz*c};
}
export function refugeDeckFloor(a,x,z,g,prior){
 if(!a)return g;
 const {u,v}=refugeLocal(a,x,z);
 if(Math.abs(u)>a.w+.39||v< -a.l-4.0||v>a.l+.46)return g;
 if(v< -a.l){
  if(Math.abs(u)>1.68)return g;
  const q=refugeWorld(a,u,-a.l-4),y=groundAtWalk(q.x,q.z);
  return Math.max(g,mix(y,a.floor,clamp((v+a.l+4)/4)));
 }
 return prior>a.floor-1.20?Math.max(g,a.floor):g;
}
export function refugeCanAdvance(a,s,x,z){
 if(!a)return true;
 const {u,v}=refugeLocal(a,x,z),q=refugeLocal(a,s.x,s.z);
 if(s.y>a.floor+3.13||v< -a.l-.58||v> a.l+.38||Math.abs(u)>a.w+.40)return true;
 const edge=Math.abs(u)>a.w-.41&&Math.abs(v)<a.l+.36,back=v>a.l-.35;
 const front=v< -a.l+.40&&Math.abs(u)>1.61;
 return !(edge||back||front)||Math.abs(u)>Math.abs(q.u)+.4&&v< -a.l;
}
export function refugeEntry(){
 const a=getSkyrimeRefuge();if(!a)return null;
 return {...refugeWorld(a,0,-a.l-9.9),yaw:a.yaw,pitch:.039};
}
