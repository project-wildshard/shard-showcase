import * as T from 'three';
import {FROSTGLASS,FROST_QUAYS,frostQuaySeat,frostQuayLocal} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';

const R=(a,b)=>{const q=Math.sin(a*27.733+b*59.4481)*47589.29;return q-Math.floor(q);};
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),Y=V(0,1,0);
const origin=frostQuaySeat(1,0,0),direction=FROST_QUAYS[1].dir,axes=[[-8.15,-14.7,6.2,8.5,5.1],[8.01,-14.1,7.3,8.1,5.9]];
export function needleLandingNear(x,z){return Math.hypot(origin.x-x,origin.z-z)<1250;}
export function needleLandingClear(x,z){
 const a=frostQuayLocal(1,x,z),w=a.w;
 if(a.u>-9.08&&a.u<-7.2&&Math.abs(Math.abs(w)-4.64)<.48)return false;
 return axes.every(([s,u,width,deep])=>Math.abs(w-s)>width/2-.11||Math.abs(a.u-u)>deep/2);
}
function datum(w,u){
 const p=frostQuaySeat(1,u,w);return groundAtWalk(p.x,p.z);
}
export function buildNeedleLanding(){
 const root=new T.Group(),P=[],K=[],roofP=[],roofC=[],parts=[],obj=new T.Object3D();
 root.position.set(origin.x,0,origin.z);root.rotation.y=FROSTGLASS.yaw;
 const limestone=['#737d79','#848275','#8f8877','#a09681','#627575'].map(C);
 const red=C('#843d32'),dark=C('#432f2a'),green=C('#457068'),cream=C('#ccb493'),steel=C('#525958');
 const t=(w,u,h=0)=>V(w,datum(w,u)+h,u*direction);
 const p=(w,y,u)=>V(w,y,u*direction);
 const anchor=datum(0,-8.0);
 let slabs=0,blocks=0;
 function tri(a,b,c,s,x=0){const q=x?roofP:P,v=x?roofC:K;for(const n of [a,b,c]){q.push(...n.toArray());v.push(...s.toArray());}}
 function quad(a,b,c,d,s,k=0){tri(a,b,c,s,k);tri(a,c,d,s,k);}
 function box(at,w,h,d,c,k=0,rot=new T.Quaternion()){parts.push({at,w,h,d,c,k,rot});}
 function beam(a,b,w,d,c){const delta=b.clone().sub(a);box(a.clone().lerp(b,.5),w,delta.length(),d,c,0,new T.Quaternion().setFromUnitVectors(Y,delta.normalize()));}
 // Lower yard is a continuous walk off the boards rather than a raised,
 // decorative platform. Each corner sits on the real quay-grade surface.
 for(let j=0;j<23;j++)for(let k=0;k<18;k++){
  const u=1.3-j*1.14,z=u-1.11,x=-9+(k+(j%2)*.27)*.98,y=x+.944;
  const width=5.0+4.2*Math.sin(Math.PI*(j+.5)/23)**.72;
  if(Math.abs((x+y)*.5)>width)continue;
  quad(t(x+.025,u-.017,.046),t(y-.019,u-.021,.047),t(y-.017,z+.022,.047),t(x+.023,z+.027,.045),
   limestone[(j*2+k)%limestone.length].clone().multiplyScalar(.90+.22*R(j,k)));
  slabs++;
 }
 for(const w of [-1,1])for(let j=0;j<18;j++){
  const u=-.8-j*1.11,a=w*(8.8-.65*Math.cos(j*.25)),b=w*(8.8-.65*Math.cos((j+1)*.25));
  for(let s=0;s<3;s++){
   const y=-1.09+s*.58,h=y+.542,x=.025+(s%2)*.014;
   quad(t(a,u-x,y),t(b,u-1.09+x,y),t(b,u-1.09+x,h),t(a,u-x,h),limestone[(j+s)%5].clone().multiplyScalar(.83+.32*R(s,j)));
   blocks++;
  }
  quad(t(a-w*.24,u,.64),t(b-w*.24,u-1.11,.64),t(b+w*.20,u-1.11,.64),t(a+w*.20,u,.64),limestone[3]);
 }
 // A broad harbor mouth makes the approach legible all the way from the
 // skiff. The doorway remains clear; a lantern and banner hang off-axis.
 for(const w of [-4.64,4.64]){
  const y=datum(w,-8.2);box(p(w,y+.11,-8.2),1.19,1.29,1.35,limestone[0],1);
  beam(p(w,y+.74,-8.2),p(w,anchor+6.66,-8.2),.46,.46,red);
  beam(p(w,anchor+5.53,-8.2),p(w*.76,anchor+6.49,-8.22),.25,.29,red);
  box(p(w*.86,anchor+4.78,-8.13),.38,.55,.39,steel);
  box(p(w*.86,anchor+4.75,-7.90),.29,.36,.07,cream,1);
 }
 box(p(0,anchor+6.53,-8.25),10.34,.44,.44,red);
 box(p(0,anchor+5.85,-7.98),2.41,.66,.16,dark);
 for(let i=0;i<7;i++){const x=-.80+i*.265,z=-7.87;box(p(x,anchor+5.86,z),.08+.034*R(i,12),.28+.07*R(i+5,6),.055,cream,1);}
 function ridge(x,u,w,d,h,c,key){
  const f=(a,b)=>p(x+a*w,h+2.32*(1-Math.abs(b)**.78)-.61*Math.max(0,Math.abs(a)-.64)*(1-Math.abs(b))+.48*Math.abs(a)**5*Math.abs(b)**5,u+b*d*(1-.078*Math.abs(a)**3));
  for(let j=0;j<37;j++)for(let k=0;k<18;k++){
   const a=-1+j*2/37,b=-1+k*2/18,x=a+2/37,y=b+2/18;
   quad(f(a,b),f(x,b),f(x,y),f(a,y),c.clone().multiplyScalar(.82+.28*R(j+key,k)),1);
  }
  for(const b of [-1,0,1])for(let j=0;j<20;j++){const a=-1+j*.1;beam(f(a,b),f(a+.1,b),.12,.13,b===0?steel:c);}
 }
 ridge(0,-8.2,5.7,2.25,anchor+6.49,red,7);
 for(let i=0;i<axes.length;i++){
  const [x,u,w,d,h]=axes[i],y=datum(x,u)+.14;
  const gy=Math.min(datum(x-w/2,u-d/2),datum(x+w/2,u-d/2),datum(x-w/2,u+d/2),datum(x+w/2,u+d/2))-.55;
  box(p(x,(gy+y)/2,u),w+.31,y-gy,d+.24,limestone[i],1);
  box(p(x,y+h*.5,u),w,h,d,cream,1);
  for(const dx of [-w*.5,0,w*.5])box(p(x+dx,y+h*.51,u+d*.52),.13,h*.97,.19,red);
  for(const dy of [.81,h*.58,h-.42])box(p(x,y+dy,u+d*.52),w+.21,.16,.17,red);
  for(const dx of [-w*.23,w*.23]){
   box(p(x+dx,y+h*.71,u+d*.53),w*.24,h*.23,.17,dark);
   for(const j of [-1,0,1])box(p(x+dx+j*w*.064,y+h*.71,u+d*.546),.042,h*.22,.08,red);
  }
  box(p(x,y+h*.245,u+d*.52),w*.21,h*.35,.16,green);
  // Wharf awnings use uneven cloth depth and leave the stone fan open.
  for(let j=0;j<20;j++)for(let k=0;k<8;k++){
   const f=(r,t)=>p(x+(r-.5)*(w*.85),y+h*.49-t*.70+.16*Math.sin(r*18)*t,u+d*.51+t*1.31);
   const r=j/20,t=k/8;
   quad(f(r,t),f(r+.05,t),f(r+.05,t+.125),f(r,t+.125),j%5===0?cream:green,1);
  }
  ridge(x,u,w*.60,d*.60,y+h-.025,i?green:red,13+i*9);
 }
 const make=(a,b,mat)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('color',new T.Float32BufferAttribute(b,3));g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return g;};
 const ms=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide}),{weight:.57});
 const mr=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide});
 const geos=[make(P,K,ms),make(roofP,roofC,mr)];
 const bg=new T.BoxGeometry(),bm=new T.MeshStandardMaterial({roughness:.8});coatFrostglassMarketWood(bm);
 bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(parts,a=>a.k),1));
 const mesh=new T.InstancedMesh(bg,bm,parts.length);parts.forEach((a,i)=>{obj.position.copy(a.at);obj.scale.set(a.w,a.h,a.d);obj.quaternion.copy(a.rot);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,a.c);});mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);
 return {root,receipt:{pierToCourtyard:true,plankToStoneTiles:slabs,retainingBlocks:blocks,gateSpan:8.8,shoreHouses:2,draws:3},dispose(){mesh.dispose();[...geos,ms,mr,bg,bm].forEach(v=>v.dispose());}};
}
