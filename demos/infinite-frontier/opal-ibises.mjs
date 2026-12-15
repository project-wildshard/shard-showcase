// Pale, copper-edged ibises nest on the dry chalk verges of the Opal
// basins. They take flight from their grounded positions when approached.
import * as T from 'three';
import {opalBasins,opalBasinOffset,opalSeat,opalWaterAt} from './opal-terraces.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=opalSeat(0,0),r=(a,b)=>hash(a,b,72371),turn=Math.PI*2;
const sw=[[-1.22,9],[1.02,10],[-1.45,13],[2.47,8],[1.83,6],[3.39,7]];
const nearBody=opalSeat(...opalBasinOffset(opalBasins[2],sw[2][0],1.008));
export const opalIbisesNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4520;
export function opalIbisesEntry(){
 const b=opalBasins[2],p=opalSeat(...opalBasinOffset(b,sw[2][0],1.073));
 return {...p,yaw:Math.atan2(nearBody.x-p.x,nearBody.z-p.z),pitch:.008};
}
function nests(){
 return sw.map(([a,count],i)=>{
  const b=opalBasins[i],center=opalSeat(...opalBasinOffset(b,a,1.009)),birds=[];
  for(let n=0;n<count;n++){
   const phase=(r(i,n+15)-.5)*.118,w=a+phase;
   const q=opalSeat(...opalBasinOffset(b,w,1.012+.025*r(i*43+n,7))),y=groundAtWalk(q.x,q.z);
   if(opalWaterAt(q.x,q.z))continue;
   birds.push({...q,y,i,n,scale:.84+.36*r(i*7+n,38),phase:r(i*91+n,12)*turn});
  }
  return {...center,index:i,birds};
 });
}
export function buildOpalIbises(){
 const root=new T.Group();root.name='Opal · chalk-bank ibises';root.position.set(O.x,0,O.z);
 const pearl=new T.MeshStandardMaterial({color:'#e8dfc5',roughness:.86}),cream=new T.MeshStandardMaterial({color:'#c9c6a5',roughness:.87}),
 rust=new T.MeshStandardMaterial({color:'#a8473f',roughness:.83}),char=new T.MeshStandardMaterial({color:'#4a4541',roughness:.88});
 const feather=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const palette=['#ded2ad','#e5dec7','#b3b4a1','#b58371','#736759'].map(a=>new T.Color(a));
 const sphere=new T.SphereGeometry(1,11,7),tube=new T.CylinderGeometry(1,1,1,6),axis=new T.Vector3(0,1,0),D=new T.Vector3(),M=new T.Vector3();
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const create=(mat,geom= sphere)=>new T.Mesh(geom,mat);
 function ell(root,x,y,z,a,b,c,mat){const q=create(mat);root.add(q);q.position.set(x,y,z);q.scale.set(a,b,c);return q;}
 function placePiece(mesh,a,b,width){
  D.subVectors(b,a);M.copy(a).addScaledVector(D,.5);mesh.position.copy(M);
  const h=D.length();mesh.quaternion.setFromUnitVectors(axis,D.normalize());mesh.scale.set(width,h,width);
 }
 function limb(root,a,b,w,m){const q=create(m,tube);root.add(q);placePiece(q,a,b,w);return q;}
 function sheet(dir){
  const P=[],C=[],I=[];
  // Spanwise skeleton carries tapered overlapping feather blades.
  const ribs=[[.04,.023,.18], [.23,.072,.27],[.49,.068,.24],[.71,.036,.14],[.93,-.026,.009]];
  for(let k=0;k<ribs.length;k++){
   const [x,y,z]=ribs[k],tail=[.31,.36,.38,.31,.22][k];
   for(const [u,v,w,c] of [[x,y,z,0],[x+.042,y+.023,z-tail*.34,1],[x+.084,y-.030,z-tail,2]]){
    P.push(dir*u,v,w);C.push(...palette[k>2?c+2:c].toArray());
   }
   if(k)for(let j=0;j<2;j++){const t=k*3+j;I.push(t-3,t-2,t,t,t-2,t+1);}
  }
  for(let i=0;i<13;i++){
   const t=i/13,k=P.length/3,x=.13+t*.79,y=.041*Math.sin(t*3.6),z=.053-.125*t,len=.19+.12*Math.sin(t*2.6);
   P.push(dir*x,y,z,dir*(x+.11),y+.012,z-.043,dir*(x+.13),y-.035,z-len,dir*(x+.063),y-.017,z-len*.97);
   for(let j=0;j<4;j++)C.push(...palette[t>.7?3+(j>1?1:0):(j%3)].toArray());
   I.push(k,k+1,k+2,k,k+2,k+3);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();return g;
 }
 const wingShapes=[sheet(-1),sheet(1)],flocks=[];
 for(const q of nests()){
  const cohort=[];
  for(const n of q.birds){
   const bird=new T.Group();bird.name='chalk-bank ibis';root.add(bird);bird.scale.setScalar(n.scale);
   const trunk=new T.Group();bird.add(trunk);
   ell(trunk,0,.54,-.07,.162,.184,.35,pearl).rotation.x=-.22;
   ell(trunk,0,.56,-.32,.120,.076,.21,cream).rotation.x=.18;
   const upper=V(0,.74,.22),collar=V(0,.91,.213),face=V(0,1.03,.355),root0=V(0,.6,.1);
   limb(trunk,root0,upper,.069,pearl);limb(trunk,upper,collar,.051,pearl);limb(trunk,collar,face,.050,pearl);
   ell(trunk,0,1.048,.377,.077,.079,.102,pearl);
   for(const side of [-1,1])ell(trunk,.061*side,1.071,.409,.013,.014,.012,char);
   const jaws=[V(0,1.038,.445),V(0,1.027,.540),V(0,.999,.639),V(0,.951,.731)];
   for(let i=0;i<3;i++)limb(trunk,jaws[i],jaws[i+1],.024-i*.004,rust);
   const legs=[];
   for(const side of [-1,1]){
    const hip=V(side*.092,.50,-.02),knee=V(side*.092,.24,-.07),tip=V(side*.09,.023,.051);
    const outer=limb(trunk,hip,knee,.018,rust),inner=limb(trunk,knee,tip,.015,rust);
    const toes=limb(trunk,tip,V(side*.09,.022,.15),.011,char);
    legs.push({side,hip,knee,tip,outer,inner,toes});
   }
   const wings=[];
   for(const [i,d] of [-1,1].entries()){
    const wing=new T.Mesh(wingShapes[i],feather);wing.position.set(.094*d,.69,.048);trunk.add(wing);wings.push({d,wing});
   }
   cohort.push({...n,bird,trunk,wings,legs});
  }
  flocks.push({...q,cohort,scare:-100,heading:.81+r(q.index,55)*2.14});
 }
 let active=0,inFlight=0,clock=0;
 const smooth=(a,b,x)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v);};
 return {root,receipt:{opalIbisFlocks:flocks.length,opalIbisBirds:flocks.reduce((s,f)=>s+f.cohort.length,0)},
  tick(t,x,z,foot){
   active=0;inFlight=0;clock=t;
   for(const f of flocks){
    const d=Math.hypot(x-f.x,z-f.z),live=d<1140;
    if(d<34&&foot&&t-f.scare>16)f.scare=t;
    const a=t-f.scare,burst=a>=0&&a<14.2;
    for(const n of f.cohort){
     n.bird.visible=live;if(!live)continue;active++;
     const up=burst?smooth(0,1.5,a)*(1-smooth(10.3,14.2,a)):0;
     const loop=turn*(a/14.2)+n.phase*.16,len=(3.0+6.6*r(n.i,n.n+102))*up;
     const x=n.x+Math.sin(loop)*len,z=n.z+(Math.cos(loop)-.46)*len;
     n.bird.position.set(x-O.x,n.y+(1.7+3.4*r(n.i,n.n+24))*up,z-O.z);
     n.bird.rotation.y=f.heading+up*Math.atan2(Math.cos(loop),-Math.sin(loop));
     n.trunk.rotation.x=-up*.38;
     for(const {d,wing} of n.wings){
      const flap=(.24+.87*Math.sin(t*11.3+n.phase))*up;
      wing.rotation.z=d*(flap+(-1.31)*(1-up));
      wing.rotation.y=d*(.91*(1-up)-.16*up);
     }
     for(const l of n.legs){
      const toe=V(l.side*.09,.024+up*.38,.056-up*.60),k=V(l.side*.092,.23+up*.11,-.075-up*.21);
      placePiece(l.outer,l.hip,k,.018);placePiece(l.inner,k,toe,.015);l.toes.position.set(toe.x,toe.y,toe.z+.05);
     }
     if(up>.12)inFlight++;
    }
   }
  },state:()=>({visibleIbises:active,ibisesAloft:inFlight,ibisClock:clock}),dispose(){sphere.dispose();tube.dispose();for(const q of wingShapes)q.dispose();pearl.dispose();cream.dispose();rust.dispose();char.dispose();feather.dispose();}};
}
