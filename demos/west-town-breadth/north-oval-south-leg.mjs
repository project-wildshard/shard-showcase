import * as T from 'three';
import {ovalSignedRadius} from './north-course-ground.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),{clamp,lerp,degToRad}=T.MathUtils;
const turns=[[-40.5,-143.5],[-42.4,-147.5],[-47.1,-148.8],[-53.9,-149.7],[-63.9,-148.9],
 [-78.6,-149.0],[-91.8,-151.9],[-106.2,-151.9],[-122.2,-151.9],[-141.8,-151.9],[-157.7,-151.8]];
const shots=[
 [0,-21,4.6,63,'North Oval threshold'],[.072,-51,3.7,63,'Turn from the paddock road'],
 [.15,-75,2.6,64,'The circuit unfolds west'],[.32,-73,3.2,65,'Starter’s shelter behind the track'],
 [.51,-65,3.6,66,'Along the signed southern straight'],[.70,-67,3.1,65,'Marshals’ hills behind the growing meadow'],
 [.86,-76,2.7,64,'Under the long outline of the course'],[1,-86,3.1,64,'The final approach to the far turn']
];
export function makeNorthOvalSouthLeg(scene,base,floor){
 const track=base.getObjectByName('479m_oval_actual_geometry'),chute=base.getObjectByName('Paddock_to_oval_chute_12m');
 if(!track?.isMesh||!chute?.isMesh)throw Error('Signed route and chute required');
 const signed=track.geometry,original=chute.geometry;
 const path=new T.CatmullRomCurve3(turns.map(([x,z])=>V(x,0,z)),false,'centripetal');path.arcLengthDivisions=560;
 const distance=path.getLength(),N=Math.ceil(distance/.238);
 const chuteBox=new T.Box3().setFromObject(chute,true),parts=[],max=V(),min=V(),heights=[];
 scene.updateMatrixWorld(true);
 for(const group of [base,...[
  'North Oval · track marshals’ field commons and planted infield',
  'North course roof, ironwork and timber cabinet of the start hall',
  'Riding oval · bronze timing arch surrounds around original cues',
  'North Oval · wind-combed meadow seedheads in four broad natural drifts'
 ].map(n=>scene.getObjectByName(n)).filter(Boolean)])group.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o===track||o===chute)return;
  const q=new T.Box3().setFromObject(o,true);
  if(q.max.x>=-159&&q.min.x<=-39&&q.max.z>=-153&&q.min.z<=-142&&q.min.y<1.85&&q.max.y>.33)parts.push([o,q]);
 });
 let seats=0,rays=0,largestStep=0;
 const ray=new T.Raycaster(),altis=[.38,1.18,1.65];
 for(const off of [0,-.34,.34]){
  let prev=null;
  for(let i=0;i<=N;i++){
   const t=i/N,p=path.getPointAt(t),d=path.getTangentAt(t);
   p.add(V(-d.z*off,0,d.x*off));
   const ground=floor(p.x,p.z);
   const insideChute=p.x>=chuteBox.min.x&&p.x<=chuteBox.max.x&&p.z>=chuteBox.min.z&&p.z<=chuteBox.max.z;
   if((!insideChute&&Math.abs(ovalSignedRadius(p.x,p.z))>5.6)||!Number.isFinite(ground)||ground<-.08||ground>.18)
    throw Error('The camera leaves the original riding surface '+[i,p.x,p.z,ground]);
   p.y=ground;seats++;if(!off)heights.push(ground);
   if(prev)for(const a of altis){
    largestStep=Math.max(largestStep,Math.abs(prev.y-p.y));
    const b=prev.clone().add(V(0,a,0)),c=p.clone().add(V(0,a,0));
    min.copy(b).min(c);max.copy(b).max(c);
    const cache=parts.filter(([,q])=>q.min.x<=max.x&&q.max.x>=min.x&&q.min.y<=max.y&&q.max.y>=min.y&&q.min.z<=max.z&&q.max.z>=min.z).map(([o])=>o);
    for(const [start,end] of [[b,c],[c,b]]){
     ray.far=start.distanceTo(end);ray.set(start,end.clone().sub(start).normalize());rays++;
     const hit=ray.intersectObjects(cache,false)[0];
     if(hit)throw Error('Oval camera clips '+[hit.object.name,p.x,p.z,a]);
    }
   }
   prev=p;
  }
 }
 if(track.geometry!==signed||chute.geometry!==original||largestStep>.10)throw Error('Native curve changed');
 function frame(value){
  const t=clamp(value,0,1),p=path.getPointAt(t),u=t*N,k=Math.floor(u);
  p.y=1.69+lerp(heights[k],heights[Math.min(k+1,N)],u-k)+.013*Math.sin((76.87+t*distance)*5.4);
  const i=clamp(shots.findIndex(k=>k[0]>=t),1,shots.length-1),a=shots[i-1],b=shots[i];
  const s=clamp((t-a[0])/(b[0]-a[0]),0,1),m=s*s*(3-2*s);
  const yaw=degToRad(lerp(a[1],b[1],m)),pitch=degToRad(lerp(a[2],b[2],m));
  return {eye:p.toArray(),aim:p.clone().add(V(20*Math.sin(yaw)*Math.cos(pitch),20*Math.sin(pitch),-20*Math.cos(yaw)*Math.cos(pitch))).toArray(),
   fov:lerp(a[3],b[3],m),chapter:(t===1?b:a)[4]};
 }
 return {frame,receipt:{metres:+distance.toFixed(2),signedFloorSamples:seats,geometryClearanceRays:rays,
  signedOvalLength:479,maximumFloorStep:+largestStep.toFixed(3),editedColliders:0}};
}
