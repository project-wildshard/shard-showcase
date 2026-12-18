import * as T from 'three';
import {finish} from './garment-finish.mjs';
export const ASH_FERN='thornrunner-ash-fern-bracers';
const PI=Math.PI,TAU=2*PI, sin=Math.sin,cos=Math.cos,sat=t=>Math.max(0,Math.min(1,t));
export function fernCut(u,v,side,L){
 const theta=(u-.5)*TAU,outer=sat(sin(theta)*side),thumb=sat(-sin(theta)*side);
 return (-(.248+.010*outer**2-.016*thumb**2)*(1-v)-(.162+.024*thumb**1.5-.006*outer)*v)*L;
}
// A ray acquires a stable barycentric anchor on the actual skinned upper
// surface in rest. Each loom point thereafter follows the same three moving
// vertices, including the mixed-weight wrist hinge and proximal palm.
function anchorChart(spine,fore,source,L){
 fore.updateWorldMatrix(true,false);spine.updateWorldMatrix(true,false);
 const toFore=fore.matrixWorld.clone().invert().multiply(spine.matrixWorld);
 const p=source.attributes.position,ids=source.index.array,vert=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(toFore));
 const GRID=38,bins=Array.from({length:GRID},()=>[]),y0=-.265*L,y1=-.148*L,dy=(y1-y0)/GRID;
 for(let i=0;i<ids.length;i+=3){
  const a=ids[i],b=ids[i+1],c=ids[i+2],ps=[vert[a],vert[b],vert[c]];
  if(ps.some(q=>Math.abs(q.x)>.095||Math.abs(q.z)>.095))continue;
  let lower=Math.min(...ps.map(q=>q.y)),upper=Math.max(...ps.map(q=>q.y));
  if(lower>y1||upper<y0)continue;
  const tri=new T.Triangle(...ps),data={a,b,c,tri};
  for(let j=Math.max(0,Math.floor((lower-y0)/dy));j<=Math.min(GRID-1,Math.floor((upper-y0)/dy));j++)bins[j].push(data);
 }
 const ray=new T.Ray(),hit=new T.Vector3(),delta=new T.Vector3(),bary=new T.Vector3();
 const points=new Map();
 return (u,y)=>{
  const t=(u-.5)*TAU,k=Math.floor((y-y0)/dy),bucket=bins[Math.max(0,Math.min(GRID-1,k))];
  let center=points.get(y);
  if(!center){
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
   for(const {tri} of bucket)for(const [a,b] of [[tri.a,tri.b],[tri.b,tri.c],[tri.c,tri.a]]){
    if((y<a.y)===(y<b.y))continue;
    delta.copy(a).lerp(b,(y-a.y)/(b.y-a.y));x0=Math.min(x0,delta.x);x1=Math.max(x1,delta.x);z0=Math.min(z0,delta.z);z1=Math.max(z1,delta.z);
   }
   center=[(x0+x1)*.5,(z0+z1)*.5];points.set(y,center);
  }
  if(!Number.isFinite(center[0]))throw new Error('Ash Fern anchor cut outside native wrist');
  ray.origin.set(center[0]+.11*sin(t),y,center[1]+.11*cos(t));ray.direction.set(-sin(t),0,-cos(t));let nearest=Infinity,binding=null;
  for(const {a,b,c,tri} of bucket){
   if(!ray.intersectTriangle(tri.a,tri.b,tri.c,false,hit))continue;
   const d=ray.origin.distanceToSquared(hit);if(d>=nearest)continue;
   tri.getBarycoord(hit,bary);nearest=d;binding=[a,b,c,bary.x,bary.y,bary.z];
  }
  if(!binding)throw new Error('Ash Fern could not bind actual wrist surface');
  return binding;
 };
}
export function fitAshFern({spine,arms,L,clothFrames,source}){
 const foundation=finish(0x392d29,'hide'),welt=finish(0xa46949,'waxed'),plate=finish(0x628082,'forged'),spineMat=finish(0xa3b7ad,'bronze'),ink=finish(0x364549,'hide'),thread=finish(0xa9875a,'silk');
 plate.roughness=.54;plate.metalness=.33;spineMat.roughness=.65;
 for(const {fore,s} of arms){
  const sample=anchorChart(spine,fore,source,L),layers=[];
  const at=(u,v,d)=>[u,fernCut(u,v,s,L),d];
  function build(name,m,f,cols,rows,repeats=1){
   const anchors=[],idx=[],uv=[];
   for(let panel=0;panel<repeats;panel++)for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const a=i/cols,b=j/rows,[u,y,d]=f(a,b,panel);anchors.push([...sample(u,y),d]);uv.push(a,b);
    if(i&&j){const k=panel*(rows+1)*(cols+1)+j*(cols+1)+i,n=k-cols-1;idx.push(n-1,n,k-1,n,k,k-1);}
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(anchors.length*3),3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
   const mesh=new T.Mesh(g,m);mesh.name='Ash Fern / '+name+' '+s;mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;spine.add(mesh);layers.push({g,anchors});
  }
  build('fitted hinged leather',foundation,(u,v)=>at(u,v,.0019+.00040*sin(11*v*PI)**2*sin(v*PI)),60,33);
  for(const edge of [0,1]){
   build('rolled welt',welt,(u,v)=>at(u,edge?1-.044*v:.044*v,.0020+.0015*sin(PI*v)),60,5);
   build('hand stitched edge',thread,(u,v,i)=>at((i+.5)/40+(u-.5)*.014,(edge?.944:.054)+.010*(v-.5),.00325),1,1,40);
  }
  for(let j=0;j<3;j++){
   const petal=(u,v,d)=>{const taper=sin(PI*v)**.58,wing=.038+.081*taper,heading=.5+s*(.220+.038*v+.015*sin(PI*v));
    return at(heading+wing*(u-.5),.13+.232*j+.198*v+.031*(u-.5),.00325+.0014*sin(PI*u)*taper+d);
   };
   build('sculpted oxidized leaf lamella',plate,(u,v)=>petal(u,v,0),16,19);
   build('cast central seam',spineMat,(u,v)=>petal(.50+(u-.5)*.113,.15+.70*v,.00035+.00073*sin(PI*u)),5,16);
   for(const border of [.075,.925])build('underlaid return',ink,(u,v)=>petal(border+(u-.5)*.085,.075+.83*v,.00039),3,14);
  }
  const v0=new T.Vector3(),n=new T.Vector3(),t=new T.Vector3();
  clothFrames.push(()=>{
   const P=source.attributes.position,N=source.attributes.normal;
   for(const {g,anchors} of layers){
    const dst=g.attributes.position;
    for(let i=0;i<anchors.length;i++){
     const [a,b,c,wa,wb,wc,d]=anchors[i];
     v0.fromBufferAttribute(P,a).multiplyScalar(wa).addScaledVector(t.fromBufferAttribute(P,b),wb).addScaledVector(t.fromBufferAttribute(P,c),wc);
     n.fromBufferAttribute(N,a).multiplyScalar(wa).addScaledVector(t.fromBufferAttribute(N,b),wb).addScaledVector(t.fromBufferAttribute(N,c),wc).normalize();
     v0.addScaledVector(n,d);dst.setXYZ(i,v0.x,v0.y,v0.z);
    }
    dst.needsUpdate=true;g.computeVertexNormals();
   }
  });
 }
}
