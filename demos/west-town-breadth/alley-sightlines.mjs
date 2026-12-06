import * as T from 'three';
const cards=[10,16,17,29,31];
const directions={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]};
const tag=(node,root)=>{for(let p=node;p&&p!==root;p=p.parent){const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)return Number(m[1]);}return null;};
export function traceNarrowAlleyFaces({lots,base,floorY}){
 const faces=[],tags=new Map();
 base.traverse(o=>{if(o.isMesh){faces.push(o);tags.set(o,tag(o,base));}});
 const cast=new T.Raycaster(),a=new T.Vector3(),d=new T.Vector3();
 const hits=(x,y,id)=>{
  a.fromArray(x);d.fromArray(y).sub(a);cast.set(a,d.clone().normalize());cast.far=d.length()+.61;
  return tags.get(cast.intersectObjects(faces,false)[0]?.object)===id;
 };
 const blocked=(x,z)=>lots.some(l=>x>l.x0+.05&&x<l.x1-.05&&z>l.z0+.05&&z<l.z1-.05);
 const coords=[];
 for(const id of cards)for(const [side,[dx,dz]] of Object.entries(directions)){
  const l=lots[id-1],w=dx?l.z1-l.z0:l.x1-l.x0;
  const x0=dx?(dx>0?l.x1-.4:l.x0+.4):(l.x0+l.x1)*.5;
  const z0=dz?(dz>0?l.z1-.4:l.z0+.4):(l.z0+l.z1)*.5;
  const shifts=[0,-4,4,-5.7,5.7,-7.4,7.4,-9.6,9.6,-12,12,-16,16];
  const normal=[7.3,5.05,4.1,3.15,2.55,1.81,1.47,1.04,.84,.66];
  let best=null,grade=-Infinity;
  const sample=(j,y)=>[x0-dz*j-dx*.055,y,z0+dx*j-dz*.055];
  for(const reach of normal)for(const u of shifts){
   const x=x0-dz*u+dx*reach,z=z0+dx*u+dz*reach;
   if(x< -127.42||x>-8.8||z< -59.45||z>59.45||blocked(x,z))continue;
   const g=floorY(x,z);if(g===null||g<-.075||g>.26)continue;
   const eye=[x,g+1.7,z],low=[],high=[];
   for(const k of [-.37,-.25,-.125,0,.125,.25,.37]){
    if(hits(eye,sample(w*k,1.1),id))low.push(k);
    if(hits(eye,sample(w*k,Math.min(4.78,l.h-.42)),id))high.push(k);
   }
   if(low.length<4||high.length<3||low[low.length-1]-low[0]<.35)continue;
   const common=low.filter(k=>high.includes(k));if(common.length<3)continue;
   const f=(common[0]+common[common.length-1])*.5;
   const aim=sample(w*f,Math.min(2.65,l.h*.42));
   const radial=Math.hypot(eye[0]-aim[0],eye[2]-aim[2]);
   if(radial<3.3)continue;
   const priority=2.6*low.length+1.7*high.length+.55*radial+.30*reach;
   if(priority<=grade)continue;
   const steps=[];
   for(const i of [-.30,-.12,0,.12,.30]){
    const px=x-dz*i,pz=z+dx*i,gy=floorY(px,pz);
    if(gy!==null&&Math.abs(gy-g)<.10&&!blocked(px,pz))steps.push(i);
   }
   if(steps.length<3)continue;
   grade=priority;
   best={eye,aim,f:radial<5.1?79:radial<7.2?74:68,support:g,normalReach:reach,alongOffset:u,matchedLower:low,matchedUpper:high,localSupportedSeatOffsets:steps};
  }
  coords.push({id,side,key:'narrow-'+id+'-'+side,pose:best});
 }
 return coords;
}
