import * as T from 'three';
export function scanNorthPastureGround(base){
 const parts=[],r=new T.Raycaster(),at=new T.Vector3(),down=new T.Vector3(0,-1,0);
 base.updateMatrixWorld(true);
 base.traverse(o=>{
  if(!o.isMesh)return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.max.z< -144||b.min.z> -76||b.max.x< -88||b.min.x> -12||b.min.y>3.1)return;
  parts.push([o,b]);
 });
 r.far=3.13;
 return (x,z)=>{
  const candidates=parts.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z).map(([o])=>o);
  r.set(at.set(x,3.07,z),down);
  const t=r.intersectObjects(candidates,false)[0];
  return t?.object.name==='WIP_precinct_ground'&&Math.abs(t.point.y)<.012;
 };
}
