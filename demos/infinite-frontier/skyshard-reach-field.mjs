import {clip,hash,SEED,groundAtWalk} from './world.mjs';

export const skyshard={x:31314,z:12082};
const bodies=[
 [0,0,346,91,76,126,.15],
 [-188,224,323,71,55,104,.68],
 [231,-227,442,108,81,150,1.31],
 [472,122,297,68,50,98,.47],
 [369,392,386,132,104,177,2.37],
 [-93,-259,313,82,64,144,1.77],
 [542,-359,412,56,61,101,2.93],
 [-355,-188,289,65,61,116,3.12]
].map(([u,v,y,rx,rz,deep,a],id)=>({
 id,x:skyshard.x+u,z:skyshard.z+v,y,rx,rz,deep,angle:a,s:Math.sin(a),c:Math.cos(a)
}));
export const skyIslands=bodies;
const smooth=t=>{const u=clip(t);return u*u*(3-2*u);};
export function skyEdge(id,a){
 return 1.+.13*Math.sin(a*3.0+id*.81)+.088*Math.cos(a*5.0-id*.54)+.038*Math.sin(a*9.0+id*.32);
}
export function skyLocal(f,x,z){
 const dx=x-f.x,dz=z-f.z,u=dx*f.c-dz*f.s,v=dx*f.s+dz*f.c;
 const a=Math.atan2(v/f.rz,u/f.rx),r=Math.hypot(u/f.rx,v/f.rz)/skyEdge(f.id,a);
 return {u,v,a,r};
}
export function skyWorld(f,u,v){
 return {x:f.x+f.c*u+f.s*v,z:f.z-f.s*u+f.c*v};
}
export function skyCap(f,u,v,r){
 return f.y+2.83*(1.-r*r)+.49*Math.sin(u*.089+f.id*.61)+.73*Math.cos(v*.064-f.id*.71)+.19*Math.sin(u*.27+v*.144);
}
export function skyLandingFor(x,z,native,poseY){
 if(Math.abs(x-skyshard.x)>740||Math.abs(z-skyshard.z)>570)return native;
 let S=native;
 for(const f of skyIslands){
  if(Math.abs(x-f.x)>f.rx+f.rz||Math.abs(z-f.z)>f.rx+f.rz||poseY<f.y-3.7)continue;
  const q=skyLocal(f,x,z);
  if(q.r<.954)S=Math.max(S,skyCap(f,q.u,q.v,q.r));
 }
 return S;
}
export function skyDeckAt(x,z,y){
 const h=skyLandingFor(x,z,-1000,y);
 return h>0&&Math.abs(y-h)<1.22;
}
export const skyMark=skyWorld(skyIslands[0],17.1,2.70);
export const nearSkyMark=(x,z,y)=>skyDeckAt(x,z,y)&&Math.hypot(x-skyMark.x,z-skyMark.z)<3.20;
export const skyApproach={x:skyshard.x-421,z:skyshard.z,yaw:Math.PI/2,pitch:.44};
export const skyVista={...skyWorld(skyIslands[0],-31,21.4),yaw:1.15,pitch:.062};
export const skyLandSeat={x:skyshard.x-38,z:skyshard.z};
export const skyLandY=skyIslands[0].y+2.;
