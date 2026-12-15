import * as T from 'three';
import {cloudRootSeat,cloudRootBed,cloudRootLocal} from './cloudroot-vale.mjs';
import {glassCoilLocal} from './glasscoil-caldera.mjs';
import {groundAtWalk,hash} from './world.mjs';
const S=-1450,R=cloudRootBed(S),base=cloudRootSeat(S,R),span=30;
const tone=['#5c6255','#7c7e69','#9e9780','#494c47','#745c42','#93856a'].map(x=>new T.Color(x));
const world=(u,v)=>cloudRootSeat(S+u,R+v);
const H=(u,v)=>{const p=world(u,v);return groundAtWalk(p.x,p.z);};
const smooth=(a,b,x)=>{const q=Math.min(1,Math.max(0,(x-a)/(b-a)));return q*q*(3-2*q);};
let deck;
function deckH(){return deck??=(Math.max(H(0,-25),H(0,25))+.46);}
export function cloudBridgeLocal(x,z){
 const q=glassCoilLocal(x,z),p=cloudRootLocal(q.u,q.v);
 return {u:p.s-S,v:p.t-R};
}
export function cloudBridgeFloor(x,z,ground){
 if((x-base.x)**2+(z-base.z)**2>43**2)return ground;
 const p=cloudBridgeLocal(x,z),d=Math.abs(p.v);
 if(Math.abs(p.u)>3.53||d>span)return ground;
 const y=deckH()+.34*Math.cos(p.v*Math.PI/42),r=smooth(16,span,d);
 return Math.max(ground,y*(1-r)+ground*r);
}
export const cloudBridgeNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<1350;
export function cloudBridgeReviewSeat(){
 const a=world(0,35),b=world(0,-12);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.032};
}
export function buildCloudRootBridge(){
 const root=new T.Group();root.name='Stonebrook · double arch footbridge';root.position.set(base.x,0,base.z);
 const P=[],C=[],I=[];
 function add(u,y,v,c){
  const p=world(u,v),i=P.length/3;P.push(p.x-base.x,y,p.z-base.z);C.push(...c.toArray());return i;
 }
 function quad(a,b,c,d,col){const i=add(...a,col);add(...b,col);add(...c,col);add(...d,col);I.push(i,i+1,i+2,i,i+2,i+3);}
 const paint=(m,n,k)=>tone[k].clone().multiplyScalar(.83+.27*hash(m,n,330787));
 const surface=(u,v)=>{const p=world(u,v);return cloudBridgeFloor(p.x,p.z,H(u,v));};
 let setts=0;
 for(let j=0;j<60;j++){
  const a=-span+j,b=a+.981;
  for(let k=0;k<6;k++){
   const u=-3.4+k*(6.8/6),v=u+1.10;
   quad([u,surface(u,a)+.031,a],[v,surface(v,a)+.031,a],[v,surface(v,b)+.031,b],[u,surface(u,b)+.031,b],paint(j,k,(j+k)%5===0?2:0));setts++;
  }
 }
 const crown=deckH()-.67;
 // Both masonry arcs are real semi-elliptical barrel faces sharing the
 // centre pier. The height of the upper walking surface is independent.
 let voussoirs=0;
 for(const arch of [-7.6,7.6]){
  const r=7.47,rise=3.87,spring=crown-rise,sides=[-3.53,3.53],point=(a,R,u)=>[u,spring+rise*Math.sin(a)*R,arch+r*Math.cos(a)*R];
  for(let j=0;j<26;j++){
   const a=j*Math.PI/26,b=(j+1)*Math.PI/26-.002,A=1.12;
   for(const u of sides)quad(point(a,1,u),point(b,1,u),point(b,A,u),point(a,A,u),paint(j,Math.round(arch),j%6===0?2:1));
   quad(point(a,1,sides[0]),point(b,1,sides[0]),point(b,1,sides[1]),point(a,1,sides[1]),paint(j,81,3));voussoirs++;
  }
  for(const u of sides)for(let j=-7;j<7;j++){
   const t=arch+j,j1=t+1,crown0=spring+rise*Math.sqrt(Math.max(0,1-((t-arch)/r)**2))+.33,
    crown1=spring+rise*Math.sqrt(Math.max(0,1-((j1-arch)/r)**2))+.33;
   quad([u,crown0,t],[u,crown1,j1],[u,deckH()-.021,j1],[u,deckH()-.021,t],paint(j,9,0));
  }
 }
 for(const u of [-3.45,3.45])for(let k=-19;k<19;k++){
  const j=k+1,Y=surface(u,k),Z=surface(u,j),o=u+Math.sign(u)*.42;
  quad([u,Y,k],[u,Z,j],[u,Z+.72,j],[u,Y+.72,k],paint(k,12,1));
  quad([u,Y+.72,k],[u,Z+.72,j],[o,Z+.72,j],[o,Y+.72,k],paint(k,13,2));
  quad([o,Y,k],[o,Z,j],[o,Z+.72,j],[o,Y+.72,k],paint(k,12,0));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
 const mesh=new T.Mesh(g,m);mesh.receiveShadow=mesh.castShadow=true;root.add(mesh);
 return {root,receipt:{bridgeSetts:setts,bridgeArches:2,bridgeVoussoirs:voussoirs,bridgeLength:span*2},dispose(){g.dispose();m.dispose();}};
}
