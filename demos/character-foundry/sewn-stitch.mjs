import * as T from 'three';

// Place stitches by length along the cut edge, not by UV interval.
// Each line is submitted as one geometry. This keeps close-up detail
// available without putting dozens of mesh objects onto each outfit.
export function stitchGeometry(points,{pitch=.008,length=.003,width=.00072,lift=.0013}={}){
 if(points.length<2)return new T.BufferGeometry();
 const arc=[0],p=points.map(a=>new T.Vector3(...a));
 for(let i=1;i<p.length;i++)arc[i]=arc[i-1]+p[i].distanceTo(p[i-1]);
 const end=arc.at(-1),xyz=[],indices=[],forward=new T.Vector3(0,0,1);
 const point=(dist)=>{
  let i=Math.max(1,arc.findIndex(v=>v>=dist));
  if(dist>=end)i=p.length-1;
  const span=Math.max(.00001,arc[i]-arc[i-1]);
  return p[i-1].clone().lerp(p[i],T.MathUtils.clamp((dist-arc[i-1])/span,0,1));
 };
 for(let i=0;i<Math.floor(end/pitch);i++){
  const s=(i+.49)*pitch,e=length*(1+.09*Math.sin(i*1.85));
  if(s-e*.5<=0||s+e*.5>=end)continue;
  const a=point(s-e*.5),b=point(s+e*.5),mid=a.clone().lerp(b,.5);
  const across=b.clone().sub(a).cross(forward).normalize().multiplyScalar(width);
  a.z+=lift;b.z+=lift;mid.z+=lift+width*.6;
  const k=xyz.length/3;
  for(const q of [a,mid,b]){xyz.push(...q.clone().add(across).toArray(),...q.clone().sub(across).toArray());}
  indices.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4,k+3,k+5,k+4);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setIndex(indices);
 g.computeVertexNormals();return g;
}
export function sew(parent,material,points,options){
 const geometry=stitchGeometry(points,options);
 if(!geometry.index?.count)return;
 const mesh=new T.Mesh(geometry,material);
 mesh.receiveShadow=true;mesh.name='sewn garment stitches';parent.add(mesh);
}
