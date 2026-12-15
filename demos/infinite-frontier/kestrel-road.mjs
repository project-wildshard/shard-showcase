import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {kestrelRoadPoint,KESTREL_ROAD} from './kestrel-road-field.mjs';
const {start,end}=KESTREL_ROAD,mid=kestrelRoadPoint((start+end)*.5),origin=kestrelRoadPoint(start),tau=Math.PI*2;
const tones=['#878171','#979280','#8b826b','#797463','#afa386','#686f68'].map(c=>new T.Color(c));
const rnd=(a,b)=>hash(a,b,819213);
export const kestrelRoadNear=(x,z)=>Math.hypot(x-mid.x,z-mid.z)<2450;
export function buildKestrelRoad(){
 const root=new T.Group();root.name='Kestrel · East Gate road';root.position.set(origin.x,0,origin.z);
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1});
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute float roadLooseEdge; varying float stoneRoadEdge; varying vec3 stoneTrail;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstoneRoadEdge=roadLooseEdge;stoneTrail=position;');
  s.fragmentShader='varying float stoneRoadEdge; varying vec3 stoneTrail;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 r=stoneTrail;
   float grit=.5+.5*sin(r.x*7.3+r.z*11.6)*sin(9.4*r.z+13.1*r.x);
   float split=.43+.57*sin(r.x*.91-r.z*.79)*sin(r.z*.51+r.x*.63);
   float near=1.-smoothstep(.28,1.22,length(fwidth(r)));
   if(stoneRoadEdge>.89+.17*grit)discard;
   diffuseColor.rgb*=.89+.14*split+(grit-.5)*.29*near;
  `);
 };
 const bands=[];let marks=0,span=0,grade=0;
 for(let k=start;k<end;k+=232){
  const last=Math.min(end,k+232),count=Math.ceil((last-k)/2.8),P=[],C=[],E=[],I=[],ids=[],across=8;
  const add=(x,y,z,t,e)=>{
   const i=P.length/3;P.push(x-origin.x,y,z-origin.z);C.push(...t.toArray());E.push(e);return i;
  };
  let before;
  for(let j=0;j<=count;j++){
   const s=k+(last-k)*j/count,a=kestrelRoadPoint(s),b=kestrelRoadPoint(s+.51),r=Math.hypot(b.x-a.x,b.z-a.z);
   const nx=(b.z-a.z)/r,nz=(a.x-b.x)/r,y=groundAtWalk(a.x,a.z);
   if(before){const d=Math.hypot(a.x-before.x,a.z-before.z);span+=d;grade=Math.max(grade,Math.abs(y-before.y)/d);}
   before={...a,y};
   for(let i=0;i<=across;i++){
    const v=i/across*2-1,w=(2.30+.37*Math.sin(s*.18))*(v+.016*(rnd(s,i)-.5));
    const x=a.x+nx*w,z=a.z+nz*w,ink=tones[0].clone().lerp(tones[1],.43+.27*Math.sin(s*.075+v*11)).lerp(tones[3],Math.abs(v)*.28).multiplyScalar(.92+.12*rnd(s,i+21));
    const d=add(x,groundAtWalk(x,z)+.047,z,ink,Math.abs(v));ids.push(d);
    if(i&&j){const g=j*(across+1)+i;I.push(ids[g-across-2],ids[g-1],d,ids[g-across-2],d,ids[g-across-1]);}
   }
   if(j===Math.ceil(count*.31)||j===Math.ceil(count*.77)){
    const off=j%2?3.42:-3.44,x=a.x+nx*off,z=a.z+nz*off,y=groundAtWalk(x,z),h=.69+.62*rnd(j,k);
    const base=P.length/3,sides=6;
    for(let row=0;row<3;row++)for(let i=0;i<sides;i++){
     const a=i*tau/sides+(row===0?.058:0),w=(.32+.095*rnd(j,i))*(1-.26*row);
     const t=tones[(row?4:5)].clone().multiplyScalar(.84+.27*rnd(k,i));add(x+w*Math.cos(a)+row*.062,y+(row===0?-.064:h*row/2),z+w*Math.sin(a),t,0);
     if(row){const f=base+row*sides+i,n=base+row*sides+(i+1)%sides;I.push(f-sides,n-sides,n,f-sides,n,f);}
    }
    const cap=add(x+.14,y+h+.07,z,tones[4],0);for(let i=0;i<sides;i++)I.push(cap-sides+i,cap-sides+(i+1)%sides,cap);marks++;
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('roadLooseEdge',new T.Float32BufferAttribute(E,1)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
  bands.push({...kestrelRoadPoint((k+last)*.5),mesh,g});
 }
 let live=0;
 return {root,receipt:{kestrelRoadMetres:span,kestrelRoadGrade:grade,kestrelRoadStakes:marks,kestrelRoadBands:bands.length},
  tick(x,z){live=0;for(const b of bands){b.mesh.visible=Math.hypot(b.x-x,b.z-z)<770;if(b.mesh.visible)live++;}},state:()=>({roadBandsLive:live}),
  dispose(){for(const b of bands)b.g.dispose();m.dispose();}};
}
