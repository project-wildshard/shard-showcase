import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const R=(i,j)=>{const z=Math.sin(i*71.2+j*77.58+.719)*49285.071;return z-Math.floor(z);};

export function buildRangeSpringCourtApproach(scene,base,floorY,view,court){
 const floor=base.getObjectByName('WIP_precinct_ground'),geom=floor?.geometry;
 if(!geom||typeof view!=='function'||!court?.receipt?.workingSpringCourt)throw Error('Expected the signed South Range approach and seated spring');
 const [mx,mz,angle]=court.receipt.originalSpringMount;
 const box=new T.Box3().setFromObject(court.root,true),target=box.getCenter(V());
 const approachPoints=[.87,.91,.83,.95,.78,.75,.71,.98,.68];
 const rejected={},solid=[],down=V(0,-1,0),head=V(),ray=new T.Raycaster(head,down);
 scene.traverseVisible(m=>{
  if(!m.isMesh||m.isInstancedMesh||!m.geometry||m===floor||m.material?.transparent)return;
  if(/grass|foliage|leaf|sedge|blades|sky|water|ripple|shadow/i.test(m.name))return;
  const b=new T.Box3().setFromObject(m,true),d=b.getSize(V());
  if(b.min.x<-47&&b.max.x>box.min.x-8&&b.min.z<151&&b.max.z>124&&b.min.y<2.3&&b.max.y>.215&&d.x<58&&d.z<58)solid.push([m,b]);
 });
 function ground(x,z){
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.14||y>.59){rejected.height=(rejected.height??0)+1;return null;}
  const candidates=solid.filter(([,b])=>b.min.x-.04<=x&&b.max.x+.04>=x&&b.min.z-.04<=z&&b.max.z+.04>=z).map(([m])=>m);
  ray.set(head.set(x,y+2.4,z),down);ray.far=2.25;
  const hit=ray.intersectObjects(candidates,false).find(v=>v.point.y>y+.23);
  if(hit){const n=hit.object.name||hit.object.parent?.name||'original solid';rejected[n]=(rejected[n]??0)+1;return null;}
  return y;
 }
 let plan=null;
 for(const progress of approachPoints){
  const [x,,z]=view(progress).eye;
  for(const sway of [1.8,-1.8,0,4.6,-4.6,7.3,-7.3]){
   const end=V(box.max.x+1.05,0,target.z-.08),start=V(x,0,z);
   const c=new T.CatmullRomCurve3([start,V(x-3.90,0,z+sway*.31),
    V((x+end.x)*.5,0,(z+end.z)*.50+sway),V(end.x+3.7,0,end.z+sway*.62),end],false,'centripetal');
   const L=c.getLength(),count=Math.ceil(L/.29);
   if(L<15||L>69)continue;
   const checks=[];let ok=true;
   outer:for(let i=0;i<=count;i++){
    const a=c.getPointAt(i/count),d=c.getTangentAt(i/count);
    for(const w of [-.95,-.43,0,.43,.95]){
     const xx=a.x-d.z*w,zz=a.z+d.x*w,y=ground(xx,zz);
     if(y===null){ok=false;break outer;}checks.push([xx,y,zz]);
    }
   }
   if(ok){plan={curve:c,checks,meters:L,progress};break;}
  }
  if(plan)break;
 }
 if(!plan)throw Error('No unbroken original floor into the spring court: '+JSON.stringify(rejected));
 const root=new T.Group(),d=drafter();root.name='South Range spring · fitted limestone footpath from overlook';
 const shades=['#a0957f','#958d78','#918575','#9c9279','#a19981'].map(C),paler=C('#9b8e72');
 function point(t,w){
  const a=plan.curve.getPointAt(T.MathUtils.clamp(t,0,1)),d=plan.curve.getTangentAt(T.MathUtils.clamp(t,0,1));
  const x=a.x-d.z*w,z=a.z+d.x*w,y=ground(x,z);
  return y===null?null:V(x,y,z);
 }
 let flags=0;
 const rows=Math.ceil(plan.meters/.62);
 for(let j=3;j<rows;j++){
  const t1=(j+.04)/rows,t2=(j+.975)/rows;
  const edges=[-.86,-.47,-.02,.44,.86].map((w,i)=>w+(i===0||i===4?0:(R(j,i)-.5)*.11));
  for(let i=0;i<4;i++){
   const a=edges[i]+.012,b=edges[i+1]-.012,u=(R(j,i+7)-.5)*.1/rows,k=.96;
   const ps=[[t1,a+.04],[t1+u,b-.04],[t1+.055/rows,b],[t2-.05/rows,b],[t2,b-.035],
    [t2-u,a+.035],[t2-.052/rows,a],[t1+.054/rows,a]].map(([q,w])=>point(q,w*k));
   if(ps.some(q=>q===null))continue;
   const center=ps.reduce((x,y)=>x.add(y),V()).multiplyScalar(1/ps.length),all=ps.flatMap((q,m)=>{
    const p=q.clone();p.y+=.021;return p.toArray();
   });
   all.push(...ps.flatMap(q=>q.clone().lerp(center,.068).add(V(0,.049+.012*R(i,j),0)).toArray()));
   const ix=[];
   for(let k=1;k<7;k++)ix.push(8,8+k,8+k+1);
   for(let k=0;k<8;k++){const e=(k+1)%8;ix.push(k,k+8,e,e,k+8,e+8);}
   d.add('road',surf(all,ix),shades[(i+j)%5].clone().multiplyScalar(.81+.36*R(i,j)),null,.030,j*17+i);
   flags++;
  }
  for(const b of [-1,1]){
   const v=point((t1+t2)/2,b*.927);if(!v)continue;
   const p=plan.curve.getTangentAt((t1+t2)/2),
    g=new T.BoxGeometry(.195,.118,.46).rotateY(Math.atan2(p.x,p.z)).translate(v.x,v.y+.061,v.z);
   d.add('limestone',g,paler.clone().multiplyScalar(.79+.24*R(iFix(j,b),7)),null,.036,j*3+b);
  }
 }
 function iFix(j,b){return j*3+b;}
 if(flags<78||floor.geometry!==geom)throw Error('Spring branch cannot change the native floor');
 d.attach(root);scene.add(root);
 return {root,curve:plan.curve,toggle(on){root.visible=!!on;},receipt:{signedOriginalFloor:true,addedColliders:0,
  sourceGroundChecks:plan.checks.length,nativeBranchMeters:+plan.meters.toFixed(2),fittedFlagstones:flags,joinsOriginalAt:plan.progress,anchors:[mx,mz,angle]}};
}
