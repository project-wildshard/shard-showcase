import * as T from 'three';
import {glassCoilLocal,glassCoilSeat,GLASSCOIL} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const U=17198,V=5867,site=glassCoilSeat(U,V),seed=755184;
const E=[[-39,-31,21,16,.18],[-10,-26,17,13,-.24],[22,-33,21,15,.14],[51,-40,23,17,-.15],[-19,28,19,14,-.08],[22,29,26,14,.24]];
const colors=['#b98555','#bf9f72','#79664a','#9d684c','#aab6a0','#54777b','#445c5b','#694339','#4a4440','#867059','#af673c','#53534d'].map(a=>new T.Color(a));
const land=(x,z)=>{const q=glassCoilSeat(U+x,V+z);return groundAtWalk(q.x,q.z);};
export const ashwindVisible=(x,z)=>Math.hypot(x-site.x,z-site.z)<1250;
export function ashwindRouteAllows(x,z){const q=glassCoilLocal(x,z),u=q.u-U,v=q.v-V;
 for(const [a,b,L,W,angle] of E){
  const c=Math.cos(angle),s=Math.sin(angle),p=(u-a)*c+(v-b)*s,j=-(u-a)*s+(v-b)*c;
  if(Math.abs(Math.abs(p)-L*.46)<.46&&Math.abs(Math.abs(j)-W*.43)<.46)return false;
 }
 return true;
}
export function ashwindRouteSeat(){
 const p=glassCoilSeat(U-66,V),q=glassCoilSeat(U+7,V-3);
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:.016};
}
export function ashwindClothWeight(a,b){
 return Math.max(0,Math.sin(a*Math.PI))*Math.pow(Math.max(0,Math.sin(b*Math.PI)),.75);
}
export function buildAshwind(){
 const root=new T.Group();root.position.set(site.x,0,site.z);root.rotation.y=GLASSCOIL.yaw;
 root.name='Ashwind · saddle tents and way-station';
 const P=[],C=[],IX=[],WIND=[];let panels=0,posts=0,stalls=0,flags=0;
 const paint=(a,b,id)=>colors[id].clone().multiplyScalar(.82+.28*hash(a,b,seed));
 const face=(a,b,c,d,col,weights=[0,0,0,0])=>{
  const j=P.length/3;
  for(const [i,q] of [a,b,c,d].entries()){P.push(...q);C.push(...col.toArray());WIND.push(weights[i]);} IX.push(j,j+1,j+2,j,j+2,j+3);
 };
 const groundBox=(x,z,W,D,H,id)=>{
  const yy=land(x,z)-.08;
  const A=[x-W/2,yy,z-D/2],B=[x+W/2,yy,z-D/2],D0=[x-W/2,yy,z+D/2],C0=[x+W/2,yy,z+D/2];
  const q=[A,B,C0,D0]; const top=q.map(([x,y,z])=>[x,y+H,z]);
  for(let i=0;i<4;i++)face(q[i],q[(i+1)%4],top[(i+1)%4],top[i],paint(i,id,id));
  face(top[0],top[1],top[2],top[3],paint(id,2,id));
 };
 const post=(x,z,top,idx)=>{
  const bottom=land(x,z)-.19,r=.171,T=Math.PI*2, q=(a,y)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];
  for(let i=0;i<7;i++){
   const a=i*T/7,b=(i+1)*T/7;face(q(a,bottom),q(b,bottom),q(b,top),q(a,top),paint(i,idx,8));
  }posts++;
 };
 for(const [id,[x,z,L,W,ang]] of E.entries()){
  const ca=Math.cos(ang),sa=Math.sin(ang),xz=(a,b)=>[x+a*ca-b*sa,z+a*sa+b*ca];
  const corners=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b])=>xz(a*L*.46,b*W*.43));
  const base=Math.max(...corners.map(([x,z])=>land(x,z)));
  const canopy=(a,b)=>{
   const [X,Z]=xz(L*(a-.5),W*(b-.5));
   const rib=1-Math.abs(b*2-1),tail=(Math.sin(a*Math.PI)**.65),crease=.11*Math.sin(a*12.4+b*15.4+id)*tail;
   const y=base+2.6+3.31*rib-.42*Math.sin(b*Math.PI*2)**2*tail+crease+.36*Math.abs(a*2-1)*rib;
   return [X,y,Z];
  };
  for(let j=0;j<24;j++)for(let i=0;i<16;i++){
   const a=j/24,b=(j+1)/24,d=i/16,e=(i+1)/16;
   const band=(i+id)%7===0?1:id%2===0?0:5;
   face(canopy(a,d),canopy(b,d),canopy(b,e),canopy(a,e),paint(j,i+id*21,band),[ashwindClothWeight(a,d),ashwindClothWeight(b,d),ashwindClothWeight(b,e),ashwindClothWeight(a,e)]);panels++;
  }
  for(const [x,z] of corners)post(x,z,base+3.19,id);
  for(const sign of [-1,1]){
   const [px,pz]=xz(sign*L*.46,0);post(px,pz,base+6.02,id);
  }
  const [sx,sz]=xz(-L*.24,(z<0?1:-1)*W*.21);
  groundBox(sx,sz,3.15,1.37,1.02,id%2===0?7:9);
  const [rx,rz]=xz(L*.22,0);groundBox(rx,rz,1.24,.91,.92,8);stalls++;
 }
 for(const [x,z,r] of [[-30,-14,2.25],[1,17,2.88],[37,-22,2.0],[-36,23,1.72]]){
  for(let k=0;k<18;k++){
   const a=k*Math.PI/9,b=(k+1)*Math.PI/9;
   const Q=(t,R,f)=>{const X=x+R*Math.cos(t),Z=z+R*Math.sin(t);return [X,land(X,Z)+f,Z];};
   face(Q(a,r,-.02),Q(b,r,-.02),Q(b,r,.62),Q(a,r,.62),paint(k,r,11));
   face(Q(a,r,.62),Q(b,r,.62),Q(b,r-.53,.60),Q(a,r-.53,.60),paint(k,8,9));
  }
 }
 for(const [id,[x,z]] of [[-44,22],[-28,-14],[5,19],[42,-12],[60,20]].entries()){
  const top=land(x,z)+6.5+id*.24,side=id%2===0?1:-1;
  post(x,z,top+1.0,id+40);
  for(let j=0;j<13;j++){
   const a=j/13,b=(j+1)/13;
   const q=(h,k)=>[x+side*3.9*h,top-.14*h-k*(1.30-.57*h),z+Math.sin(h*5.1+id)*.31*h];
   face(q(a,0),q(b,0),q(b,1),q(a,1),paint(j,id,id%2===0?4:10),[1.4*a,1.4*b,1.4*b,1.4*a]);
  }
  flags++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('fabricMotion',new T.Float32BufferAttribute(WIND,1)).setIndex(IX);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 const clock={value:0};
 mat.onBeforeCompile=s=>{
  s.uniforms.ashwindClock=clock;
  s.vertexShader='uniform float ashwindClock; attribute float fabricMotion;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float gust=sin(position.x*.73+position.z*.67-ashwindClock*2.42);
   float kick=.61*sin(position.x*.37-position.z*.32-ashwindClock*1.24);
   transformed.y+=fabricMotion*(gust*.16+kick*.11);
   transformed.z+=fabricMotion*(gust*.23+kick*.14);
   transformed.x+=fabricMotion*.058*kick;`);
 };
 mat.customProgramCacheKey=()=> 'arc-suspended-cloth-pulses';
 const group=new T.Mesh(g,mat);group.castShadow=group.receiveShadow=true;root.add(group);
 return {root,receipt:{canopies:E.length,clothPanels:panels,posts,stalls,cisterns:4,flags},tick(t){clock.value=t;},get clock(){return clock.value;},dispose(){g.dispose();mat.dispose();}};
}
