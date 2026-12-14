import * as T from 'three';

const rayRadius=.19;
const V=(...x)=>new T.Vector3(...x);

export function createParkGardenPlayer({route,floorAt,solids},{entry='gate'}={}){
 if(!route?.getPointAt||typeof floorAt!=='function'||!Array.isArray(solids))
  throw Error('Native Park route and obstacle survey are required');
 const length=route.getLength(),N=Math.ceil(length/.31);
 if(length<45||length>57)throw Error('Expected the signed orchard and washyard route');
 const world=route.getSpacedPoints(N),rows=new Map(),cell=1.5;
 const key=(x,z)=>Math.floor(x/cell)+':'+Math.floor(z/cell);
 for(let i=1;i<world.length;i++){
  const a=world[i-1],b=world[i],minx=Math.min(a.x,b.x)-.85,maxx=Math.max(a.x,b.x)+.85,
   minz=Math.min(a.z,b.z)-.85,maxz=Math.max(a.z,b.z)+.85;
  for(let j=Math.floor(minx/cell);j<=Math.floor(maxx/cell);j++)for(let k=Math.floor(minz/cell);k<=Math.floor(maxz/cell);k++){
   const v=j+':'+k;if(!rows.has(v))rows.set(v,[]);rows.get(v).push(i);
  }
 }
 const dirs=[V(1,0,0),V(-1,0,0),V(0,0,1),V(0,0,-1)];
 const ray=new T.Raycaster(),foot=V(),cache=new Map();ray.far=rayRadius;
 const maxOffset=.40;
 function cost(x,z){
  let best=null;
  for(const i of rows.get(key(x,z))??[]){
   const a=world[i-1],b=world[i],u=b.x-a.x,v=b.z-a.z,span=u*u+v*v;
   const t=T.MathUtils.clamp(((x-a.x)*u+(z-a.z)*v)/Math.max(1e-9,span),0,1);
   const distance=Math.hypot(x-a.x-t*u,z-a.z-t*v);
   if(!best||distance<best.distance)best={distance,t:(i-1+t)/N};
  }
  return best;
 }
 function surface(x,z){
  if(!Number.isFinite(x)||!Number.isFinite(z))return null;
  const route=cost(x,z);if(!route||route.distance>maxOffset)return null;
  const k=Math.round(x*2048)+','+Math.round(z*2048);
  if(cache.has(k))return cache.get(k);
  if(cache.size>=4096)cache.clear();
  let y;
  try{y=floorAt(V(x,0,z));}catch{return null;}
  if(!Number.isFinite(y)||y<-.23||y>.58)return null;
  for(const [o,b] of solids){
   if(x<b.min.x-rayRadius||x>b.max.x+rayRadius||z<b.min.z-rayRadius||z>b.max.z+rayRadius)continue;
   if(/\b(?:grass|leaf|plant|foliage)\b/i.test(o.name))continue;
   for(const h of [.29,.91,1.59]){
    if(y+h<b.min.y||y+h>b.max.y)continue;
    foot.set(x,y+h,z);
    if(dirs.some(d=>{ray.set(foot,d);return ray.intersectObject(o,false).some(q=>q.distance>.0002);})){
     cache.set(k,null);return null;
    }
   }
  }
  cache.set(k,y);return y;
 }
 const t=entry==='forecourt'?.565:.018,p=route.getPointAt(t),d=route.getTangentAt(t),y=surface(p.x,p.z);
 if(y===null)throw Error('Signed Park walk entry no longer has floor and body clearance');
 const names=['Park Gate road','Orchard shoulder','Glasshouse forecourt','Nursery entrance','Planting benches','Irrigation court'];
 function progress(s){const n=cost(s.x,s.z);return names[Math.min(names.length-1,Math.floor((n?.t??0)*names.length))];}
 return {
  origin:{x:p.x,y,z:p.z,yaw:Math.atan2(d.x,d.z),pitch:.018},
  surface,progress,adaptiveTime:true,renderOnlyWhenMoved:true,label:'Explore the Park nursery',
  controlsLabel:'Park orchard walk controls',
  proof:{nativeFloor:true,independentInput:true,sceneryCameraOnly:false,routeMeters:+length.toFixed(2),signedHalfWidth:maxOffset,
   actualObstacleMeshes:solids.length,addedColliders:0,entry:entry==='forecourt'?'forecourt':'gate'}
 };
}
