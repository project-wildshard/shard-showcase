import * as T from 'three';

/**
 * Same ordered original GLB floor triangles as the legacy raycast.
 * The grid rejects only object bounds the vertical ray cannot meet.
 */
export function makeNativeFloorGrid(originalMeshes,{cell=8,top=.63,far=1.0}={}){
 if(!Array.isArray(originalMeshes)||!originalMeshes.length||cell<=0||!Number.isFinite(top)||!Number.isFinite(far))
  throw TypeError('Expected static source ground meshes and signed ray limits');
 const grid=new Map(),margin=.0004,down=new T.Vector3(0,-1,0),head=new T.Vector3(),cast=new T.Raycaster(),list=[];
 const key=(a,b)=>a+':'+b;
 let used=0;
 for(const o of originalMeshes){
  if(!o.isMesh||!o.geometry?.attributes.position)continue;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.isEmpty()||b.min.y>top+margin||b.max.y<top-far-margin)continue;
  const x0=Math.floor((b.min.x-margin)/cell),x1=Math.floor((b.max.x+margin)/cell);
  const z0=Math.floor((b.min.z-margin)/cell),z1=Math.floor((b.max.z+margin)/cell);
  if((x1-x0+1)*(z1-z0+1)>16384)throw Error('Original floor receiver extends outside the static preview grid');
  const row=[o,b];
  for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){
   const k=key(i,j);
   if(!grid.has(k))grid.set(k,[]);
   // Appending in original mesh order retains the legacy tie break.
   grid.get(k).push(row);
  }
  used++;
 }
 let checks=0,candidates=0;
 function floorY(x,z){
  if(!Number.isFinite(x)||!Number.isFinite(z))return null;
  list.length=0;
  for(const [o,b] of grid.get(key(Math.floor(x/cell),Math.floor(z/cell)))??[]){
   if(x>=b.min.x-margin&&x<=b.max.x+margin&&z>=b.min.z-margin&&z<=b.max.z+margin)list.push(o);
  }
  checks++;candidates+=list.length;
  cast.set(head.set(x,top,z),down);cast.far=far;
  return cast.intersectObjects(list,false)[0]?.point.y??null;
 }
 return {floorY,receipt:()=>({originalMeshes:originalMeshes.length,indexedMeshes:used,gridCells:grid.size,queries:checks,
  totalCandidateMeshes:candidates,maxRayHeight:top,maxRayRange:far,replacedTriangles:0})};
}
