import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {splitSleeveEdges} from './sewn-sleeve-edge.mjs';
export const WILLOW_GRIP='thornrunner-willow-grip';
export const WILLOW_CLOTH=0x2c3735;
const clamp=x=>Math.max(0,Math.min(1,x)),sm=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const centers=[.024,-.003,-.027,-.046],caps=[-.086,-.091,-.086,-.072];
export function willowGripMask(x,y,z,s,L,w,palm,axis=NaN){
 const yd=y/L,zd=z/w;
 const lane=zd>.039&&yd>-.067?4:zd>.012?0:zd>-.015?1:zd>-.037?2:3;
 const finger=[...caps,-.051][lane]+.0022*Math.sin(52*x/w+zd*28);
 const wrist=Number.isFinite(axis)?(-.207*L-axis):(.006-yd)*L;
 return Math.min(wrist,(yd-finger)*L,(palm-.31)*.105);
}
export function willowPadField(part,x,y,z,side,L,w){
 const a=x*side/w,b=y/L,c=z/w,d=Math.abs(c+.011);
 if(part===0) return Math.min((.014-a)*1.4,(1-Math.hypot((b+.042)/.029,(c+.009+.25*(b+.044))/.036))*.025);
 const i=part-1,cy=[-.057,-.065,-.064,-.055][i];
 return Math.min((a-.003)*1.8,(1-Math.hypot((b-cy)/.016,(c-centers[i])/(i===3?.010:.0125)))*.016);
}
export function bindWillowPads(spine,g,index,L,w){
 const cut=g.attributes.saddleRest,side=g.attributes.willowSide,n=cut.count,layers=[];
 const leather=finish(0x626b57,'waxed'),knuckle=finish(0x758371,'linen'),edge=finish(0x91856a,'hide'),thread=finish(0xb4a27e,'linen'),cords=[];
 leather.roughness=.81;knuckle.roughness=.83;edge.roughness=.90;
 for(let part=0;part<5;part++){
  const field=Float32Array.from({length:n},(_,i)=>willowPadField(part,cut.getX(i),cut.getY(i),cut.getZ(i),side.getX(i),L,w));
  const clip=splitSleeveEdges(field,n),inner=[],outside=[],pairs=[];
  for(let i=0;i<index.length;i+=3){
   const tri=index.slice(i,i+3);
   if(!tri.some(v=>field[v]>=0))continue;
   const a=inner.length;clip.triangle(tri,inner,outside);outside.length=0;
   if(tri.some(v=>field[v]<0)){
    const cuts=[...new Set(inner.slice(a).filter(v=>v>=n))];
    if(cuts.length===2)pairs.push(cuts);
   }
  }
  if(!inner.length)continue;
  const map=new Map(),anchors=[];
  const take=i=>{
   if(map.has(i))return map.get(i);
   const a=i<n?[i,i,0,.00044+.00148*sm(field[i],0,.010)]:[...clip.points[i-n],.00048];
   map.set(i,anchors.length);anchors.push(a);return map.get(i);
  };
  const build=(name,mat,mapping,faces)=>{
   const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(mapping.length*3),3)).setIndex(faces);
   const mesh=new T.Mesh(geo,mat);mesh.name=name;mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;spine.add(mesh);layers.push([geo,mapping]);
  };
  const face=inner.map(take);
  for(const [a,b] of pairs)cords.push([anchors[take(a)],anchors[take(b)],part===0?.00068:.00051]);
  build(part?'Willow Grip / soft articulated knuckle panel '+part:'Willow Grip / suede heel pad',part?knuckle:leather,anchors,face);
  // Small three-sided sewn bars, each endpoint a real interpolation of
  // the matching native cut edge rather than a painted UV decorative dash.
  const bars=[],faces=[];
  for(let j=0;j<pairs.length;j++){
   const [a,b]=pairs[j].map(take);
   const r0=anchors[a],r1=anchors[b],i=bars.length;
   for(const [t,d] of [[.19,.00075],[.56,.00117],[.79,.00075]])bars.push([r0,r1,t,d]);
   faces.push(i,i+1,i+2);
  }
  if(bars.length)build('Willow Grip / sewn panel boundary '+part,thread,bars,faces);
 }
 // A stitched roll actually closes the wrist and five sleeve mouths.
 const dist=g.attributes.willowBoundary,seen=new Set();
 for(let i=0;i<index.length;i+=3){
  const tri=index.slice(i,i+3);
  for(let j=0;j<3;j++){
   const a=tri[j],b=tri[(j+1)%3];
   if(Math.abs(dist.getX(a))>.00014||Math.abs(dist.getX(b))>.00014)continue;
   const key=Math.min(a,b)+':'+Math.max(a,b);if(seen.has(key))continue;seen.add(key);
   cords.push([[a,a,0,.00061],[b,b,0,.00061],.00054]);
  }
 }
 const resolution=5,id=[];
 for(let i=0;i<cords.length;i++)for(let j=0;j<resolution;j++){const k=i*2*resolution,d=k+resolution,a=k+j,b=k+(j+1)%resolution;id.push(a,b,d+j,b,d+(j+1)%resolution,d+j);}
 const rope=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(cords.length*2*resolution*3),3)).setIndex(id);
 const welt=new T.Mesh(rope,edge);welt.name='Willow Grip / raised perimeter welt';welt.frustumCulled=false;welt.castShadow=true;spine.add(welt);
 const tangent=new T.Vector3(),uAxis=new T.Vector3(),vAxis=new T.Vector3(),point=new T.Vector3();
 const P=g.attributes.position,x=new T.Vector3(),n0=new T.Vector3(),y=new T.Vector3(),n1=new T.Vector3(),work=new T.Vector3();
 const at=(a,q,n,d=0)=>{
  const [u,v,t,h]=a;
  q.fromBufferAttribute(P,u).lerp(work.fromBufferAttribute(P,v),t);
  n.fromBufferAttribute(g.attributes.normal,u).lerp(work.fromBufferAttribute(g.attributes.normal,v),t).normalize();q.addScaledVector(n,h+d);
 };
 return ()=>{
  for(const [geo,map] of layers){
   const p=geo.attributes.position;
   for(let i=0;i<map.length;i++){
    const row=map[i];
    if(Array.isArray(row[0])){
     at(row[0],x,n0);at(row[1],y,n1);x.lerp(y,row[2]).addScaledVector(n0.lerp(n1,row[2]).normalize(),row[3]);
    }else at(row,x,n0);
    p.setXYZ(i,x.x,x.y,x.z);
   }
   p.needsUpdate=true;geo.computeVertexNormals();
  }
  const p=rope.attributes.position;
  for(let i=0;i<cords.length;i++){
   const [a,b,r]=cords[i];at(a,x,n0);at(b,y,n1);tangent.subVectors(y,x).normalize();
   for(let l=0;l<2;l++){
    const anchor=l?y:x,normal=l?n1:n0;
    uAxis.crossVectors(tangent,normal).normalize();vAxis.crossVectors(uAxis,tangent).normalize();
    for(let j=0;j<resolution;j++){
     const t=2*Math.PI*j/resolution;
     point.copy(anchor).addScaledVector(uAxis,r*Math.sin(t)).addScaledVector(vAxis,r*Math.cos(t));
     p.setXYZ((i*2+l)*resolution+j,point.x,point.y,point.z);
    }
   }
  }
  p.needsUpdate=true;rope.computeVertexNormals();
 };
}
