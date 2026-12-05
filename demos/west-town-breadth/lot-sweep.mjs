import * as T from 'three';

const directions={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]};
export const spotKey=(id,f)=>'lot-'+String(id+1).padStart(2,'0')+'-'+f;
const contains=(q,x,z,pad=0)=>x>q.x0-pad&&x<q.x1+pad&&z>q.z0-pad&&z<q.z1+pad;
export function lotSweep({lots,base,floorY}){
 const checkers=[];
 base.traverse(o=>{if(o.isMesh)checkers.push(o);});
 // Probe authored shells only; added visual overlays can still obscure the photo.
 const probe=new T.Raycaster();const dest=new T.Vector3(),origin=new T.Vector3();
 const occluded=(eye,face)=>{
  origin.fromArray(eye);dest.fromArray(face).sub(origin);
  probe.set(origin,dest.clone().normalize());probe.far=Math.max(.02,dest.length()-.26);
  return probe.intersectObjects(checkers,false)[0]?.object?.name??null;
 };
 const all={}, choices=[];
 for(const [i,l] of lots.entries())for(const [f,[dx,dz]] of Object.entries(directions)){
  const u=(l.x0+l.x1)*.5,v=(l.z0+l.z1)*.5;
  const faceX=dx?dx<0?l.x0:l.x1:u,faceZ=dz?dz<0?l.z0:l.z1:v;
  const side=dx?l.z1-l.z0:l.x1-l.x0;
  const k=spotKey(i,f),fail={insideLot:0,noGround:0,blockedLine:0};
  let chosen=null;
  for(const reach of [6.5,4.7,3,1.65]) {
   if(chosen)break;
   for(const shift of [0,-.22,.22,-.39,.39]){
    const offset=side*shift,x=faceX+dx*reach-dz*offset,z=faceZ+dz*reach+dx*offset;
    if(lots.some(q=>contains(q,x,z,.52))){fail.insideLot++;continue;}
    const y=floorY(x,z);
    if(y===null||y<-.1||y>.26){fail.noGround++;continue;}
    const eye=[x,y+1.7,z],aim=[faceX+dx*.27-dz*.40*offset,Math.min(3.12,l.h*.41),faceZ+dz*.27+dx*.40*offset];
    const blocker=occluded(eye,aim);
    if(blocker){fail.blockedLine++;continue;}
    const middle=[faceX+dx*.27,1.58,faceZ+dz*.27];
    if(occluded(eye,middle)){fail.blockedLine++;continue;}
    chosen={eye,aim,f:60,support:y,reach,offset};break;
   }
  }
  if(chosen)all[k]=chosen;
  choices.push({key:k,lot:i+1,face:f,chosen:!!chosen,pose:chosen,fail});
 }
 return {all,choices};
}
