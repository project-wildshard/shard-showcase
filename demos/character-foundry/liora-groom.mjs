// Bell Courier, ink-chestnut curtain and ribbon fall. Three closed volumes:
// the fitted scalp (owned by the head), a continuous shoulder-length mantle,
// and two off-centre, fully tapered curtains. No rigid bangs cut across the eyes.
import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),mix=(a,b,v)=>a+(b-a)*v,pi=Math.PI;
export function addLioraGroom(parent,cap,surfaceZ){
 const P=cap.attributes.position,N=cap.attributes.normal;
 function at(u,v,o=0){
  const a=((u%1+1)%1)*64,b=Math.min(.9999,Math.max(0,v))*40,k=65*Math.floor(b)+Math.floor(a);
  function get(A){const f=i=>V(0,0,0).fromBufferAttribute(A,i);return f(k).lerp(f(k+1),a%1).lerp(f(k+65).lerp(f(k+66),a%1),b%1);}
  return get(P).addScaledVector(get(N).normalize(),o);
 }
 const g=[],uv=[],indices=[],colors=[];
 function sheet(nx,ny,fn,hue,repeats,layer=0){
  const start=g.length/3;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const u=i/nx,t=j/ny,p=fn(u,t);
   g.push(p.x,p.y,p.z);uv.push(u*repeats,t+layer*1.28);const c=hue*(.985+.025*Math.cos(u*pi*2*repeats/9+.45));
   colors.push(c*1.1,c,c*.94);
   if(i&&j){const a=start+(j-1)*(nx+1)+i-1,b=a+nx+1;indices.push(a,b,a+1,b,b+1,a+1);}
  }
 }
 const mantle=(u,t)=>{
  const a=.151+.698*u,th=a*2*pi,si=Math.sin(th),co=Math.cos(th),h=.178+.14*(1-co)*.5+.025*Math.sin(pi*u);
  const strand=a+.016*Math.sin(pi*t)*(u-.5),root=at(strand,Math.max(0,1-t/.55)*.91,.0028);
  if(t<.55){const q=at(strand,Math.max(0,1-t/.55)*.91,.0024+.0016*Math.sin(pi*t/.55));return q;}
  const k=(t-.55)/.45,ctr=at(a,0,.0024),r=.0011*Math.cos(67*u+1.8*k)+.0011*Math.cos(52*u-1.7*k);
  const tip=mix(.88,1,.5+.5*Math.sin(22*u+1.3))*h;
  return ctr.add(V(si*(.007*Math.sin(pi*k)-.023*k*k+r*k),-tip*k,-(.023+.066*(.5+.5*co))*k-.011*k*k+co*r*k));
 };
 sheet(132,64,mantle,.92,138);
 // Build each curtain section from a fan of long guide curves starting at
 // a narrow off-centre part. The forehead clearance and temple are measured
 // directly against this sculpt; tips rotate backwards beside the clavicle.
 for(const sign of [-1,1]){
  const guide=u=>{
   // All five scalp stations are indexed on the cap itself. Extrapolating
   // a z-ray from a point beyond the forehead makes triangular wings.
   const side=sign,part=-.032+.012*u,atFace=(x,y,off)=>V(x,y,surfaceZ(x,y)+off);
   const R=at(part+side*.042*u,.79+.10*u,.0014);
   const xf=mix(-.020,side*.040,u*.76)+(side>0?.021:-.001),yf=.083-.006*u;
   const F=atFace(xf,yf,.0033+.0028*Math.sin(pi*u));
   const xo=side*(.038+.021*u),yo=side>0?.043+.018*u:.056+.009*u;
   const O=atFace(xo,yo,.0046+.0024*Math.sin(pi*u));
   const jawU=side*(.145+.069*u),edge=at(jawU,.02,.0039);
   const J=V(side*(.065+.015*u),.014+.022*u,mix(surfaceZ(side*.065,.017)+.0032,edge.z,.12+.82*u));
   const len=.106+.022*Math.sin(pi*u)+.044*u,dx=side*(.004+.006*u);
   const T4=J.clone().add(V(dx,-len,-.010-.021*u));
   const E=J.clone().add(V(dx+side*.005,-len-.031,-.019-.028*u));
   return new T.CatmullRomCurve3([R,F,O,J,T4,E],false,'centripetal');
  };
  // Shared edges stay welded: no separate blade-shaped chunks across forehead.
  const cache=Array.from({length:87},(_,i)=>guide(i/86));
  const surf=(u,t)=>{
   const i=Math.min(86,Math.round(u*86)),p=cache[i].getPoint(t);
   const w=Math.sin(pi*u),bias=.00085*Math.cos(34*u+3*t)*w;
   p.z+=bias*Math.sin(pi*t);return p;
  };
  sheet(86,53,surf,1.03,74,1+(sign>0?1:0));
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(g,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(indices);geom.computeVertexNormals();
 const m=new T.MeshPhysicalMaterial({color:0x332324,vertexColors:true,side:T.DoubleSide,roughness:.67,metalness:0,ior:1.42,specularIntensity:.19,sheen:.12,sheenColor:0x62423c,sheenRoughness:.43,anisotropy:.16,anisotropyRotation:1.57});
 m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 strand;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstrand=uv;');
 sh.fragmentShader='varying vec2 strand;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float a=strand.x+.21*sin(5.4*strand.y+strand.x*.102)+.12*sin(3.71*strand.y+strand.x*.16);
 float freq=mix(.5+.5*cos(6.283185*a),.5,smoothstep(.17,.81,fwidth(a)));
 float lock=.5+.5*sin(.402*strand.x+1.55*sin(strand.y*3.+strand.x*.064));
 diffuseColor.rgb*=(.79+.36*freq)*(.89+.18*lock);`);};
 const hair=new T.Mesh(geom,m);hair.name='Liora / jointed curtain and ink mantle';parent.add(hair);
}
