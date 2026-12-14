import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),{lerp,clamp,degToRad}=T.MathUtils;
const route=[[-36.1,-67.3],[-36.7,-73.8],[-39.15,-82.3],[-39.8,-91.5],[-38.72,-100.2],[-37.9,-110.5],[-39.3,-122.2],[-40.2,-133.45],[-40.5,-143.5]];
// Headings relative to north, not aiming at successively closer points.
const keyframes=[
 [0,-1,2,62,'Through the stable gateway'],[.115,-5,2.2,62,'Under the saddle arch'],
 [.235,14,4,63,'Windbreak shadows on the hoof road'],[.355,-24,3.5,63,'Forage shelter and coppice'],
 [.492,-11,4.2,64,'Across the long middle field'],[.62,19,3.6,64,'Tack store and far windbreak'],
 [.735,7,4.4,63,'Riding grounds beyond the paddock'],[.88,-9,5.1,63,'The oval chute'],[1,-21,4.6,63,'North Oval threshold'],
];
const routes=['Stable_to_paddock_approach','Paddock_central_route','Paddock_to_oval_chute_12m'];
export function makeNorthStableThroughReveal(scene,base,floorY){
 const line=new T.CatmullRomCurve3(route.map(([x,z])=>V(x,0,z)),false,'centripetal');line.arcLengthDivisions=420;
 const meters=line.getLength(),points=Math.ceil(meters/.205);
 if(meters<72||meters>87)throw Error('Pinned hoof road length no longer matches');
 scene.updateMatrixWorld(true);
 const course=routes.map(n=>base.getObjectByName(n));
 if(course.some(o=>!o?.isMesh))throw Error('No signed native paddock route');
 const pinned=course.map(o=>o.geometry),laneBoxes=course.map(o=>new T.Box3().setFromObject(o,true));
 const groups=[base,...[
  'North Stable field windbreak | deep pasture silhouette',
  'North Stable · two working shelter houses along the paddock field',
  'North Stable · long-span saddle gateway and weathered tiled canopy'
 ].map(x=>scene.getObjectByName(x)).filter(Boolean)];
 const solids=[];
 for(const g of groups)g.traverseVisible(o=>{
  if(!o.isMesh||course.includes(o)||!o.geometry||o.isInstancedMesh)return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.max.x< -42.4||b.min.x> -34.7||b.max.z< -144||b.min.z> -67||b.max.y<.23||b.min.y>2.2)return;
  solids.push([o,b]);
 });
 const ray=new T.Raycaster(),min=V(),max=V(),floor=[];
 let signed=0,clearanceRays=0,largestStep=0;
 for(const off of [0,-.4,.4]){
  let previous=null;
  for(let i=0;i<=points;i++){
   const t=i/points,v=line.getPointAt(t),n=line.getTangentAt(t);
   const p=v.add(V(-n.z*off,0,n.x*off));
   if(!laneBoxes.some(b=>p.x>=b.min.x-.015&&p.x<=b.max.x+.015&&p.z>=b.min.z-.015&&p.z<=b.max.z+.015))
    throw Error('Camera touches beyond signed track region '+[p.x,p.z]);
   const y=floorY(p.x,p.z);
   if(!Number.isFinite(y)||y<-.12||y>.23)throw Error('Unsuitable original footing '+[p.x,y,p.z]);
   signed++;p.y=y;if(off===0)floor.push(y);
   if(previous){
    largestStep=Math.max(largestStep,Math.abs(previous.y-p.y));
    for(const height of [.39,1.2,1.63]){
     const a=previous.clone().add(V(0,height,0)),b=p.clone().add(V(0,height,0));
     min.copy(a).min(b);max.copy(a).max(b);
     const trees=solids.filter(([,q])=>q.min.x<=max.x&&q.max.x>=min.x&&q.min.y<=max.y&&q.max.y>=min.y&&q.min.z<=max.z&&q.max.z>=min.z).map(([o])=>o);
     for(const [from,to] of [[a,b],[b,a]]){
      ray.far=from.distanceTo(to);ray.set(from,to.clone().sub(from).normalize());clearanceRays++;
      const hit=ray.intersectObjects(trees,false)[0];
      if(hit)throw Error('Camera clips native mesh '+[hit.object.name,from.x,from.z,height]);
     }
    }
   }
   previous=p;
  }
 }
 if(largestStep>.11||course.some((o,i)=>o.geometry!==pinned[i]))throw Error('Camera checks identified an unsigned route discontinuity');
 function frame(t){
  t=clamp(t,0,1);const n=t*points,i=Math.floor(n),v=line.getPointAt(t);
  const y=lerp(floor[i],floor[Math.min(i+1,points)],n-i);
  const high=clamp(keyframes.findIndex(k=>k[0]>=t),1,keyframes.length-1),a=keyframes[high-1],b=keyframes[high];
  const s=clamp((t-a[0])/(b[0]-a[0]),0,1),u=s*s*(3-2*s);
  const yaw=degToRad(lerp(a[1],b[1],u)),pitch=degToRad(lerp(a[2],b[2],u)),len=20;
  v.y=y+1.69+.013*Math.sin(meters*t*5.4);
  return {eye:v.toArray(),aim:v.clone().add(V(Math.sin(yaw)*Math.cos(pitch)*len,Math.sin(pitch)*len,-Math.cos(yaw)*Math.cos(pitch)*len)).toArray(),
   fov:lerp(a[3],b[3],u),chapter:(t===1?b:a)[4]};
 }
 return {frame,receipt:{meters:+meters.toFixed(2),nativeFloorSamples:signed,geometryClearanceRays:clearanceRays,
  largestStep:+largestStep.toFixed(3),signedRoadMeshes:routes,editedColliders:0,changesGameplay:false,scope:'single native scene camera take'}};
}
