import * as T from 'three';
export function scanTrialVerge(base){
 const ms=[],r=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);base.updateMatrixWorld(true);r.far=3.21;
 base.traverse(o=>{
  if(!o.isMesh)return;const b=new T.Box3().setFromObject(o,true);
  if(b.max.x< -104||b.min.x> -4||b.max.z<181||b.min.z>246||b.min.y>3.1)return;
  ms.push([o,b]);
 });
 return (x,z)=>{
  r.set(p.set(x,3.12,z),down);
  const candidates=ms.filter(([,b])=>b.min.x<=x&&b.max.x>=x&&b.min.z<=z&&b.max.z>=z).map(([o])=>o);
  const h=r.intersectObjects(candidates,false)[0];
  return h?.object.name==='HOVER_|_ground_extension_y_-128_to_-248'&&Math.abs(h.point.y)<.008;
 };
}
