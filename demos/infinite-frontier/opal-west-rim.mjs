// A dry shelf off the shallow pool lips. Follow the route’s same
// outline in the local Atlas, movement review, and terrain-backed model.
import * as T from 'three';
import {opalSeat,opalLocal} from './opal-terraces.mjs';
import {groundAtWalk,hash} from './world.mjs';
export const OPAL_RIM_RANGE=[-3500,3450];
const [first,last]=OPAL_RIM_RANGE;
const cap=x=>Math.max(0,Math.min(1,x));
const r=(i,j)=>hash(i,j,14520);
const pigments=['#b0a787','#bcb49a','#99947f','#c4bc9d','#797b65','#c3a36e'].map(x=>new T.Color(x));
export function opalRimTrail(s){
 const q=cap((s-first)/(last-first)),t=-990-74*Math.sin(q*7*Math.PI)**2-54*Math.sin(q*3*Math.PI)+22*Math.sin(s*.013);
 return {...opalSeat(s,t),s,t};
}
export function opalRimSideDistance(x,z){
 const q=opalLocal(x,z);if(q.s<first-17||q.s>last+17)return Infinity;
 const p=opalRimTrail(q.s),d=(opalRimTrail(q.s+.7).t-opalRimTrail(q.s-.7).t)/1.4;
 return Math.abs(p.t-q.t)/Math.hypot(1,d);
}
const O=opalRimTrail(first),M=opalRimTrail((first+last)*.5);
export const opalRimNear=(x,z)=>Math.hypot(x-M.x,z-M.z)<4590;
export const OPAL_RIM_MARK={id:'opal-far-rim',name:'Opal · Upper White Rim',...opalRimTrail(last)};
export function opalRimEntry(){
 const a=opalRimTrail(-2090),b=opalRimTrail(-2060);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.078};
}
export function buildOpalRimPath(){
 const root=new T.Group();root.name='Opal · the seven-rim trail';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.90,polygonOffset:true,polygonOffsetFactor:-1});
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute float rimFade; varying float wearEdge; varying vec3 chalkPath;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwearEdge=rimFade;chalkPath=position;');
  s.fragmentShader='varying float wearEdge; varying vec3 chalkPath;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float waves=sin(chalkPath.x*8.78+chalkPath.z*6.89)*sin(chalkPath.z*11.4-chalkPath.x*3.8);
   float detail=1.-smoothstep(.28,1.2,length(fwidth(chalkPath)));
   if(wearEdge>.941+.15*waves)discard;
   diffuseColor.rgb*=.93+.13*sin(chalkPath.z*.89+chalkPath.x*.78)+.091*waves*detail;
  `);
 };
 let length=0,grade=0,marks=0;const sets=[];
 for(let s0=first;s0<last;s0+=245){
  const end=Math.min(s0+245,last),num=Math.ceil((end-s0)/2.5),sides=8,P=[],C=[],E=[],I=[],idx=[];
  const add=(x,y,z,c,e)=>{const i=P.length/3;P.push(x-O.x,y,z-O.z);C.push(...c.toArray());E.push(e);return i;};
  let old;
  for(let i=0;i<=num;i++){
   const s=s0+(end-s0)*i/num,a=opalRimTrail(s),b=opalRimTrail(s+.55),y=groundAtWalk(a.x,a.z),d=Math.hypot(b.x-a.x,b.z-a.z);
   if(old){const h=Math.hypot(a.x-old.x,a.z-old.z);length+=h;grade=Math.max(grade,Math.abs(y-old.y)/h);}
   old={...a,y};const u=(b.z-a.z)/d,v=(a.x-b.x)/d;
   for(let j=0;j<=sides;j++){
    const q=2*j/sides-1,off=q*(2.13+.22*Math.sin(s*.141)),x=a.x+u*off,z=a.z+v*off,e=Math.abs(q);
    const c=pigments[0].clone().lerp(pigments[1],.37+.24*Math.sin(s*.18+q*9.2)).lerp(pigments[4],e*.27).multiplyScalar(.92+.18*r(s,j));
    const n=add(x,groundAtWalk(x,z)+.052,z,c,e);idx.push(n);
    if(i&&j){const k=(sides+1)*i+j;I.push(idx[k-sides-2],idx[k-1],n,idx[k-sides-2],n,idx[k-sides-1]);}
   }
   if(i===Math.ceil(num*.45)){
    const x=a.x+3.23*u,z=a.z+3.23*v,y=groundAtWalk(x,z),g=.51+.28*r(s0,i),sides=5,k=P.length/3;
    for(let j=0;j<3;j++)for(let i=0;i<sides;i++){
     const q=i*2*Math.PI/sides,width=(.28+.10*r(s0,i))*(1-.27*j);
     const ink=pigments[j<2?4:5].clone().lerp(pigments[1],.20+.38*r(s0,j+i));
     add(x+Math.cos(q)*width+j*.06,y+(j?g*j*.57:-.105),z+Math.sin(q)*width,ink,0);
     if(j){const a=k+j*sides+i,b=k+j*sides+(i+1)%sides;I.push(a-sides,b-sides,b,a-sides,b,a);}
    }
    const n=add(x+.12,y+g*1.17,z+.03,pigments[5],0);for(let i=0;i<sides;i++)I.push(n-sides+i,n-sides+(i+1)%sides,n);marks++;
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('rimFade',new T.Float32BufferAttribute(E,1)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
  sets.push({...opalRimTrail((s0+end)*.5),g,mesh});
 }
 let live=0;
 return {root,receipt:{opalRimTrailMetres:length,opalRimTrailMaxGrade:grade,opalRimTrailMarks:marks,opalRimTrailBands:sets.length},
  tick(x,z){live=0;for(const a of sets){a.mesh.visible=Math.hypot(a.x-x,a.z-z)<870;if(a.mesh.visible)live++;}},
  state:()=>({opalRimTrailDrawing:live}),dispose(){for(const a of sets)a.g.dispose();m.dispose();}};
}
