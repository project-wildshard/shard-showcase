import * as T from 'three';
import {cloudRootBed,cloudRootSeat,cloudMillLandmark} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const S=-1192,R=cloudRootBed(S)+30,base=cloudMillLandmark;
const point=(u,v)=>cloudRootSeat(S+u,R+v);
const H=(u,v)=>{const p=point(u,v);return groundAtWalk(p.x,p.z);};
const tones=['#6c6351','#92836a','#5e4835','#876448','#b09568','#464d4a','#695d50','#6f4d32','#bd9d77'].map(v=>new T.Color(v));
export const cloudMillNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<860;
export const cloudMillCanOperate=(x,z)=>{const p=point(-9,3);return Math.hypot(x-p.x,z-p.z)<11.9;};
export function cloudMillEntry(){
 const a=point(-29,5),b=point(-3,2);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.019};
}
export function buildCloudMill(saved=false){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Stonebrook Willow Mill';
 const P=[],C=[],I=[];let slats=0,shingles=0,piles=0;
 const ink=(i,j,k)=>tones[k].clone().multiplyScalar(.82+.32*hash(i,j,884211));
 function add(u,y,v,c){const p=point(u,v),n=P.length/3;P.push(p.x-base.x,y,p.z-base.z);C.push(...c.toArray());return n;}
 function face(a,b,c,d,t){const n=add(...a,t);add(...b,t);add(...c,t);add(...d,t);I.push(n,n+1,n+2,n,n+2,n+3);}
 function box(u,v,h,w,d,t,k,j=0){
  const q=[[-w,-d],[w,-d],[w,d],[-w,d]],low=q.map(([x,z])=>[u+x,h,v+z]),up=q.map(([x,z])=>[u+x,h+t,v+z]);
  for(let i=0;i<4;i++){const p=(i+1)%4;face(low[i],low[p],up[p],up[i],ink(i+j,j,k));}
  face(up[0],up[1],up[2],up[3],ink(j,23,k));
 }
 const y=Math.max(H(-7,5),H(7,5),H(0,-4))+.49;
 for(let m=0;m<4;m++)for(let n=0;n<6;n++){
  const u=-6+n*2.35,v=-3+m*2.42,h=H(u,v)-.32;box(u,v,h,1.19,1.23,y-h,0,m+n);piles++;
 }
 for(const side of [-1,1]){
  for(let i=0;i<24;i++){
   const u=-7.65+i*.66,v=side*5.02,open=side<0&&i>7&&i<13;
   if(!open){box(u,v,y,.328,.126,5.6,2+(i+1)%2,i);slats++;}
  }
  for(let i=0;i<16;i++){
   const v=-4.92+i*.65,h=5.78+(1-Math.abs(v)/5.2)*2.9;
   box(side*7.89,v,y,.137,.322,h,3+(i%5===0?1:0),i);slats++;
  }
  const ridge=(u,v)=>[u,y+8.84-Math.abs(v)*.536-.028*(u*u/56),v];
  for(let i=0;i<24;i++)for(let j=0;j<12;j++){
   const u=-8.67+i*.73+(j%2)*.13,w=(j/12)*6.23,t=(j+1)/12*6.23;
   face(ridge(u,side*w),ridge(u+.712,side*w),ridge(u+.712,side*t),ridge(u,side*t),ink(i,j,j%7===0?6:5));shingles++;
  }
  for(const z of [-5.08,-2.1,2.1,5.08])box(side*7.93,z,y-.21,.25,.25,6.1,2,7);
  for(const u of [-7.47,-2.8,2.8,7.47])box(u,side*5.15,y-.19,.22,.22,6.06,2,8);
 }
 for(let i=0;i<5;i++)box(-8.7-i*.66,-.3,H(-8.7-i*.66,-.3)-.13,.33,1.88,.25,4,i);
 for(let m=0;m<3;m++){
  const u=9.1+m*1.38,v=3.3,h=H(u,v)-.17;
  box(u,v,h,.62,.83,1.05,7,12+m);box(u,v,h+.09,.66,.86,.15,4,18+m);box(u,v,h+.73,.66,.86,.14,4,20+m);
 }
 const axle=H(-1,-30)+.69+2.43;
 box(-1,-14.9,axle-.11,.12,9.05,.22,2,91);
 const staticGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 staticGeo.computeVertexNormals();staticGeo.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92});
 const barn=new T.Mesh(staticGeo,mat);barn.castShadow=barn.receiveShadow=true;root.add(barn);
 const ringG=new T.TorusGeometry(2.65,.14,6,44),spokeG=new T.BoxGeometry(.17,5.28,.24),paddleG=new T.BoxGeometry(.66,.27,1.35);
 const wood=new T.MeshStandardMaterial({color:'#714f32',roughness:.83}),metal=new T.MeshStandardMaterial({color:'#5a6265',roughness:.61,metalness:.26});
 const wheel=new T.Group(),p=point(-1,-24),axis=point(0,-24),align=new T.Group();
 align.position.set(p.x-base.x,axle,p.z-base.z);
 align.rotation.y=-Math.atan2(axis.z-p.z,axis.x-p.x);
 for(const z of [-.65,.65]){
  const ring=new T.Mesh(ringG,metal);ring.position.z=z;wheel.add(ring);
 }
 for(let i=0;i<7;i++){
  const b=new T.Mesh(spokeG,wood);b.rotation.z=i*Math.PI/7;wheel.add(b);
 }
 for(let i=0;i<16;i++){
  const b=new T.Mesh(paddleG,wood),a=i*2*Math.PI/16;b.position.set(2.58*Math.cos(a),2.58*Math.sin(a),0);
  b.rotation.z=a+Math.PI*.47;wheel.add(b);
 }
 for(const b of wheel.children){b.castShadow=b.receiveShadow=true;}
 align.add(wheel);root.add(align);
 let brake=saved,activeAngle=0,speed=0;
 return {root,receipt:{millPiles:piles,millSlats:slats,millShingles:shingles,millPaddles:16},
  turn(){brake=true;return brake;},tick(dt){speed+=(Number(brake)*.63-speed)*Math.min(1,dt*2.5);activeAngle+=speed*dt;wheel.rotation.z=activeAngle;},
  state(){return {engaged:brake,angle:activeAngle,speed}},dispose(){staticGeo.dispose();mat.dispose();ringG.dispose();spokeG.dispose();paddleG.dispose();wood.dispose();metal.dispose();}};
}
