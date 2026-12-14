import * as T from 'three';

const lead=[[-130.27,.21],[-124.90,.21],[-110.7,.28],[-96.8,.42],[-82.4,.37],[-68.3,.32],[-53.1,.50],[-44.8,.68]];
const alternate=[[-40.3,1.17],[-38.0,3.88],[-36.15,5.0],[-32.55,5.08],[-28.9,3.92]];
const finish=[-25.5,.35];
const V=(x,y,z)=>new T.Vector3(x,y,z);
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=T.MathUtils.lerp;
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const floorOffsets=[-.82,-.43,0,.43,.82];

// A continuous eye-height tour starts in the signed West Gate lane. The final
// weave is chosen against original ground and mesh, never by erasing a collider.
// Camera order is independent of which admissible side of the plinth is open.
export function planWestToShardbreakPrologue(scene,floorY,civicEast){
 const seam=civicEast?.shot(0);
 if(!seam||Math.hypot(seam.eye[0]-finish[0],seam.eye[2]-finish[1])>.02||civicEast.receipt.totalCameraMeters<120)
  throw Error('Expected the exact Civic Square to Shardbreak tour');
 if(typeof floorY!=='function')throw Error('Original West Town ground sampler required');
 scene.updateMatrixWorld(true);
 const solids=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry||o.material?.transparent||/leaf| grass|foliage|shadow card/i.test(o.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(box.max.x>=-132&&box.min.x<=-24&&box.max.z>=-9&&box.min.z<=9&&box.max.y>=.31&&box.min.y<=2.2)solids.push([o,box]);
 });
 const versionedAlternatives=[];
 for(const z of [5.25,5.8,6.45,7.2])for(const sign of [1,-1]){
  versionedAlternatives.push({name:(sign>0?'positive':'negative')+' '+z,
   bend:[...alternate.slice(0,1),[-38.75,sign*z*.72],[-35.7,sign*z],[-31.93,sign*z],[-28.75,sign*z*.70]]});
 }
 const bad=[];
 const ray=new T.Raycaster();
 let checked;
 for(const {name,bend} of versionedAlternatives){
  const coords=[...lead,...bend,finish],curve=new T.CatmullRomCurve3(coords.map(([x,z])=>V(x,0,z)),false,'centripetal');
  const meters=curve.getLength(),steps=Math.ceil(meters/.23),center=[],state={samples:0,rays:0,maxStep:0};
  const blocked=(p,q)=>{
   const lo=p.clone().min(q),hi=p.clone().max(q),len=p.distanceTo(q);
   ray.far=len;state.rays++;
   ray.set(p,q.clone().sub(p).normalize());
   for(const [m,b] of solids){
    if(b.min.x>hi.x||b.max.x<lo.x||b.min.y>hi.y||b.max.y<lo.y||b.min.z>hi.z||b.max.z<lo.z)continue;
    if(ray.intersectObject(m,false).some(hit=>hit.distance>.0005&&hit.distance<len-.0005))return m.name||'unnamed native solid';
   }
  };
  let rejected;
  for(const off of floorOffsets){
   let prev;
   for(let i=0;i<=steps;i++){
    const f=i/steps,p=curve.getPointAt(f),d=curve.getTangentAt(f),x=p.x-off*d.z,z=p.z+off*d.x,y=floorY(x,z);
    if(y===null||!Number.isFinite(y)||y<-.12||y>.62){rejected='no original ground @ '+[x,z].map(v=>v.toFixed(2));break;}
    state.samples++; if(!off)center.push(y);
    if(prev){
     state.maxStep=Math.max(Math.abs(y-prev.y),state.maxStep);
     for(const h of [.36,1.0,1.64]){
      const p=V(prev.x,prev.y+h,prev.z),q=V(x,y+h,z);
      const reason=blocked(p,q)||blocked(q,p);
      if(reason){rejected=reason+' @ '+[x,z,h].map(v=>v.toFixed(2));break;}
     }
    }
    if(rejected)break;
    prev={x,y,z};
   }
   if(rejected)break;
  }
  if(rejected||state.maxStep>.31){bad.push(name+': '+(rejected??'grade step'));continue;}
  checked={curve,meters,steps,center,state,name};break;
 }
 if(!checked)throw Error('Could not fit original Beacon Dial bypass: '+bad.join(' | '));
 const {curve,meters,steps,center,state,name}=checked,total=meters+civicEast.receipt.totalCameraMeters;
 if(Math.abs(center.at(-1)+1.73-seam.eye[1])>.03)throw Error('West Town ground does not align with the existing Civic tour');
 function shot(fraction){
  const span=clamp(Number(fraction))*total;
  if(span>=meters)return civicEast.shot((span-meters)/civicEast.receipt.totalCameraMeters);
  const u=span/meters,p=curve.getPointAt(u),v=u*steps,i=Math.floor(v),y=mix(center[i],center[Math.min(i+1,steps)],v-i);
  const tangent=curve.getPointAt(clamp((span+12.8)/meters));
  const aim=[tangent.x,p.x<-53?3.7:3.9,tangent.z];
  const hinge=smooth((span-(meters-12))/12);
  for(let i=0;i<3;i++)aim[i]=mix(aim[i],seam.aim[i],hinge);
  let chapter='West Gate and trader road';
  if(p.x> -91)chapter='Guild Street beneath the awnings';
  if(p.x> -52)chapter='Around the Beacon Dial';
  return {eye:[p.x,y+1.73,p.z],aim,fov:mix(64,seam.fov,hinge),chapter};
 }
 return {shot,receipt:{westTownMeters:+meters.toFixed(2),totalTourMeters:+total.toFixed(2),signedFloorSamples:state.samples,
  signedClearanceRays:state.rays,maxOriginalGradeStep:+state.maxStep.toFixed(3),beaconBypass:name,
  originalWestStart:lead[0],originalCivicJunction:finish,scenicCameraOnly:true,collidersChanged:0}};
}
