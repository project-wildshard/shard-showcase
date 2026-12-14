import * as T from 'three';

export const junctionApproachPoints=Object.freeze([
 [-149.4,-88.9],[-158.6,-89.9],[-169.7,-88.97],
 [-176.5,-87.51],[-186.8,-91.3],[-192.3,-95.5],
].map(Object.freeze));
const guide=Object.freeze([
 [0,[-173.3,4.07,-98.9],64],
 [.25,[-181.4,2.94,-98.65],63],
 [.49,[-183.25,2.10,-95.40],63],
 [.67,[-187.9,3.64,-105.7],63],
 [.86,[-177.7,6.66,-108.25],64],
 [1,[-177.35,8.0,-108.5],65],
]);
const curve=new T.CatmullRomCurve3(junctionApproachPoints.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
curve.arcLengthDivisions=384;
export const junctionApproachLength=curve.getLength();
const clamp=T.MathUtils.clamp,blend=T.MathUtils.lerp;

export function junctionPosition(unit,offset=0){
 const t=clamp(unit,0,1),place=curve.getPointAt(t);
 if(offset){const tangent=curve.getTangentAt(t);place.x-=tangent.z*offset;place.z+=tangent.x*offset;}
 return [place.x,place.z];
}

export function planWestJunctionWalk(floorY){
 if(typeof floorY!=='function')throw new TypeError('The existing West floor sampler is required');
 // Keep camera motion on one contiguous route; smooth only the eye,
 // never the sampled roadway or authored collision.
 const n=Math.ceil(junctionApproachLength/.22),roof=[];
 let low=Infinity,high=-Infinity,nearStep=0;
 for(let i=0;i<=n;i++){
  const [x,z]=junctionPosition(i/n),y=floorY(x,z);
  if(!Number.isFinite(y))throw Error('Missing floor along Junction approach at '+[x,z].map(q=>q.toFixed(2)));
  if(i)nearStep=Math.max(nearStep,Math.abs(y-roof[i-1]));
  low=Math.min(low,y);high=Math.max(high,y);roof.push(y);
 }
 if(nearStep>.21)throw Error('Unwalkable rise on the camera route: '+nearStep.toFixed(3));
 const floorAt=i=>roof[clamp(i,0,n)];
 const eyeHeight=i=>(floorAt(i-2)+4*floorAt(i-1)+6*floorAt(i)+4*floorAt(i+1)+floorAt(i+2))/16;
 const m=guide.at(-1)[0];
 const view=t=>{
  if(!Number.isFinite(t))throw new TypeError('Finite normalized time required');
  t=clamp(t,0,m);
  const [x,z]=junctionPosition(t),s=t*n,index=Math.floor(s),y=blend(eyeHeight(index),eyeHeight(index+1),s-index);
  const k=Math.max(0,guide.findIndex(g=>g[0]>=t)-1),a=guide[k],b=guide[k+1];
  const u=(t-a[0])/(b[0]-a[0]),w=u*u*(3-2*u);
  return {eye:[x,y+1.69+.012*Math.sin(t*Math.PI*36),z],
   aim:a[1].map((v,i)=>blend(v,b[1][i],w)),fov:blend(a[2],b[2],w)};
 };
 return {view,receipt:{mode:'continuous staged eye-height camera, not a player-physics test',length:+junctionApproachLength.toFixed(2),
  nativeFloorSamples:roof.length,lowestFloor:+low.toFixed(3),highestFloor:+high.toFixed(3),
  largestNativeStep:+nearStep.toFixed(3),eyeHeight:1.69,chapterCount:guide.length}};
}
