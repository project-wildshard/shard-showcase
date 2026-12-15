import {makeOpalNeedleCutout} from './opal-needle-cutout.mjs';
import {opalPierLocal} from './opal-reed-pier-field.mjs';
// Fractured roots and wind-shaped tiers, built in basin-local groups.
// Keep the dry trail, the swim entrance, and the working gauges clear.
import * as T from 'three';
import {opalBasins,opalBasinOffset,opalSeat,opalWaterAt,opalSwimEntry} from './opal-terraces.mjs';
import {opalRimSideDistance} from './opal-west-rim-field.mjs';
import {opalGauges} from './opal-gauge-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=opalSeat(0,0),A=opalSwimEntry(),r=(a,b)=>hash(a,b,77126),tau=Math.PI*2;
const wood=new T.Color('#726b54'),leaf=['#63765b','#6d8457','#849461','#a0a56b','#808e61','#a7915f'].map(c=>new T.Color(c));
let memo;
export const opalCypressNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4650;
export function opalCypressSites(){
 if(memo)return memo;const out=[];
 for(const b of opalBasins){
  const q=opalSeat(b.s,b.t),items=[];
  for(let j=0;j<269;j++){
   const i=b.i*277+j,t=tau*r(i,1),rho=1.052+.41*r(i,4)**1.9,sp=opalBasinOffset(b,t,rho),p=opalSeat(...sp);
   const walkway=opalPierLocal(p.x,p.z);if(walkway.s>-25&&walkway.s<101&&Math.abs(walkway.v)<10.2)continue;
   const patch=.57+.27*Math.sin(t*9.0+b.i*.85)+.13*Math.sin(t*23.0+b.i);
   if(r(i,2)>patch||opalWaterAt(p.x,p.z)||opalRimSideDistance(p.x,p.z)<4.6||
       Math.hypot(p.x-A.x,p.z-A.z)<22||opalGauges.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<8))continue;
   const y=groundAtWalk(p.x,p.z),g=Math.hypot(y-groundAtWalk(p.x+1,p.z),y-groundAtWalk(p.x,p.z+1));
   if(y<b.y+1.1||g>.47)continue;
   items.push({...p,i,y,height:2.2+6.8*r(i,8)**1.52});
  }
  out.push({...q,items});
 }
 return memo=out;
}
export function opalCypressClear(x,z){
 return !opalCypressSites().some(q=>Math.hypot(q.x-x,q.z-z)<1120&&q.items.some(p=>(p.x-x)**2+(p.z-z)**2<(.19+p.height*.050)**2));
}
export function buildOpalCypress(){
 const root=new T.Group();root.name='Opal · wind-bent cypresses';root.position.set(O.x,0,O.z);
 const sticks=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95});
 const needle=makeOpalNeedleCutout();
 const leaves=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9,map:needle.texture,alphaTest:.268});
 const clock={value:0};
 leaves.onBeforeCompile=s=>{
  s.uniforms.opalLeafClock=clock;
  s.vertexShader='attribute float crownFlex; uniform float opalLeafClock;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float sh=.16*sin(opalLeafClock*1.84+position.x*.08+position.z*.032)+.048*sin(opalLeafClock*4.8-position.z*.13);
   transformed.x+=sh*crownFlex;transformed.z+=.42*sh*crownFlex;
  `);
 };
 const groups=[];let trees=0,fans=0,forks=0;
 const fresh=()=>({P:[],C:[],I:[],W:[],U:[]});
 const put=(a,x,y,z,c,w)=>{
  const i=a.P.length/3;a.P.push(x-O.x,y,z-O.z);a.C.push(...c.toArray());a.W.push(w);return i;
 };
 for(const g of opalCypressSites()){
  const A=fresh(),B=fresh();
  for(const p of g.items){
   const h=p.height,bend=.11+.24*r(p.i,50),angle=.28+2.12*r(p.i,53),u=Math.cos(angle),v=Math.sin(angle);
   const body=t=>[p.x+u*h*bend*t*t,p.y-.10+h*t,p.z+v*h*bend*t*t];
   const tube=(a,b,lo,hi,seed)=>{
    const q=A.P.length/3;
    for(let j=0;j<2;j++)for(let k=0;k<6;k++){
     const m=(k+.18*j)*tau/6,s=j?b:a,width=(j?hi:lo)*(.81+.32*r(seed,k+40));
     const c=wood.clone().multiplyScalar(.82+.31*r(seed,k));
     put(A,s[0]+Math.cos(m)*width,s[1]+j*.04*Math.sin(m),s[2]+Math.sin(m)*width,c,0);
     if(j){const n=q+k,m=q+(k+1)%6;A.I.push(n,m,m+6,n,m+6,n+6);}
    }
   };
   for(let j=0;j<6;j++)tube(body(j/6),body((j+1)/6),h*(.067*(1-j/6)+.011),h*(.067*(1-(j+1)/6)+.011),p.i+j);
   for(let j=0;j<5;j++){
    const f=(j+.15)*tau/5,d=h*(.13+.20*r(p.i,j+81)),x=p.x+d*Math.cos(f),z=p.z+d*Math.sin(f);
    tube(body(.12),[x,groundAtWalk(x,z)-.04,z],h*.033,h*.022,p.i+j+43);
   }
   for(let k=0;k<7;k++){
    const t=.34+.085*k,o=body(t),a=angle+2.39*k+.4*(r(p.i,k+30)-.5);
    const c=Math.cos(a),s=Math.sin(a),len=h*(.34*(1-t)+.094)*(.73+.54*r(p.i,k+23));
    const arm=[o[0]+c*len*.58,o[1]+len*.10,o[2]+s*len*.58],tip=[o[0]+c*len,o[1]+len*.33,o[2]+s*len];
    tube(o,arm,len*.13,len*.05,p.i+k+137);tube(arm,tip,len*.06,len*.019,p.i+k+161);forks++;
    for(let f=0;f<8;f++){
     const t=.39+.077*f,a0=a+(f%2?1:-1)*(.32+r(p.i,31+f+k*9)*.82),cx=Math.cos(a0),sz=Math.sin(a0),L=len*(.33+.47*r(p.i,f+79));
     const x=o[0]+len*c*t,y=o[1]+len*(.11*t+.2*t*t),z=o[2]+len*s*t;
     const ink=leaf[(p.i+k+f)%leaf.length].clone().multiplyScalar(.84+.23*r(p.i,k+f+62));
     for(let m=0;m<4;m++){
      const w=L*(.21-.028*m),progress=m*.19,baseX=x+cx*L*progress,baseY=y+L*(.2*progress+.13*Math.sin(m*.4)),baseZ=z+sz*L*progress;
      const j=put(B,baseX-sz*w,baseY-w*.30,baseZ+cx*w,ink,.21*progress);
      put(B,baseX+sz*w,baseY+w*.18,baseZ-cx*w,ink,.21*progress);
      put(B,baseX+cx*L*.42,baseY+L*.20,baseZ+sz*L*.42,ink.clone().multiplyScalar(1.11),.48*progress+.16);
      B.I.push(j,j+1,j+2);B.U.push(0,0,1,0,.5,1);fans++;
     }
    }
   }trees++;
  }
  if(!A.I.length)continue;
  const make=(a,m,wind)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a.P,3)).setAttribute('color',new T.Float32BufferAttribute(a.C,3)).setIndex(a.I);
   if(wind)g.setAttribute('crownFlex',new T.Float32BufferAttribute(a.W,1)).setAttribute('uv',new T.Float32BufferAttribute(a.U,2));g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);return {g,mesh};};
  groups.push({...g,wood:make(A,sticks,false),crown:make(B,leaves,true)});
 }
 let live=0;
 return {root,receipt:{opalCypresses:trees,opalCypressForks:forks,opalLeafFans:fans,opalGroveBands:groups.length,opalCypressNeedlePixels:needle.active},
  tick(t,x,z,rough){clock.value=t;live=0;for(const g of groups){const d=Math.hypot(g.x-x,g.z-z);g.wood.mesh.visible=d<1420;g.crown.mesh.visible=d<(rough?1010:1320);if(g.crown.mesh.visible)live++;}},
  state:()=>({opalGrovesLive:live}),dispose(){for(const a of groups){a.wood.g.dispose();a.crown.g.dispose();}sticks.dispose();leaves.dispose();needle.texture.dispose();}};
}
