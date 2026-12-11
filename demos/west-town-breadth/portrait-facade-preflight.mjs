import * as T from 'three';

const sides={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]};
const FOV=64, aspect=390/760;
const reaches=[6.5,4.7,3,1.65,8.4,10.1,12.4,15.1,17.5,21.2];
const shifts=[0,-.22,.22,-.39,.39,-.63,.63];
const V=(...v)=>new T.Vector3(...v);

// A clear point is not a view. Keep threshold, wall and eave in the
// normal portrait frustum and test against visible, dressed meshes.
export function preflightPortraitFacades({scene,lots,floorY,targets,corners=false}){
 scene.updateMatrixWorld(true);
 const boxes=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry?.attributes.position||o.material?.depthWrite===false)return;
  o.geometry.computeBoundingBox();
  if(o.geometry.boundingBox.isEmpty())return;
  boxes.push([o,o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)]);
 });
 const probe=new T.Raycaster(),camera=new T.PerspectiveCamera(FOV,aspect,.05,180),tmp=V();
 const ray=(eye,target)=>{
  const dir=target.clone().sub(eye),far=dir.length()-.72;
  if(far<=.05)return null;
  probe.set(eye,dir.normalize());probe.near=.06;probe.far=far;
  let nearest=far,found=null;
  for(const [o,b] of boxes){
   const p=probe.ray.intersectBox(b,tmp);
   if(p && (b.containsPoint(eye)||p.distanceTo(eye)<=nearest)){
    const h=probe.intersectObject(o,false)[0];
    if(h&&h.distance<nearest){nearest=h.distance;found=o.name||o.parent?.name||'visible mesh';}
   }
  }
  return found;
 };
 if(corners){
  const sweeps=[];
  for(const [id,face] of targets){
   const l=lots[id-1], [ns,ew]=face.split('-');
   if(!l||!['north','south'].includes(ns)||!['west','east'].includes(ew))throw Error('Invalid corner target: '+[id,face]);
   const dx=ew==='east'?1:-1,dz=ns==='south'?1:-1,x=dx>0?l.x1:l.x0,z=dz>0?l.z1:l.z0;
   // Separate anchors on both physical faces. Crop and occlusion are
   // assessed independently of floor support, never used as grades.
   const coords=[V(x-dx*.53,.31,z-dz*.53),
    V(x-dx*2.03,l.h*.36,z+dz*.06),V(x-dx*1.12,l.h*.64,z+dz*.06),
    V(x+dx*.06,l.h*.36,z-dz*2.03),V(x+dx*.06,l.h*.64,z-dz*1.12)];
   const skips={insideOrTooClose:0,unsupported:0,cropped:0,occluded:0},accepted=[],blockers={};
   for(const range of [3,4.1,5.45,7.15,9.25,12,16,20])for(const degrees of [20,28,36,45,54,62,70]){
    const a=T.MathUtils.degToRad(degrees),q=V(x+dx*range*Math.cos(a),0,z+dz*range*Math.sin(a));
    if(lots.some(v=>q.x>v.x0-.43&&q.x<v.x1+.43&&q.z>v.z0-.43&&q.z<v.z1+.43)){
     skips.insideOrTooClose++;continue;
    }
    const support=[[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34]].map(([a,b])=>floorY(q.x+a,q.z+b));
    if(support.some(y=>y==null||y<-.09||y>.19)||Math.max(...support)-Math.min(...support)>.145){
     skips.unsupported++;continue;
    }
    q.y=support[0]+1.7;
    const aim=V(x-dx*.78,l.h*.365,z-dz*.78);
    camera.position.copy(q);camera.lookAt(aim);camera.updateMatrixWorld(true);
    const frames=coords.map(b=>b.clone().project(camera).toArray());
    if(frames.some(([a,b,c])=>Math.abs(a)>.94||Math.abs(b)>.94||Math.abs(c)>1)){skips.cropped++;continue;}
    const hits=coords.map(t=>ray(q,t)).filter(Boolean);
    if(hits.length){skips.occluded++;for(const k of hits)blockers[k]=(blockers[k]??0)+1;continue;}
    accepted.push({eye:q.toArray(),aim:aim.toArray(),f:FOV,support,range,degrees,frames});
   }
   sweeps.push({id,face,skips,blockers,accepted});
  }
  return {aspect,fov:FOV,scans:sweeps};
 }
 const scans=[];
 for(const [id,face] of targets){
  const l=lots[id-1],[dx,dz]=sides[face],span=dx?l.z1-l.z0:l.x1-l.x0;
  const x=dx===1?l.x1:dx===-1?l.x0:(l.x0+l.x1)/2;
  const z=dz===1?l.z1:dz===-1?l.z0:(l.z0+l.z1)/2;
  const point=(h,u,off)=>V(x+dx*off-dz*u,h,z+dz*off+dx*u);
  const targets3=[point(.36,0,.18),point(l.h*.49,-span*.22,.18),
   point(l.h*.49,span*.22,.18),point(l.h-.62,0,.18)];
  const skips={insideOrTooClose:0,unsupported:0,cropped:0,occluded:0};
  const accepted=[];let blockers={};
  for(const reach of reaches)for(const shift of shifts){
   const q=point(0,shift*span,reach);
   if(lots.some(v=>q.x>v.x0-.56&&q.x<v.x1+.56&&q.z>v.z0-.56&&q.z<v.z1+.56)){
    skips.insideOrTooClose++;continue;
   }
   const pad=[[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34]].map(([a,b])=>floorY(q.x+a,q.z+b));
   if(pad.some(n=>n==null||n<-.09||n>.19)||Math.max(...pad)-Math.min(...pad)>.145){
    skips.unsupported++;continue;
   }
   q.y=pad[0]+1.7;
   const aim=point(l.h*.44,shift*span*.15,.14);
   camera.position.copy(q);camera.lookAt(aim);camera.updateMatrixWorld(true);
   const frames=targets3.map(p=>p.clone().project(camera).toArray());
   if(frames.some(([a,b,c])=>Math.abs(a)>.94||Math.abs(b)>.94||c< -1||c>1)){
    skips.cropped++;continue;
   }
   const block=targets3.map(p=>ray(q,p));
   if(block.some(x=>x)){
    skips.occluded++;for(const k of block.filter(Boolean))blockers[k]=(blockers[k]??0)+1;continue;
   }
   accepted.push({eye:q.toArray(),aim:aim.toArray(),f:FOV,support:pad,reach,shift,frames});
  }
  scans.push({id,face,skips,blockers,accepted});
 }
 return {aspect,fov:FOV,scans};
}
