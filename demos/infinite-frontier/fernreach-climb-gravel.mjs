import * as T from 'three';
import {fernSeat} from './fernreach-fall-line.mjs';
import {fernTrailPoint,FERN_TRAIL_METRES} from './fernreach-high-route.mjs';
import {groundAtWalk,hash} from './world.mjs';
const origin=fernSeat(0,0),mix=(a,b,t)=>a+(b-a)*t,P0=new T.Color('#857e5b'),P1=new T.Color('#9b8d69'),P2=new T.Color('#616049');
export function buildFernreachClimbGravel(){
 const root=new T.Group();root.name='Fernreach upper route · laid trail and shale waystones';root.position.set(origin.x,0,origin.z);
 const P=[],C=[],I=[],D=[];let stones=0;
 const add=(x,y,z,c,fg)=>{const a=P.length/3;P.push(x-origin.x,y,z-origin.z);C.push(...c.toArray());D.push(fg);return a;};
 const site=(at,d)=>{const s=fernTrailPoint(at),p=fernSeat(s.u+s.sideX*d,s.v+s.sideZ*d);return {...p,y:groundAtWalk(p.x,p.z)};};
 const N=Math.ceil(FERN_TRAIL_METRES/2.10),sides=[-2.75,-1.8,-.85,0,.91,1.67,2.73];
 for(let i=0;i<=N;i++){
  const at=i*FERN_TRAIL_METRES/N;
  for(const [j,d] of sides.entries()){
   const k=site(at,d*(.93+.085*hash(i,j,197774))),strength=1-Math.abs(d)/2.75,fade=Math.min(1,at/6,(FERN_TRAIL_METRES-at)/6);
   const c=P0.clone().lerp(P1,.15+.47*hash(i,j,197779)).lerp(P2,.09*Math.abs(Math.sin(i*.43+j)));
   const a=add(k.x,k.y+.029+.013*strength,k.z,c,Math.min(1,strength*2)*fade);
   if(i&&j){const w=sides.length;I.push(a-w,a-1,a,a-w-1,a-1,a-w);}
  }
 }
 for(let at=28;at<FERN_TRAIL_METRES;at+=46){
  const s=site(at,Math.sin(at)*.45+3.34),k=Math.round(at);
  const rot=hash(k,19,19778)*Math.PI;
  for(let layer=0;layer<4;layer++){
   const at=P.length/3,r=.51*(1-.19*layer),h=s.y+.245*layer;
   for(let i=0;i<8;i++)for(let j=0;j<2;j++){
    const a=i*Math.PI/4+rot+.04*j,k1=r*(.79+.17*hash(k+i,layer,19775))*(1.-.14*j);
    add(s.x+Math.cos(a)*k1,h+j*.235,s.z+Math.sin(a)*k1*.67,P2.clone().lerp(P1,.16+.33*hash(i,k,197767)),1);
   }
   for(let j=0;j<8;j++){
    const a=at+2*j,b=at+2*((j+1)%8);I.push(a,b,a+1,b,b+1,a+1);
   }
   const tip=add(s.x,h+.247,s.z,P0,1);
   for(let j=0;j<8;j++)I.push(at+2*j+1,at+2*((j+1)%8)+1,tip);
  }
  stones++;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('tract',new T.Float32BufferAttribute(D,1)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.96,
  polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying float edge;attribute float tract;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n edge=tract;');
  s.fragmentShader='varying float edge;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.a*=.93*edge;');
 };
 m.customProgramCacheKey=()=> 'fernreach-gravel-graded-fades-v1';
 const road=new T.Mesh(g,m);road.receiveShadow=true;root.add(road);
 return {root,receipt:{length:FERN_TRAIL_METRES,waystones:stones,crossSections:N+1},dispose(){g.dispose();m.dispose();}};
}
