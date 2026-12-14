import * as T from "three";
// A player-controlled local review. Input moves in world space and is checked
// against the original floor, not projected onto the rail. The verified rail
// supplies only a center corridor; view and pace stay under player control.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function rangeFootpathExperience(reveal,floorY,isBlocked){
 if(!reveal?.receipt?.cameraOnly||reveal.receipt.meters<115||typeof isBlocked!=='function')throw Error('Known view and native occupancy query required');
 const trail=Array.from({length:483},(_,i)=>reveal.frame(i/482).eye);
 for(let i=1;i<trail.length;i++)if(trail[i][2]<=trail[i-1][2])throw Error('A first-person review needs a forward-facing pass');
 function center(z){
  if(z<trail[0][2]-.08||z>trail.at(-1)[2]+.08)return null;
  let a=0,b=trail.length-1;
  while(b-a>1){const m=(a+b)>>1;if(z>=trail[m][2])a=m;else b=m;}
  const s=trail[a],t=trail[b],v=clamp((z-s[2])/(t[2]-s[2]),0,1);
  return s[0]+v*(t[0]-s[0]);
 }
 function surface(x,z){
  const c=center(z);
  if(c===null)return null;
  const width=(z>56.25&&z<67.8)?1.13:(z<42.2?1.02:1.57);
  if(Math.abs(x-c)>width)return null;
  const y=floorY(x,z);
  if(!Number.isFinite(y)||y<-.25||y>1.08)return null;
  for(const [dx,dz] of [[0,0],[-.19,0],[.19,0],[0,.19],[0,-.19]]){
   const p=x+dx,q=z+dz,s=floorY(p,q);
   if(!Number.isFinite(s)||Math.abs(s-y)>.25||isBlocked(p,q,s))return null;
  }
  return y;
 }
 const [x,,z]=trail[0],y=surface(x,z);
 if(y===null)throw Error('Original Watercourt footpath entrance is blocked');
 let samples=0;
 for(let i=0;i<trail.length;i+=4){
  const [x,,z]=trail[i];
  if(surface(x,z)===null)throw Error('Player footprint fails on native Range ground '+[x,z].map(p=>p.toFixed(2)));
  samples++;
 }
 return {origin:{x,z,y,yaw:.05,pitch:0},surface,adaptiveTime:true,renderOnlyWhenMoved:true,
  label:'Walk from Watercourt to the Range',controlsLabel:'Watercourt Range controls',
  progress({z}){return z<55?'Watercourt quay':z<69?'Range Gate':z<108?'The wooded road':'South Range overlook';},
  receipt:{nativeFloorAndOccupiedSpaceChecked:true,verifiedPlayerFootprintSamples:samples,centerRailOnlyForBoundary:true,
   sceneCollidersUnedited:true,notPublicGame:true}};
}

export function findRangeFootpathOccupancy(scene,base){
 scene.updateMatrixWorld(true);
 const ground=base.getObjectByName('WIP_precinct_ground'),objects=[],down=new T.Vector3(0,-1,0);
 const relevant=/building|rebuilt block|door|wall|seat|bench|post|fence|born(e|ing)|pier|gate|solid|pillar|trunk|roadside|threshold|pool|planter|stone|sett|flag/i;
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===ground||o.isInstancedMesh||!relevant.test(o.name+' '+o.parent?.name+' '+o.material?.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),sz=b.getSize(new T.Vector3());
  if(b.max.y<.26||b.min.y>2.31||b.max.x< -54||b.min.x> -32||b.max.z<33.7||b.min.z>149.4||sz.x>130||sz.z>155)return;
  objects.push({o,b});
 });
 if(objects.length<4)throw Error('No original Range occupancy meshes located');
 const groups=new Map(),cell=3;
 for(const v of objects){
  const {b}=v;
  for(let x=Math.floor(Math.max(-55,b.min.x)/cell);x<=Math.floor(Math.min(-31,b.max.x)/cell);x++)
   for(let z=Math.floor(Math.max(32,b.min.z)/cell);z<=Math.floor(Math.min(150,b.max.z)/cell);z++){
    const k=x+':'+z;
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(v);
   }
 }
 const ray=new T.Raycaster(new T.Vector3(),down),memo=new Map();
 return (x,z,y)=>{
  // Identical float inputs only. Do not quantize blocks across a doorway.
  const key=[x,z,y].join('/');
  if(memo.has(key))return memo.get(key);
  const q=groups.get(Math.floor(x/cell)+':'+Math.floor(z/cell))??[];
  const choices=q.filter(({b})=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z&&b.max.y>y+.24&&b.min.y<y+2.08).map(v=>v.o);
  const occupied=choices.some(o=>{
   ray.ray.origin.set(x,y+2.07,z);ray.far=1.83;
   return ray.intersectObject(o,false).some(h=>h.point.y>y+.28&&h.point.y<y+2.08);
  });
  if(memo.size>=18000)memo.clear();
  memo.set(key,occupied);return occupied;
 };
}
