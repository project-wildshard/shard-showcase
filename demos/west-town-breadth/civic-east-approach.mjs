import * as T from 'three';
const line=new T.CatmullRomCurve3([[-25.5,.35],[-16.3,.12],[-8.6,.1],[-2.9,.72],[2.95,1.14],[7.78,1.35]].map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
const V=(...p)=>new T.Vector3(...p);
const mix=T.MathUtils.lerp, clamp=T.MathUtils.clamp;
// This prologue joins two art cameras without changing either floor or gameplay.
export function planCivicEastApproach(scene,westFloor,eastFloor,eastRail){
 const finish=eastRail?.shot(0);
 if(!finish||typeof westFloor!=='function'||typeof eastFloor!=='function'||Math.abs(finish.eye[0]-7.78)>.01||Math.abs(finish.eye[2]-1.35)>.01)
  throw Error('Expected the existing Shardbreak prologue junction');
 const len=line.getLength(),old=eastRail.receipt.routeMeters,steps=Math.ceil(len/.22),g=[],nodes=[],objects=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x>8.9||b.max.x< -26.5||b.max.z< -1.2||b.min.z>2.7||b.max.y<.31||b.min.y>2.25)return;
  objects.push([o,b]);
 });
 const ray=new T.Raycaster();
 let nFloor=0,nRays=0,maxStep=0,seamGap=0;
 for(const off of [-.86,-.43,0,.43,.86]){
  let prev;
  for(let i=0;i<=steps;i++){
   const t=i/steps,pt=line.getPointAt(t),d=line.getTangentAt(t),x=pt.x-d.z*off,z=pt.z+d.x*off;
   const west=x<=3.55?westFloor(x,z):null,east=x>=2.85?eastFloor(x,z):null;
   const ok=h=>Number.isFinite(h)&&h>=-.09&&h<=.45;
   if(ok(west)&&ok(east))seamGap=Math.max(seamGap,Math.abs(west-east));
   const y=x>=3.02?(ok(east)?east:west):(ok(west)?west:east);
   if(!ok(y))throw Error('Missing original civic-to-east walking support at '+[x,z].map(n=>n.toFixed(3)));
   nFloor++;
   if(off===0){g.push(y);nodes.push([x,z]);}
   if(prev){
    maxStep=Math.max(maxStep,Math.abs(y-prev[1]));
    for(const k of [.36,1.0,1.68]){
     const a=V(prev[0],prev[1]+k,prev[2]),b=V(x,y+k,z),min=a.clone().min(b),max=a.clone().max(b);
     const nearby=objects.filter(([,q])=>q.min.x<=max.x&&q.max.x>=min.x&&q.min.y<=max.y&&q.max.y>=min.y&&q.min.z<=max.z&&q.max.z>=min.z).map(([o])=>o);
     ray.far=a.distanceTo(b);
     for(const [p,q] of [[a,b],[b,a]]){
      ray.set(p,q.clone().sub(p).normalize());nRays++;
      const hit=ray.intersectObjects(nearby,false)[0];
      if(hit&&!/leaf|grass|fern/i.test(hit.object.name))throw Error('Original East Gate has an obstacle in the review route: '+hit.object.name+' at '+[x,y,z,k]);
     }
    }
   }
   prev=[x,y,z];
  }
 }
 if(maxStep>.27||seamGap>.26||Math.abs(g.at(-1)+1.73-finish.eye[1])>.03)throw Error('Civic and East source grades do not join');
 function shot(t){
  const s=clamp(Number(t),0,1)*(len+old);
  if(s>=len)return eastRail.shot((s-len)/old);
  const u=s/len,v=u*steps,i=Math.floor(v),y=mix(g[i],g[Math.min(i+1,steps)],v-i),p=line.getPointAt(u);
  const ease=u*u*(3-2*u),aim0=[12.8,6.2,1.8];
  return {eye:[p.x,y+1.73,p.z],aim:aim0.map((c,n)=>mix(c,finish.aim[n],ease)),fov:mix(63,finish.fov,ease),chapter:u<.48?'Leaving Civic Square':'Through the East Gate'};
 }
 return {shot,receipt:{nativePrologueMeters:+len.toFixed(2),totalCameraMeters:+(len+old).toFixed(2),floorSamples:nFloor,
  clearanceRays:nRays,nativeSeamDifference:+seamGap.toFixed(4),largestGradeStep:+maxStep.toFixed(4),retainedEastRail:old,
  scenicCameraOnly:true,geometryAndCollidersChanged:false}};
}
