import {createParkGardenPlayer} from "./park-garden-player.mjs";
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
const standingHeight=1.68;
const pathTail=[[-128.6,86.4],[-128.55,88.67],[-128.53,92.15],[-128.49,95.36],[-128.44,98.88],[-128.51,101.9],[-128.55,106.3],[-128.63,110.58]];
const sight=[
 [0,[-122,2.2,86.16],65,'Park Gate road'],
 [.18,[-128.46,2.02,89.84],64,'Stone orchard path'],
 [.36,[-128.66,3.74,96.17],63,'Nursery roof appears'],
 [.51,[-128.5,3.28,101.19],63,'Nursery forecourt'],
 [.64,[-128.6,3.15,105.76],64,'The glasshouse entry'],
 [.77,[-127.78,2.25,108.3],63,'The working planters'],
 [.89,[-127.83,2.59,114.11],63,'Planting benches and wet stone'],
 [1,[-130.06,2.42,116.5],65,'The irrigation court'],
];
const lower=new T.Raycaster(V(0,3.2,0),V(0,-1,0),0,3.43);
export function makeParkGardenWalk(scene,approach,floorY){
 if(typeof approach?.originalCurve?.getPointAt!=='function'||typeof floorY!=='function')throw Error('The signed original Park orchard path is required');
 const orig=approach.originalCurve;
 const first=orig.getSpacedPoints(17),last=new T.CatmullRomCurve3(pathTail.map(([x,z])=>V(x,0,z)),false,'centripetal');
 const turns=first.concat(last.getSpacedPoints(15).slice(1));
 const route=new T.CatmullRomCurve3(turns,false,'centripetal');route.arcLengthDivisions=300;
 scene.updateMatrixWorld(true);
 const donors=[],solids=[];
 for(const name of ['Park orchard · vaulted propagation house','Park conservatory · orchard walk and planted shoulders',
   'Park glasshouse working floor · lime paving and wash drains','Park glasshouse · outdoor propagation and irrigation courts','Park glasshouse · eaves rain capture and copper stays']){
  const mesh=scene.getObjectByName(name);mesh?.traverseVisible(o=>{
   if(!o.isMesh||!o.geometry)return;
   const q=new T.Box3().setFromObject(o);
   if(q.max.x<-131||q.min.x>-107||q.max.z<83||q.min.z>113)return;
   if(q.min.y<.32&&q.max.y<.45)donors.push([o,q]);
   if(q.max.y>.19&&q.min.y<2.4&&!o.material?.isMeshPhysicalMaterial)solids.push([o,q]);
   if(o.material?.isMeshPhysicalMaterial&&q.min.y<2.4)solids.push([o,q]);
  });
 }
 const routeMeters=route.getLength();if(routeMeters<45||routeMeters>57)throw Error('Park scene link length changed: '+routeMeters);
 const N=Math.ceil(routeMeters/.217),surface=[];
 function sample(t,off=0){
  const p=route.getPointAt(clamp(t,0,1)),d=route.getTangentAt(clamp(t,0,1));
  return p.add(V(-d.z*off,0,d.x*off));
 }
 function floor(p){
  let g=floorY(p.x,p.z);if(!Number.isFinite(g))throw Error('Original Park floor is missing '+[p.x,p.z]);
  const choose=donors.filter(([,q])=>p.x>=q.min.x&&p.x<=q.max.x&&p.z>=q.min.z&&p.z<=q.max.z).map(([o])=>o);
  if(choose.length){
   lower.ray.origin.set(p.x,3.2,p.z);const top=lower.intersectObjects(choose,false)[0]?.point?.y;
   if(Number.isFinite(top)&&top>g)g=top;
  }
  return g;
 }
 const r=new T.Raycaster(),maxA=V(),minA=V();let checks=0,clearances=0,botany=0;
 for(const off of [-.42,0,.42]){
  let p0=null;
  for(let i=0;i<=N;i++){
   const s=sample(i/N,off),g=floor(s);s.y=g;checks++;
   if(off===0)surface.push(g);
   if(p0)for(const h of [.33,1.12,1.63]){
    const a=p0.clone().add(V(0,h,0)),b=s.clone().add(V(0,h,0));
    maxA.copy(a).max(b);minA.copy(a).min(b);
    const list=solids.filter(([,q])=>q.min.x<=maxA.x&&q.max.x>=minA.x&&q.min.y<=maxA.y&&q.max.y>=minA.y&&q.min.z<=maxA.z&&q.max.z>=minA.z).map(([o])=>o);
    for(const [from,to] of [[a,b],[b,a]]){
     r.far=to.distanceTo(from);r.set(from,to.clone().sub(from).normalize());clearances++;
     const hit=r.intersectObjects(list,false)[0];
     if(hit){if(h===.33&&/plant|Rebuilt block bed|grass|leaf/i.test(hit.object.name)){botany++;continue;}
      throw Error('The garden walking camera clips a built object: '+[hit.object.name,s.x,s.y,s.z,h]);
     }
    }
   }
   p0=s.clone();
  }
 }
 function frame(t){
  t=clamp(t,0,1);
  const u=t*N,i=Math.floor(u),p=sample(t),y=lerp(surface[i],surface[Math.min(i+1,N)],u-i);
  const m=Math.max(0,sight.findIndex(s=>s[0]>=t)-1),a=sight[m],b=sight[m+1],q=(t-a[0])/(b[0]-a[0]),mix=q*q*(3-2*q);
  return {eye:[p.x,y+standingHeight+.010*Math.sin(t*routeMeters*6),p.z],aim:a[1].map((h,j)=>lerp(h,b[1][j],mix)),
   fov:lerp(a[2],b[2],mix),chapter:(t===1?b:a)[3]};
 }
 return {frame,walk:options=>createParkGardenPlayer({route,floorAt:floor,solids},options),receipt:{sceneryCameraOnly:true,meters:+routeMeters.toFixed(2),
  reviewedNativeFloorSamples:checks,checkedGeometryRays:clearances,plantEdgeContacts:botany,chapters:sight.map(x=>x[3]),
  finalLandmark:'Park irrigation and working nursery court',changesCollision:false}};
}
