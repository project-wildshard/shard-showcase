import * as T from 'three';
import {needleClimbPoint} from './frostglass-needle-climb-field.mjs';
const frac=x=>x-Math.floor(x);
const rand=(i,j)=>frac(Math.sin(i*127.13+j*311.76)*43758.54531);
const palette=['#505752','#74746d','#6e6358','#838076','#49514f'].map(x=>new T.Color(x));
const beds=[
 [-29,-8,17,7,16],[-36,-17,20,6,13],[-58,-23,18,10,19],
 [27,-4,19,10,21],[38,-19,21,12,26],[15,-28,11,6,15],
 [-37,-35,13,7,12],[27,-41,15,9,16],[47,-33,16,9,18],
 [-23,-4,7,3,19],[20,1,5,4,24],[54,2,6,4,17]
];
const quayClear=(w,u)=>Math.abs(w)>16||u< -25;
export function buildNeedleTalus(sampleGround,dir){
 const P=[],K=[],idx=[];
 let foot=0,high=0;
 for(let j=0;j<beds.length;j++){
  const [cx,cu,lx,lu,n]=beds[j];
  for(let i=0;i<n;i++){
   const key=j*31+i,ang=2*Math.PI*i/1.61803399;
   const radius=Math.sqrt((i+.45)/n)*(.72+.27*rand(key,5));
   const w=cx+Math.cos(ang)*lx*radius,u=cu+Math.sin(ang)*lu*radius;
   const big=i%7===0,scale=(big?1.75:.95)*(.41+.82*rand(key,7));
   if(!quayClear(w,u)||needleClimbPoint(w,u)?.distance<5.9+scale)continue;
   const y=sampleGround(w,u);
   const gradient=Math.hypot(sampleGround(w+1.8,u)-sampleGround(w-1.8,u),sampleGround(w,u+1.8)-sampleGround(w,u-1.8))/3.6;
   if(y<9.25||y>29||gradient>.73)continue;
   const h=scale*(big?.65:.45),deep=scale*(.61+.27*rand(key,8)),skew=(rand(key,3)-.5)*.70;
   const angle=-.38+.55*(rand(key,9)-.5),start=P.length/3;
   const rings=[[1.06,-.43],[1.00,-.04],[.88,.22],[.66,.43],[.36,.63],[.04,.68]];
   for(let k=0;k<rings.length;k++)for(let a=0;a<10;a++){
    const t=(a/10)*2*Math.PI,rr=(.84+.31*rand(key,a+20))*rings[k][0];
    const dx=Math.cos(t)*scale*rr,dz=Math.sin(t)*deep*rr;
    const xx=dx*Math.cos(angle)-dz*Math.sin(angle),zz=dx*Math.sin(angle)+dz*Math.cos(angle);
    const dy=rings[k][1]*h+(.044*dx-.058*dz)+h*.078*(rand(key,a*2+71)-.5);
    const x=w+xx+skew*(k/5),z=u+zz-.11*k*scale;
    const surface=sampleGround(x,z);
    P.push(x,surface+dy-(k===0?.33:0),z*dir);
    const strata=[.52,.64,.66,.84,.86,.91][k],tint=palette[key%5].clone().lerp(palette[j%5],.74);
    tint.multiplyScalar(strata*(.96+.084*rand(key,a+113)));K.push(tint.r,tint.g,tint.b);
    if(k>0){
     const b=start+k*10+a,c=start+k*10+(a+1)%10;
     if(dir<0)idx.push(b,c,b-10,c,c-10,b-10);
     else idx.push(b,b-10,c,c,b-10,c-10);
    }
   }
   if(y<18)foot++;else high++;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(idx);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;
 return {mesh,foot,high,dispose(){g.dispose();m.dispose();}};
}
