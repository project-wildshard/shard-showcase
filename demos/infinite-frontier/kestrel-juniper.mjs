import {kestrelRoadSideDistance} from './kestrel-road-field.mjs';
// Wind-cropped, rooted juniper grows on gravel banks and fractured shoulders.
// The close boughs keep their own forks and needles without building every
// needle in the resident valley.
import * as T from 'three';
import {kestrelCenter,kestrelSeat} from './kestrel-gates.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=kestrelSeat(0,0),H=(a,b)=>hash(a,b,48172),R=2*Math.PI;
const needles=['#517560','#677952','#57654f','#8a8a5d','#547268'].map(x=>new T.Color(x));
const bark=new T.Color('#554c3b');
export const kestrelJuniperNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<3750;
function world(s,d){return kestrelSeat(s,kestrelCenter(s)+d);}
let knownSites;
export function kestrelJuniperSites(){
 if(knownSites)return knownSites;
 const batches=[];
 for(let g=0;g<15;g++){
  const start=-3160+421*g,p=world(start+210,0),trees=[];
  for(let i=0;i<108;i++){
   const n=g*113+i,s=start+418*H(n,11),side=i%2?-1:1;
   const d=side*(19+170*H(n,2)**1.4+33*Math.sin(s*.014+side)**2);
   const grove=.54+.37*Math.sin(s*.11+side*4.11)*Math.sin(d*.15+side*.8);
   if(H(n,1)>grove||kestrelRoadSideDistance(s,kestrelCenter(s)+d)<3.1||Math.abs(d)<23||Math.abs(s+1110)<48&&Math.abs(d-28)<17)continue;
   const q=world(s,d),y=groundAtWalk(q.x,q.z);
   const grade=Math.hypot(y-groundAtWalk(q.x+1,q.z),y-groundAtWalk(q.x,q.z+1));
   if(grade>.47||y<52||y>480)continue;
   const h=1.45+4.25*H(n,52)**1.57;
   trees.push({...q,s,d,y,n,h});
  }
  batches.push({...p,trees});
 }
 return knownSites=batches;
}
export function kestrelJuniperClear(x,z){
 for(const b of kestrelJuniperSites()){
  if(Math.hypot(x-b.x,z-b.z)>450)continue;
  if(b.trees.some(t=>(x-t.x)**2+(z-t.z)**2<(.16+t.h*.085)**2))return false;
 }
 return true;
}
export function buildKestrelJunipers(){
 const root=new T.Group();root.name='Kestrel · rooted wind-combed juniper';root.position.set(O.x,0,O.z);
 const trunks=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 const leaves=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const timer={value:0};
 leaves.onBeforeCompile=s=>{
  s.uniforms.kestrelBreeze=timer;
  s.vertexShader='uniform float kestrelBreeze; attribute float juniperFlex;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\ntransformed.x+=juniperFlex*(.19*sin(kestrelBreeze*1.91+position.z*.022+position.x*.08)+.07*sin(kestrelBreeze*3.8+position.x*.13));');
 };
 function arrays(){return {p:[],i:[],c:[],w:[]};}
 function put(g,x,y,z,c,w=0){const n=g.p.length/3;g.p.push(x-O.x,y,z-O.z);g.c.push(...c.toArray());g.w.push(w);return n;}
 function mesh(g,mat,flex){
  const t=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(g.p,3)).setAttribute('color',new T.Float32BufferAttribute(g.c,3)).setIndex(g.i);
  if(flex)t.setAttribute('juniperFlex',new T.Float32BufferAttribute(g.w,1));
  t.computeVertexNormals();t.computeBoundingSphere();const m=new T.Mesh(t,mat);m.receiveShadow=true;return {t,m};}
 const bands=[];let rooted=0,boughs=0,fronds=0;
 for(const band of kestrelJuniperSites()){
  const A=arrays(),B=arrays();
  for(const a of band.trees){
   const h=a.h,tilt=.22+.47*H(a.n,32),angle=.42+(H(a.n,29)-.5)*1.6,c=Math.cos(angle),s=Math.sin(angle);
   const spine=t=>[a.x+h*tilt*c*t*t,a.y+h*t,a.z+h*tilt*s*t*t];
   function tube(old,new0,w0,w1,tint){
    let k=A.p.length/3;
    for(const [row,T] of [[0,old],[1,new0]]){
     const w=row?w1:w0;
     for(let i=0;i<6;i++){
      const f=R*i/6,c0=tint.clone().multiplyScalar(.78+.25*H(a.n,24+i));
      put(A,T[0]+w*Math.cos(f),T[1],T[2]+w*Math.sin(f),c0);
      if(row){const v=k+i,q=k+(i+1)%6;A.i.push(v,q,q+6,v,q+6,v+6);}
     }
    }
   }
   for(let t=0;t<6;t++)tube(spine(t/6),spine((t+1)/6),h*(.076*(1-t/6)+.009),h*(.076*(1-(t+1)/6)+.009),bark);
   for(let f=0;f<8;f++){
    const t=.28+.084*f,o=spine(t),yaw=angle+1.48*Math.sin(f*2.17)+(f%2?1.18:-1.13),L=h*(.39*(1-t)+.14)*(.72+.49*H(a.n,f+63));
    const D=[Math.cos(yaw),Math.sin(yaw)];
    const hinge=[o[0]+D[0]*L*.61,o[1]+.12*L,o[2]+D[1]*L*.61],tip=[o[0]+D[0]*L,o[1]+L*.34,o[2]+D[1]*L];
    tube(o,hinge,L*.097,L*.051,bark);tube(hinge,tip,L*.052,L*.014,bark);boughs++;
    for(let fan=0;fan<6;fan++){
     const u=.31+fan*.14,side=fan%2?1:-1,origin=[o[0]+D[0]*L*u,o[1]+L*u*u*.33,o[2]+D[1]*L*u];
     const yaw2=yaw+side*(.48+.53*H(a.n,fan+114)),P=[Math.cos(yaw2),Math.sin(yaw2)];
     const len=L*(.42+.52*H(a.n,f*7+fan+129));
     const ink=needles[(a.n+f+fan)%needles.length].clone().multiplyScalar(.88+.19*H(a.n,fan+88));
     for(let j=0;j<5;j++){
      const l=(j+.4)/5,w=len*.19*(1-.62*l),u0=origin[0]+P[0]*len*l,z0=origin[2]+P[1]*len*l,y0=origin[1]+len*l*.31;
      const p=put(B,u0-P[1]*w,y0-w*.25,z0+P[0]*w,ink,.15*l);
      put(B,u0+P[1]*w,y0+w*.28,z0-P[0]*w,ink,.15*l);
      put(B,u0+P[0]*len*.33,y0+len*(.22+.08*H(a.n,117+j)),z0+P[1]*len*.33,ink.clone().multiplyScalar(1.12),.32*l);
      B.i.push(p,p+1,p+2);fronds++;
     }
    }
   }rooted++;
  }
  if(!A.i.length)continue;
  const a=mesh(A,trunks,false),b=mesh(B,leaves,true);root.add(a.m,b.m);bands.push({...band,a,b});
 }
 let visible=0;
 return {root,receipt:{kestrelJunipers:rooted,kestrelJuniperBoughs:boughs,kestrelJuniperNeedleFans:fronds,kestrelJuniperBatches:bands.length},
  tick(t,x,z,up){timer.value=t;visible=0;for(const k of bands){const d=Math.hypot(k.x-x,k.z-z);k.a.m.visible=d<980;k.b.m.visible=d<(up>110?470:730);if(k.b.m.visible)visible++;}},
  state:()=>({juniperVisible:visible}),dispose(){for(const k of bands){k.a.t.dispose();k.b.t.dispose();}trunks.dispose();leaves.dispose();}};
}
