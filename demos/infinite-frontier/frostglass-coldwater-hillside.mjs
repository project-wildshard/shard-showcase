import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,coldwaterAt} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),up=V(0,1,0);
const sites=[
 [268,-741,11.1,8.2,5.9,.25,'#8d4737'],
 [284,-743,10.2,7.4,7.2,-.24,'#49665c'],
 [260,-729,9.8,8.2,5.1,.42,'#8c5544'],
 [347,-718,13.2,8.5,8.1,-.16,'#9e503c'],
 [368,-713,12.0,8.4,6.0,.12,'#52675b'],
 [351,-702,11.0,8.8,5.0,-.29,'#74403a'],
 [383,-704,8.0,6.7,5.2,.34,'#91613d']
].map(([s,v,w,d,h,angle,color])=>({s,v,w,d,h,angle,color}));
const X=323,Z=-740;
const r=(x,z)=>{const a=Math.sin(x*83.491+z*19.854)*36167.6;return a-Math.floor(a);};
export function hillsideNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-X,p.v-Z)<1130;}
export function hillsideClear(x,z){
 const p=frostglassLocal(x,z);if(p.s<242||p.s>405||p.v< -760||p.v> -688)return true;
 return sites.every(a=>{const x=p.s-a.s,z=p.v-a.v,c=Math.cos(a.angle),s=Math.sin(a.angle);
  return Math.abs(c*x-s*z)>a.w*.5+.12||Math.abs(s*x+c*z)>a.d*.5+.12;});
}
export function buildColdwaterHillside(){
 const root=new T.Group(),p=frostglassSeat(X,Z);root.position.set(p.x,0,p.z);root.rotation.y=FROSTGLASS.yaw;
 const items=[],roofs=[],q=new T.Object3D(),wood=C('#674d3a'),tile=C('#353d34'),amber=C('#d5a777'),talc=C('#af9a78'),earth=C('#766e5e'),dark=C('#35403d');
 function push(p,s,co,r=new T.Quaternion(),kind=0){items.push({p,s,co,r,kind});}
 function beam(a,b,w,t,co){const d=b.clone().sub(a);push(a.clone().lerp(b,.5),V(w,d.length(),t),co,new T.Quaternion().setFromUnitVectors(up,d.clone().normalize()));}
 const pos=[],cl=[];
 function tri(a,b,c,t){for(const p of [a,b,c]){pos.push(...p.toArray());cl.push(...t.toArray());}}
 sites.forEach((s,j)=>{
  const u0=frostglassSeat(s.s,s.v),y=groundAtWalk(u0.x,u0.z)+.44,c=Math.cos(s.angle),sn=Math.sin(s.angle);
  const p=(x,h,z)=>V(s.s-X+c*x+sn*z,y+h,s.v-Z-sn*x+c*z),rot=new T.Quaternion().setFromAxisAngle(up,s.angle);
  const local=(x,y,z,w,h,d,col,kind=0)=>push(p(x,y,z),V(w,h,d),col,rot,kind);
  const W=s.w*.5,D=s.d*.5,h=s.h;
  const g=[[-W,-D],[-W,D],[W,-D],[W,D]].map(([x,z])=>{const g=p(x,0,z),a=frostglassSeat(X+g.x,Z+g.z);return groundAtWalk(a.x,a.z)-y;});
  const floor=Math.min(-.44,...g);
  local(0,(floor-.8)/2,0,s.w+.55,.84-floor,s.d+.67,earth,1);
  local(0,h/2,0,s.w,h,s.d,talc.clone().lerp(amber,.31*r(j,31)),1);
  const levels=j%3===1?[1.01,h*.54,h-.29]:[.74,h*.48,h-.34];
  for(const side of [-1,1]){
   for(const y0 of levels){local(0,y0,side*(D+.058),s.w+.22,.14,.15,wood);local(side*(W+.095),y0,0,.15,.14,s.d+.2,wood);}
   for(let k=0;k<5;k++){
    const x=-W+.20+k*(s.w-.4)/4,z=-D+.19+k*(s.d-.38)/4;
    local(x,h*.53,side*(D+.08),.13,h*.95,.16,wood);
    local(side*(W+.09),h*.53,z,.16,h*.95,.13,wood);
   }
  }
  const color=C(s.color),z=D+.117;
  for(let k=0;k<3;k++){
   const x=(k-1)*W*.57,yy=h*.66;
   local(x,yy,z,s.w*.175,s.h*.25,.16,dark);
   for(const d of [-.35,0,.35])local(x+d,yy,z+.13,.069,s.h*.247,.079,wood);
   local(x,yy+.05,z+.129,s.w*.175,.086,.08,wood);
   local(x,yy-h*.145,z+.14,s.w*.20,.11,.28,color);
  }
  local(0,h*.255,D+.152,s.w*.16,h*.325,.17,wood);
  if(j%2===0)for(const side of [-1,1]){
   local(side*W*.78,h*.60,D+.19,.29,.39,.26,amber);
   beam(p(side*W*.78,h*.85,D+.19),p(side*W*.78,h*.65,D+.19),.06,.055,tile);
  }
  const W2=W+.83,D2=D+.67,style=j%3,rise=1.78+.89*r(j,71),N=26,M=16;
  function roof(x,z){
   const shift=style===1?.15:style===2?-.09:0;
   const end=Math.min(1,Math.abs((x-shift)*1.03)),hip=style===0?Math.max(0,end-.58)*1.33:Math.max(0,end-.83)*.70;
   const H=h-.07+rise*(1-Math.abs(z+shift*.30))*(1-hip)+.30*end**5*Math.abs(z)**6;
   return p(x*W2,H,z*D2*(1-.085*end**3));
  }
  for(let i=0;i<N;i++)for(let j0=0;j0<M;j0++){
   const x=-1+i*2/N,z=-1+j0*2/M,dx=2/N,dz=2/M,sh=color.clone().multiplyScalar(.88+.24*r(i+.89*j,j0));
   const a=roof(x,z),b=roof(x+dx,z),c=roof(x+dx,z+dz),d=roof(x,z+dz);
   tri(a,c,b,sh);tri(a,d,c,sh.clone().multiplyScalar(.95+.062*r(i,j0+51)));
  }
  for(const v of [-1,1])for(let i=0;i<10;i++){
   const x=-1+2*i/10;beam(roof(x,v),roof(x+2/10,v),.12,.13,color);
  }
 });
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(cl,3));geom.computeVertexNormals();
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
 const m=new T.Mesh(geom,material);m.castShadow=true;m.receiveShadow=true;root.add(m);
 const g=new T.BoxGeometry();g.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(items,a=>a.kind),1));
 const woodMat=new T.MeshStandardMaterial({roughness:.89,emissive:'#242b2a',emissiveIntensity:.13});coatFrostglassMarketWood(woodMat);
 const box=new T.InstancedMesh(g,woodMat,items.length);
 items.forEach((a,i)=>{q.position.copy(a.p);q.scale.copy(a.s);q.quaternion.copy(a.r);q.updateMatrix();box.setMatrixAt(i,q.matrix);box.setColorAt(i,a.co);});
 box.castShadow=true;box.receiveShadow=true;box.computeBoundingSphere();root.add(box);
 return {root,receipt:{roofMasses:sites.length,roofProfiles:3,draws:2,alignedToExistingRoute:true},dispose(){box.dispose();[geom,material,g,woodMat].forEach(x=>x.dispose());}};
}
