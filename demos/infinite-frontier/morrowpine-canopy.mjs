import {headwaterTrailLocal} from './morrowpine-headwater-trail-field.mjs';
import {fallbankLocal} from './morrowpine-fallbank-field.mjs';
import {morrowCascadeLocal} from './morrowpine-cascade-field.mjs';
import {morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import * as T from 'three';
import {TILE,hash,noise,SEED,renderedHeight,NEAR,WATER} from './world.mjs';
import {morrowZone,morrowLocal,morrowChannel,morrowWetRadius,morrowTrail} from './morrowpine-basin-field.mjs';
const R=(a,b,k)=>hash(a,b,SEED+84181+k);
const bark=['#5e4b3d','#77634d','#4d473d','#8c7254'].map(c=>new T.Color(c));
const needle=['#233e30','#345946','#48765a','#7a925b','#426c50'].map(c=>new T.Color(c));
const trunkMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
let alpha;
function needlesTexture(){
 if(alpha)return alpha;
 const N=112,data=new Uint8Array(N*N*4);
 function mark(x,y,r){
  for(let i=Math.floor(y-r-1);i<=y+r+1;i++)for(let j=Math.floor(x-r-1);j<=x+r+1;j++){
   if(j<0||i<0||j>=N||i>=N)continue;
   const f=Math.max(0,Math.min(1,r+1-Math.hypot(j-x,i-y))),k=(i*N+j)*4;
   data[k]=247;data[k+1]=251;data[k+2]=239;data[k+3]=Math.max(data[k+3],Math.floor(255*f));
  }
 }
 function line(x0,y0,x1,y1,r){
  const M=Math.max(1,Math.ceil(1.35*Math.hypot(x1-x0,y1-y0)));
  for(let k=0;k<=M;k++){const u=k/M;mark(x0+(x1-x0)*u,y0+(y1-y0)*u,r*(1-.68*u));}
 }
 line(N*.5,2,N*.49,N*.98,2.0);
 for(let i=0;i<21;i++){
  const y=4+i*4.95,s=y/N,side=i%2?1:-1;
  for(const m of [side,-side]){
   const amp=(19+34*Math.sin((s+.03)*Math.PI)**.71)*(1-.29*s)*(.79+.27*R(i,m,13));
   const xx=N*.493+(R(i,m,31)-.49)*4,dy=12+13*s;
   line(xx,y,xx+m*amp,y+dy,2.13);
   for(let k=0;k<14;k++){
    const u=k/15,x=xx+m*amp*u,yy=y+dy*u,r=6.1+7.83*Math.sin(u*Math.PI)+4*R(i,k,31);
    if(R(i,k+m,32)<.89){line(x,yy,x-m*(.42*r),yy+r,1.54);line(x,yy,x+m*.72*r,yy-.73*r,1.30);}
   }
  }
 }
 alpha=new T.DataTexture(data,N,N,T.RGBAFormat);
 alpha.colorSpace=T.SRGBColorSpace;alpha.generateMipmaps=true;alpha.minFilter=T.LinearMipmapLinearFilter;alpha.magFilter=T.LinearFilter;alpha.needsUpdate=true;
 return alpha;
}
let leaves;
const forestWind={value:0};
export const setMorrowCanopyWind=t=>{forestWind.value=t;};
const foliage=()=>{
 if(leaves)return leaves;
 leaves=new T.MeshStandardMaterial({map:needlesTexture(),vertexColors:true,roughness:.94,alphaTest:.34,side:T.DoubleSide});
 leaves.onBeforeCompile=sh=>{
  sh.uniforms.morrowNeedleWind=forestWind;
  sh.vertexShader='uniform float morrowNeedleWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec2 stage=vec2(.028*position.x+.031*position.z,.021*position.z-.033*position.x);
   float gust=.069*sin(morrowNeedleWind*2.4+stage.x+position.y*.12)+.086*sin(morrowNeedleWind*1.08+stage.y);
   float needles=clamp(uv.y,.0,1.0);
   transformed.x+=gust*needles;
   transformed.z+=.62*gust*needles;
   transformed.y+=.34*gust*needles;
  `);
 };
 return leaves;
};
const radial=(x,y,z)=>new T.Vector3(x,y,z);
let farMaterial;
function treeLineMaterial(){
 if(farMaterial)return farMaterial;
 const W=100,H=154,buf=new Uint8Array(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const t=y/(H-1),u=(x+.5-W*.5)/W,level=t*9.2,
   fan=(.077+.36*(1-t)**.74)*(.72+.24*Math.sin(level*2*Math.PI+.43))*(.85+.12*R(x>>2,y>>2,49)),
   crown=t>.144&&t<.994&& Math.abs(u+.021*Math.sin(t*3.74))<fan*1.08;
  const k=(y*W+x)*4,c=.60+.28*R(x>>1,y>>2,97);
  buf[k]=Math.round(31+43*c);buf[k+1]=Math.round(46+67*c);buf[k+2]=Math.round(39+49*c);
  buf[k+3]=crown&&R(x,y,120)>.055?255:Math.abs(u)<.025&&t<.95?248:0;
 }
 const map=new T.DataTexture(buf,W,H,T.RGBAFormat);
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
 farMaterial=new T.MeshStandardMaterial({map,vertexColors:true,alphaTest:.35,roughness:.98,side:T.DoubleSide});
 return farMaterial;
}
function growTreeLine(cx,cz,ground){
 const X=cx*TILE,Z=cz*TILE,N=6,P=[],UV=[],C=[],F=[];
 let adults=0,young=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const a=cx*N+i,b=cz*N+j,x=X+(i+.15+.70*R(a,b,1))*TILE/N,z=Z+(j+.14+.72*R(a,b,2))*TILE/N;
  const q=morrowLocal(x,z),edge=Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s),h0=ground(x,z),
   rough=Math.hypot(h0-ground(x+3,z),h0-ground(x,z+3))/3;
  if(edge<9||h0<WATER+1.4||h0>249||rough>.72||Math.abs(q.v-morrowTrail(q.s))<8.9||
    R(a,b,8)<.61-noise(q.s*.00343+16,q.v*.00388-43,SEED+84181)*.56)continue;
  const age=R(a,b,4),h=14.6+33.5*age**1.62,w=h*.175,color=new T.Color('#bfccac').multiplyScalar(.88+.23*R(a,b,12));
  for(let i=0;i<2;i++){
   const f=R(a,b,13)*6.28+i*Math.PI/2,u=Math.cos(f)*w,v=Math.sin(f)*w,k=P.length/3;
   P.push(x-X-u,h0-.26,z-Z-v,x-X+u,h0-.26,z-Z+v,x-X-u,h0+h,z-Z-v,x-X+u,h0+h,z-Z+v);
   UV.push(0,0,1,0,0,1,1,1);for(let k=0;k<4;k++)C.push(...color.toArray());F.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  if(age>.42)adults++;else young++;
 }
 if(!P.length)return null;
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('uv',new T.Float32BufferAttribute(UV,2)).setIndex(F);
 geo.computeVertexNormals();const mesh=new T.Mesh(geo,treeLineMaterial()),root=new T.Group();root.add(mesh);
 return {root,stems:[],adults,young,sprays:0,compact:0,dispose(){geo.dispose();}};
}
export function growMorrowCanopy(cx,cz,n=NEAR,lod=0,sample=null){
 const X=cx*TILE,Z=cz*TILE;
 if(morrowZone(X+TILE*.5,Z+TILE*.5)<.46)return null;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 if(lod>=3)return growTreeLine(cx,cz,ground);
 const A=[],D=[],J=[],B=[],E=[],UV=[],K=[],stems=[];
 let adults=0,young=0,sprays=0;
 const cell=lod>2?4:6;
 function twig(p,q,r,h,id){
  const a=new T.Vector3().subVectors(q,p).normalize(),up=Math.abs(a.y)>.93?radial(1,0,0):radial(0,1,0);
  const u=new T.Vector3().crossVectors(a,up).normalize(),w=new T.Vector3().crossVectors(a,u),M=lod>2?5:7,k0=A.length/3;
  for(let row=0;row<2;row++)for(let j=0;j<M;j++){
   const theta=j/M*Math.PI*2,tint=bark[(id+j)%bark.length].clone().multiplyScalar(.84+.22*R(id,j+row,71));
   const t=row?q:p,rx=(row?h:r)*(.90+.15*R(id,j,81));
   const v=t.clone().addScaledVector(u,Math.cos(theta)*rx).addScaledVector(w,Math.sin(theta)*rx);
   A.push(v.x,v.y,v.z);D.push(...tint.toArray());
   if(row){const a=k0+M+j,b=k0+M+(j+1)%M;J.push(a-M,b-M,a,a,b-M,b);}
  }
 }
 function card(p,q,w,twist,tint){
  const axis=new T.Vector3().subVectors(q,p).normalize();
  const base=Math.abs(axis.y)>.92?radial(1,0,0):radial(0,1,0);
  const horizontal=new T.Vector3().crossVectors(axis,base).normalize();
  const drape=new T.Vector3().crossVectors(horizontal,axis).normalize();
  const bend=.89+.918*Math.sin(twist*.817);
  const d=horizontal.clone().multiplyScalar(Math.cos(bend)).addScaledVector(drape,Math.sin(bend)).normalize();
  const n=B.length/3,u=p.clone().addScaledVector(d,w*.04);
  const mid=p.clone().lerp(q,.52).addScaledVector(d,w*.09),wid=1.04*w;
  const c=tint.clone().multiplyScalar(.90+.16*Math.sin(twist));
  for(const [t,v,sign,h] of [[u,0,-1,w*.29],[u,0,1,w*.29],[mid,.52,-1,wid],[mid,.52,1,wid],[q,1,-1,w*.16],[q,1,1,w*.16]]){
   const p=t.clone().addScaledVector(d,h*sign);
   B.push(p.x,p.y,p.z);E.push(...c.toArray());UV.push(sign>0?1:0,v);
  }
  K.push(n,n+1,n+2,n+2,n+1,n+3,n+2,n+3,n+4,n+4,n+3,n+5);sprays++;
 }
 for(let j=0;j<cell;j++)for(let i=0;i<cell;i++){
  const a=cx*cell+i,b=cz*cell+j,x=X+(i+.15+.70*R(a,b,1))*TILE/cell,z=Z+(j+.14+.72*R(a,b,2))*TILE/cell;
  const spill=morrowCascadeLocal(x,z),span=morrowSpanLocal(x,z);
  if(morrowZone(x,z)<.6||(fallbankLocal(x,z)?.offset??Infinity)<6||(headwaterTrailLocal(x,z)?.offset??Infinity)<5||spill.k>-30&&spill.k<1150&&Math.abs(spill.side)<19||span.s>-35&&span.s<morrowSpanLength+35&&Math.abs(span.v)<8.5)continue;
  const c=morrowLocal(x,z),water=Math.abs(c.v-morrowChannel(c.s))-morrowWetRadius(c.s),
   road=Math.abs(c.v-morrowTrail(c.s)),y=ground(x,z),
   slope=Math.hypot(y-ground(x+4,z),y-ground(x,z+4))/4,
   forest=noise(c.s*.00343+16,c.v*.00388-43,SEED+84181);
  if(water<7.2||road<9.4||y<=WATER+1.3||y>248||slope>.72||
   R(a,b,8)<.61-forest*.56+Math.max(0,slope-.43)*.54)continue;
  const seed=(a*769+b*137)|0,age=R(a,b,4),h=14.3+33.7*age**1.61,base=.55+age*.94,
     theta=R(a,b,6)*6.28,lean=((R(a,b,11)+.20)**2)*h*.11;
  const anchor=t=>radial(x-X+Math.sin(theta)*lean*t*t,y-.34+h*t,z-Z+Math.cos(theta)*lean*t*t);
  const sections=lod>=2?5:9;
  for(let s=0;s<sections;s++){
   const u=s/sections,w=(s+1)/sections;
   twig(anchor(u),anchor(w),base*(1-u)**1.29+.034,base*(1-w)**1.29+.024,(seed+s)&1023);
  }
  const stand=R(a,b,309),compact=lod>=2,rings=compact?5:stand>.67?10:8,arms=compact?3:stand>.67?5:4;
  for(let k=0;k<rings;k++){
   const t=.135+(.77+.04*stand)*k/rings;
   const start=anchor(t);
   for(let l=0;l<arms;l++){
    const angle=theta+2.39996*(k*arms+l)+.28*(R(seed+k,l,18)-.5),si=Math.sin(angle),co=Math.cos(angle);
    const arm=h*(.152+.093*R(seed+k,l,21))*(.99-t)*(.93+.20*forest)*(.85+.23*stand);
    const m=start.clone().add(radial(arm*.54*si,-.20*arm,arm*.54*co)),end=start.clone().add(radial(arm*si,-.26*arm+.12*arm*t,arm*co));
    if(!compact){twig(start,m,base*.20*(1-t),base*.12*(1-t),(seed+k+l)&1023);twig(m,end,base*.12*(1-t),.021,(seed+k+l+1)&1023);}
    const tint=needle[(k+l+(seed&3))%needle.length];
    card(start.clone().lerp(m,.29),end,arm*.46,angle,tint);
    card(m,end.clone().add(radial(si*arm*.22,arm*.21,co*arm*.22)),arm*.38,angle+1.38,tint);
    if(!compact){
     card(start.clone().lerp(m,.65),end.clone().add(radial(co*.26*arm,.19*arm,-si*.26*arm)),arm*.34,angle-.73,tint);
     card(m,end.clone().add(radial(-co*.25*arm,-.14*arm,si*.25*arm)),arm*.30,angle+3.02,tint);
    }
   }
  }
  card(anchor(.83),anchor(1.025),h*.055,theta,needle[1]);card(anchor(.83),anchor(1.02),h*.049,theta+1.6,needle[3]);
  stems.push({x,z,r:base*.87});
  if(age>.42)adults++;else young++;
 }
 if(!stems.length)return null;
 function body(p,c,i,uv){const m=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);if(uv)m.setAttribute('uv',new T.Float32BufferAttribute(uv,2));m.computeVertexNormals();return m;}
 const trunks=new T.Mesh(body(A,D,J),trunkMat),canopy=new T.Mesh(body(B,E,K,UV),foliage());
 trunks.castShadow=lod<3;trunks.receiveShadow=true;canopy.castShadow=lod<2;canopy.receiveShadow=true;
 const root=new T.Group();root.name='Morrowpine · needle sprays and tapered trunks';root.add(trunks,canopy);
 return {root,stems,adults,young,sprays,compact:lod>=2?adults+young:0,dispose(){trunks.geometry.dispose();canopy.geometry.dispose();}};
}
