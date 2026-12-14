import * as T from 'three';

// Native triangle probe with a conservative XZ broad phase. No new
// collision shape and no approximation of the donor's signed terrain.
export function makeEastTerrainProbe(mesh,min,limit=5){
 const geo=mesh?.geometry,p=geo?.attributes.position,index=geo?.index;
 if(!p||!index||!mesh.material||Array.isArray(mesh.material)||!min||min.length!==4)throw Error('Adapted terrain requires one indexed donor and XZ bounds');
 mesh.updateWorldMatrix(true,false);
 const xyz=new Map(),bins=new Map(),key=(x,z)=>x+':'+z;
 const at=i=>{
  if(!xyz.has(i))xyz.set(i,new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld));
  return xyz.get(i);
 };
 for(let i=0;i<index.count;i+=3){
  const p=at(index.getX(i)),q=at(index.getX(i+1)),r=at(index.getX(i+2)),
   a=Math.min(p.x,q.x,r.x)-1e-7,b=Math.max(p.x,q.x,r.x)+1e-7,c=Math.min(p.z,q.z,r.z)-1e-7,d=Math.max(p.z,q.z,r.z)+1e-7;
  if(a>min[1]||b<min[0]||c>min[3]||d<min[2])continue;
  for(let x=Math.floor(a/limit);x<=Math.floor(b/limit);x++)for(let z=Math.floor(c/limit);z<=Math.floor(d/limit);z++){
   const k=key(x,z);if(!bins.has(k))bins.set(k,[]);bins.get(k).push([p,q,r]);
  }
 }
 const neg=new T.Vector3(0,-1,0),ray=new T.Ray(new T.Vector3(0,9,0),neg),out=new T.Vector3(),side=mesh.material.side;
 return (x,z,top=9,far=15)=>{
  if(mesh.geometry!==geo)throw Error('East native profile changed after the terrain probe was built');
  if(x<min[0]||x>min[1]||z<min[2]||z>min[3])throw RangeError('Terrain sample outside signed local bounds');
  ray.origin.set(x,top,z);
  let near=-Infinity;
  for(const [a,b,c] of bins.get(key(Math.floor(x/limit),Math.floor(z/limit)))??[]){
   const hit=side===T.BackSide?ray.intersectTriangle(c,b,a,true,out):ray.intersectTriangle(a,b,c,side===T.FrontSide,out);
   if(hit&&top-hit.y<=far&&near<hit.y)near=hit.y;
  }
  return Number.isFinite(near)?near:null;
 };
}
