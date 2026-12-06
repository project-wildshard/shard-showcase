import * as T from 'three';
const compass={'north-east':[1,-1],'south-east':[1,1],'south-west':[-1,1],'north-west':[-1,-1]};
const takes=[15,12.6,10.5,8.5,6.7,5.8,4.8];

export function cornerSightlines({lots,base,floorY}){
 const shells=[], tags=new Map();
 base.traverse(o=>{
  if(!o.isMesh)return;
  shells.push(o);
  for(let p=o;p&&p!==base;p=p.parent){
   const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);
   if(m){tags.set(o,Number(m[1]));break;}
  }
 });
 const rc=new T.Raycaster(),orig=new T.Vector3(),delta=new T.Vector3();
 const originalHit=(eye,aim,id)=>{
  orig.fromArray(eye);delta.fromArray(aim).sub(orig);rc.set(orig,delta.clone().normalize());
  rc.far=delta.length()+.38;
  return tags.get(rc.intersectObjects(shells,false)[0]?.object)===id;
 };
 const blocked=(x,z)=>lots.some(l=>x>l.x0-.46&&x<l.x1+.46&&z>l.z0-.46&&z<l.z1+.46);
 const shots={},summary=[];
 for(let i=0;i<lots.length;i++){
  const id=i+1,l=lots[i];
  for(const [f,[dx,dz]] of Object.entries(compass)){
   const cornerX=dx<0?l.x0+.40:l.x1-.40,cornerZ=dz<0?l.z0+.40:l.z1-.40;
   const key='corner-lot-'+String(id).padStart(2,'0')+'-'+f;
   if(l.kind==='zip'||l.kind==='stable'){summary.push({key,lot:id,facet:f,pose:null,status:'hand-authored venue; retain manual capture seats'});continue;}
   let best=null, bestScore=-1e9;
   for(const reach of takes)for(const shift of [0,-1.1,1.1,-2.4,2.4,-3.8,3.8]){
    const x=cornerX+Math.SQRT1_2*(dx*reach-dz*shift),z=cornerZ+Math.SQRT1_2*(dz*reach+dx*shift);
    if(x<-127.5||x>-8.3||z<-59.55||z>59.55||blocked(x,z)||dx*(x-cornerX)<1.45||dz*(z-cornerZ)<1.45)continue;
    const ground=floorY(x,z);
    if(ground===null||ground<-.07||ground>.27)continue;
    const eye=[x,ground+1.7,z];
    const targets=[];
    for(const s of [.86,2.05]){
     targets.push([cornerX-dx*s,1.56,cornerZ-dz*.07],[cornerX-dx*.07,1.56,cornerZ-dz*s]);
    }
    if(targets.some(t=>!originalHit(eye,t,id)))continue;
    const high=Math.min(4.5,l.h*.69);
    const top=[[cornerX-dx*1.28,high,cornerZ-dz*.08],[cornerX-dx*.08,high,cornerZ-dz*1.28]];
    if(top.some(t=>!originalHit(eye,t,id)))continue;
    const point=[cornerX-dx*.30,Math.min(3.2,l.h*.38),cornerZ-dz*.30];
    const score=Math.min(reach,13)*.92-Math.abs(shift)*.48;
    if(score>bestScore){best={eye,aim:point,f:reach<7?73:67,support:ground,reach,shift,lowerFaceHits:targets.length,upperFaceHits:top.length};bestScore=score;}
   }
   if(best)shots[key]=best;
   summary.push({key,lot:id,facet:f,pose:best,status:best?'supported seat; both flank rays confirmed':'no supported public seat with both sampled faces visible'});
  }
 }
 return {shots,summary};
}
