import * as T from 'three';
import {veilRoad,veilSeat,veilLocal,ARCH_S,ARCH_V} from './veilbreak-field.mjs';
import {groundAtWalk,noise} from './world.mjs';
const O=veilSeat(ARCH_S,ARCH_V);
const ink=['#6e3627','#9b573d','#ba7e56','#d3a276','#a87957','#612f27'].map(c=>new T.Color(c));
const rock=(u,v)=>noise(u,v,387541);
const Y=(s,v)=>{const p=veilSeat(s,v);return groundAtWalk(p.x,p.z);};
export const veilArchNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<1520;
export function veilArchClear(x,z){
 if(Math.abs(x-O.x)>154||Math.abs(z-O.z)>145)return true;
 const p=veilLocal(x,z),s=p.s-ARCH_S,v=p.v-ARCH_V;
 return ((s-3)/20)**2+((v+91)/27)**2>1&&((s+14)/22)**2+((v-101)/28)**2>1;
}
export function openRainWindow(){
 const a=veilSeat(ARCH_S-128,veilRoad(ARCH_S-128)),b=veilSeat(ARCH_S+170,veilRoad(ARCH_S+170));
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.16};
}
export function buildVeilArch(){
 const root=new T.Group();root.position.set(O.x,0,O.z);root.name='Veilbreak · the Rain Window';
 const A=[],C=[],F=[];
 function emit(s,v,y,shade){
  const p=veilSeat(s,v);
  A.push(p.x-O.x,y,p.z-O.z);C.push(...shade.toArray());
 }
 const tint=(n,t,x)=>{const u=(.5+.5*Math.sin(n*.181+.54*Math.sin(n*.072)+t*.27))*5,
  i=Math.min(4,Math.floor(u)),wear=.78+.29*rock(x*.10+13,n*.043)+.10*rock(t*.18,x*.022);
  return ink[i].clone().lerp(ink[i+1],(u-i)*.83).multiplyScalar(wear);};
 const RING=64,K=28;
 const bottomA=Y(ARCH_S+3,ARCH_V-91)-9,bottomB=Y(ARCH_S-14,ARCH_V+101)-8;
 let openingSpan=0;
 for(let i=0;i<=RING;i++){
  const t=i*Math.PI/RING,u=i/RING,c=Math.cos(t),f=Math.sin(t),
        v=ARCH_V+5-96*c+7*Math.sin(3*t)*f,
        s=ARCH_S+3-17*u+9*f+6*Math.sin(4*t)*f,
        y=(1-u)*bottomA+u*bottomB+109*f**.91+13*f*Math.sin(2*t),
        rv=16+12*(Math.abs(c)**3)+8*rock(u*7,1.8),
        rs=9.1+13*(Math.abs(c)**4)+6.6*rock(u*5,3.66);
  if(i===RING/2)openingSpan=y-rv;
  // The ring travels in the valley-crossing plane. The outward direction is
  // tangent-normal in that plane and the depth vector follows the valley.
  const vy=-c,yy=f;
  for(let j=0;j<=K;j++){
   const a=j*Math.PI*2/K,dry=rock(u*13.3+4,Math.cos(a)*1.3+Math.sin(a)*.68+10);
   const erosion=(.83+.27*dry)*(1+.10*Math.sin(3*a+11*u)+.08*Math.cos(7*a-u*5));
   const skin=rv*Math.cos(a)*erosion, x=s+rs*Math.sin(a)*erosion;
   const z=v+skin*vy,h=y+skin*yy;
   emit(x,z,h,tint(h+.095*z,a,x));
   if(i&&j){const k=i*(K+1)+j;F.push(k-K-2,k-1,k,k-K-2,k,k-K-1);}
  }
 }
 function fin(s,v,r,depth,H,id){
  const start=A.length/3,M=20,levels=37,base=Y(s,v)-9;
  for(let i=0;i<=levels;i++){
   const u=i/levels,profile=(1-.91*u**1.33)*(1+.11*Math.sin(u*14+id)+.13*Math.cos(u*21-2.5));
   for(let j=0;j<=M;j++){
    const a=j/M*2*Math.PI,E=.85+.26*rock(id+u*5,1.9*Math.sin(a)+.7*Math.cos(a)+3);
    const w=v+(u*u)*id*.49+r*profile*E*Math.cos(a),x=s+(u*u)*id*.69+depth*profile*E*Math.sin(a);
    const y=base+H*u+Math.sin(a)*(u*.34)*depth;
    emit(x,w,y,tint(y+.061*w,a,x));
    if(i&&j){const k=start+i*(M+1)+j;F.push(k-M-2,k-1,k,k-M-2,k,k-M-1);}
   }
  }
 }
 fin(ARCH_S+11,ARCH_V-131,20,30,103,7);
 fin(ARCH_S-19,ARCH_V+127,32,21,76,11);
 fin(ARCH_S+39,ARCH_V+151,21,25,50,23);
 fin(ARCH_S-38,ARCH_V-148,13,17,51,13);
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(A,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 geo.computeVertexNormals();geo.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 rainWindowPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rainWindowPos=position;');
  sh.fragmentShader='varying vec3 rainWindowPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float exposure=rainWindowPos.y+.089*rainWindowPos.z+.045*rainWindowPos.x+1.02*sin(.19*rainWindowPos.x-.049*rainWindowPos.z);
   float band=sin(exposure*1.46+.18*cos(rainWindowPos.z*.66));
   float mip=1.-smoothstep(.22,1.4,fwidth(exposure));
   float grain=sin(rainWindowPos.x*2.5+rainWindowPos.y*4.6)*cos(rainWindowPos.z*4.8);
   diffuseColor.rgb*=.99+(.066*band+.022*grain)*mip;
  `);
 };
 const obj=new T.Mesh(geo,mat);obj.name='Sandstone window and buttresses';obj.castShadow=true;obj.receiveShadow=true;root.add(obj);
 return {root,receipt:{veilArchSpan:192,veilArchFinCount:4,veilArchFaces:F.length/3,veilArchOpeningY:openingSpan,veilArchBase:(bottomA+bottomB)*.5},dispose(){geo.dispose();mat.dispose();}};
}
