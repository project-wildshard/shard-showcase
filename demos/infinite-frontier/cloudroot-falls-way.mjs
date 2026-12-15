import * as T from 'three';
import {cloudFallsWayRange,cloudFallsWayPoint} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const [first,last]=cloudFallsWayRange,base=cloudFallsWayPoint(first),R=(a,b)=>hash(a,b,731145);
const tones=['#877760','#6c654d','#514f43','#ac996e','#857355','#a5a889'].map(c=>new T.Color(c));
export const cloudFallsWayNear=(x,z)=>{
 const mid=cloudFallsWayPoint((first+last)*.5);
 return Math.hypot(x-mid.x,z-mid.z)<2600;
};
export function buildCloudFallsWay(){
 const root=new T.Group();root.position.set(base.x,0,base.z);root.name='Stonebrook · the falls road';
 const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 stone.onBeforeCompile=s=>{
  s.vertexShader='attribute float roadside; varying float mossEdge; varying vec3 trailP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n mossEdge=roadside;trailP=position;');
  s.fragmentShader='varying float mossEdge; varying vec3 trailP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float f=sin(trailP.x*7.71+trailP.z*4.14)*sin(trailP.z*6.6-trailP.x*4.72)+.36*sin(8.41*trailP.z+.9*trailP.x);
   if(mossEdge>.94+.15*f)discard;
   float d=clamp(length(fwidth(trailP))*.66,0.,1.);
   diffuseColor.rgb *= .94+(1.-d)*.13*f+.10*sin(trailP.x*1.2-trailP.z*1.7);
  `);
 };
 let walkedLength=0,grade=0,trailMarks=0;const batches=[];
 for(let k=first;k<last;k+=207){
  const n=Math.ceil((Math.min(k+207,last)-k)/2.3),P=[],C=[],E=[],I=[],m=6,grid=[];
  function put(x,y,z,t,e){const i=P.length/3;P.push(x-base.x,y,z-base.z);C.push(...t.toArray());E.push(e);return i;}
  let prev;
  for(let i=0;i<=n;i++){
   const s=k+(Math.min(k+207,last)-k)*i/n,a=cloudFallsWayPoint(s),b=cloudFallsWayPoint(s+.4),d=Math.hypot(b.x-a.x,b.z-a.z),
     u=(b.z-a.z)/d,v=-(b.x-a.x)/d,y=groundAtWalk(a.x,a.z);
   if(prev){const gap=Math.hypot(a.x-prev.x,a.z-prev.z);walkedLength+=gap;grade=Math.max(grade,Math.abs(prev.y-y)/gap);}
   prev={...a,y};
   for(let j=0;j<=m;j++){
    const j2=2*j/m-1,e=Math.abs(j2),off=j2*(2.06+.25*Math.sin(s*.115)),x=a.x+u*off,z=a.z+v*off;
    const tint=tones[1].clone().lerp(tones[0],R(Math.floor(s),j)*.57).lerp(tones[2],e*.57).multiplyScalar(.86+.23*R(j,Math.floor(s+i)));
    const v0=put(x,groundAtWalk(x,z)+.037,z,tint,e);grid.push(v0);
    if(i&&j){const p=i*(m+1)+j;I.push(grid[p-m-2],grid[p-1],v0,grid[p-m-2],v0,grid[p-m-1]);}
   }
   if(i===Math.ceil(n*.34)||i===Math.ceil(n*.71)){
    // Faceted stone trail waymarker with a pale, angled survey cap.
    const x=a.x+u*3.7,z=a.z+v*3.7,h=groundAtWalk(x,z),tall=.57+.47*R(k,i);
    const angles=Array.from({length:5},(_,j)=>j*Math.PI*2/5);
    for(let j=0;j<5;j++){
     const jn=(j+1)%5,A=angles[j],B=angles[jn],color=tones[2].clone().lerp(tones[4],R(j,i));
     const c0=put(x+.41*Math.cos(A),h-.07,z+.41*Math.sin(A),color,0);
     put(x+.41*Math.cos(B),h-.07,z+.41*Math.sin(B),color,0);
     put(x+.24*Math.cos(B),h+tall,z+.22*Math.sin(B),color.clone().lerp(tones[5],.37),0);
     put(x+.24*Math.cos(A),h+tall,z+.22*Math.sin(A),color.clone().lerp(tones[5],.37),0);
     const c1=put(x+.057,h+tall+.12,z-.019,tones[5],0);
     I.push(c0,c0+1,c0+2,c0,c0+2,c0+3,c0+2,c1,c0+3);
    }trailMarks++;
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('roadside',new T.Float32BufferAttribute(E,1)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,stone);mesh.receiveShadow=true;mesh.visible=false;root.add(mesh);
  batches.push({...cloudFallsWayPoint(Math.min(last,k+103.5)),mesh,g});
 }
 let visible=0;
 return {root,receipt:{fallsTrailMetres:walkedLength,fallsTrailMaxGrade:grade,fallsTrailMarks:trailMarks,fallsTrailBatches:batches.length},
  tick(x,z){visible=0;for(const b of batches){b.mesh.visible=Math.hypot(b.x-x,b.z-z)<730;if(b.mesh.visible)visible++;}},visible:()=>visible,
  dispose(){for(const b of batches)b.g.dispose();stone.dispose();}};
}
export function cloudFallsWaySeat(){
 const a=cloudFallsWayPoint(first+13),d=cloudFallsWayPoint(first+42);
 return {...a,yaw:Math.atan2(d.x-a.x,d.z-a.z),pitch:-.10};
}
