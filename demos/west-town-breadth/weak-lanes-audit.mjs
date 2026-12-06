import * as T from 'three';
const wanted={
 10:['east','west','south-west'],
 11:['south','south-west','west'],
 17:['west','north-east'],
 20:['south-west','south-east','east'],
 21:['south','south-east','east'],
 27:['east','south','south-east'],
 29:['east','north-east','north-west'],
 31:['north','east','north-east','north-west'],
 40:['east','north','north-west']
};
const dirs={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]};
function tag(node,base){for(let p=node;p&&p!==base;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;}
export function scoutWeakLaneViews({base,lots,floorY}){
 const boxes=[],tags=new Map();
 base.traverse(o=>{
  if(!o.isMesh)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.y<.5||b.min.y>8)return;
  boxes.push({mesh:o,b});tags.set(o,tag(o,base));
 });
 const ray=new T.Raycaster(),eye=new T.Vector3(),delta=new T.Vector3(),end=new T.Vector3();
 const workbox=new T.Box3(),touched=new T.Vector3();
 const line=(a,b,lot)=>{
  eye.fromArray(a);end.fromArray(b);delta.copy(end).sub(eye);
  const length=delta.length();ray.set(eye,delta.normalize());ray.far=length+.45;
  workbox.setFromPoints([eye,end]).expandByScalar(.47);
  const nearby=[];
  for(const q of boxes){
    if(workbox.intersectsBox(q.b)&&(q.b.containsPoint(eye)||ray.ray.intersectBox(q.b,touched)&&touched.distanceToSquared(eye)<ray.far*ray.far))nearby.push(q.mesh);
  }
  const actual=ray.intersectObjects(nearby,false)[0]?.object;
  return actual&&tags.get(actual)===lot?actual.name:null;
 };
 const occupied=(x,z)=>lots.some(q=>x>q.x0+.19&&x<q.x1-.19&&z>q.z0+.19&&z<q.z1-.19);
 const rows=[];
 const normals=[13,10.7,8.6,6.8,5.2,4.1,3.2,2.42,1.73,1.12,.79];
 const skews=[0,-2.5,2.5,-4.4,4.4,-6.6,6.6,-8.4,8.4,-10.8,10.8,-13.9,13.9,-16.7,16.7];
 for(const [raw,facets] of Object.entries(wanted))for(const facet of facets){
  const id=+raw,l=lots[id-1],faces=facet.split('-'),key='weak-lanes-'+id+'-'+facet;
  const coreX=(l.x0+l.x1)*.5,coreZ=(l.z0+l.z1)*.5;
  let dx=0,dz=0;for(const p of faces){dx+=dirs[p][0];dz+=dirs[p][1];}
  const x0=dx<0?l.x0+.4:dx>0?l.x1-.4:coreX,z0=dz<0?l.z0+.4:dz>0?l.z1-.4:coreZ;
  const u=Math.hypot(dx,dz);dx/=u;dz/=u;
  let best=null,score=-Infinity;const counts={insideCollision:0,noFloor:0,poorAngle:0,occluded:0,supported:0};
  for(const r of normals)for(const shift of skews){
   const x=x0+dx*r-dz*shift,z=z0+dz*r+dx*shift;
   if(x< -127.33||x>-8.76||z< -59.43||z>59.43||occupied(x,z)){counts.insideCollision++;continue;}
   const floor=floorY(x,z);
   if(floor===null||floor<-.08||floor>.26){counts.noFloor++;continue;}
   const from=[x,floor+1.70,z],aim=[x0,Math.min(3.51,l.h*.42),z0];
   const samples=[];let failed=false;
   for(const face of faces){
    const [nx,nz]=dirs[face];
    const fx=nx<0?l.x0+.4:nx>0?l.x1-.4:coreX,fz=nz<0?l.z0+.4:nz>0?l.z1-.4:coreZ;
    const along=nx?l.z1-l.z0:l.x1-l.x0;
    const incidence=((x-fx)*nx+(z-fz)*nz)/Math.hypot(x-fx,z-fz);
    if(incidence<.21){counts.poorAngle++;failed=true;break;}
    const low=[],mid=[],top=[];
    for(const t of [-.35,-.175,0,.175,.35]){
     const metric=t*along,at=y=>[fx-nx*.085-nz*metric,y,fz-nz*.085+nx*metric];
     if(line(from,at(1.42),id))low.push(t);
     if(line(from,at(Math.min(3.49,.63*l.h)),id))mid.push(t);
     if(line(from,at(Math.min(l.h-.34,6.2)),id))top.push(t);
    }
    const both=low.filter(t=>mid.includes(t));const across=both.at(-1)-both[0];
    if(both.length<(faces.length===1?4:3)||across<(faces.length===1?.52:.34)||top.length<2){
     counts.occluded++;failed=true;break;
    }
    samples.push({face,low,mid,top,incidence,across});
   }
   if(failed)continue;
   const seat=[];for(const [a,b] of [[0,0],[.23,.0],[-.23,.0],[.0,.23],[.0,-.23]]){
    const y=floorY(x+a,z+b);
    if(y!==null&&Math.abs(y-floor)<.075&&!occupied(x+a,z+b))seat.push([x+a,y,z+b]);
   }
   if(seat.length<4){counts.noFloor++;continue;}
   const radial=Math.hypot(x-x0,z-z0);counts.supported++;
   const metric=samples.reduce((total,y)=>total+y.incidence*4+y.across*7+y.top.length*.89,0)+Math.min(radial,10)*.65;
   if(metric>score){
    score=metric;best={eye:from,aim,f:radial<5?76:radial<7?69:63,nearFloor:seat,radial,samples};
   }
  }
  rows.push({id,facet,key,pose:best,counts});
 }
 return rows;
}
