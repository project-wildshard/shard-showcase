import * as T from 'three';
const fits=new Map();

// Find the visible eye opening against the same high-detail face and
// cornea as the eye shader. Each lash root follows three face vertices,
// so blink and preset shape move the lashes without separate offsets.
export function bindLashes(parent, surface, dye, eyeX, eyeY, key){
 const positions=surface.getAttribute('position');
 const P=[new T.Vector3(),new T.Vector3(),new T.Vector3()],root=new T.Vector3();
 let fitted=fits.get(key);
 if(!fitted){
 const binds=[],sizes=[],colors=[],indices=[];
 const target=new T.Mesh(surface,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const ray=new T.Raycaster(),direction=new T.Vector3(0,0,-1),origin=new T.Vector3();
 const ry=.01160,rx=.01382,rz=.01349;
 const seed=n=>{const x=Math.sin(n*167.16+.51)*43758.551;return x-Math.floor(x);};
 const behind=(x,y,dx)=>{
  ray.set(origin.set(x,y,.15),direction);
  const hit=ray.intersectObject(target,false)[0];
  const sphere=.05845+rz*Math.sqrt(Math.max(0,1-(dx/rx)**2-((y-eyeY)/ry)**2));
  return {hit,visible:!hit||hit.point.z<sphere};
 };
 for(const sign of [-1,1])for(let i=0;i<29;i++){
  const u=(i+.45+.40*seed(i+43))/29,dx=sign*((u-.47)*.020);
  const x=sign*eyeX+dx;
  let y0,prev,point;
  for(let j=0;j<=25;j++){
   const y=eyeY-.001+j*.00042;
   const vis=behind(x,y,dx);
   if(vis.visible)y0=y;
   if(y0!==undefined&&!vis.visible&&vis.hit){point=vis.hit;prev=y;break;}
  }
  if(!point||prev-y0>.00046)continue;
  let l=y0,h=prev;
  for(let j=0;j<6;j++){
   const mid=.5*(l+h),v=behind(x,mid,dx);
   if(!v.visible&&v.hit){h=mid;point=v.hit;}else l=mid;
  }
  const tri=[point.face.a,point.face.b,point.face.c];
  tri.forEach((id,k)=>P[k].fromBufferAttribute(positions,id));
  const w=T.Triangle.getBarycoord(point.point,...P,new T.Vector3());
  if(!w)continue;
  binds.push({tri,w,side:sign,u,
   length:(.00105+.00135*seed(i+38))*(.60+.40*u),
   width:.000074+.000049*seed(i+29)});
  const base=sizes.length/3,tone=.58+.33*seed(i+41);
  for(let j=0;j<6;j++){sizes.push(0,0,0);colors.push(tone,tone,tone);}
  for(let j=0;j<4;j+=2)indices.push(base+j,base+j+1,base+j+2,base+j+1,base+j+3,base+j+2);
 }
 target.material.dispose();
 fitted={binds,sizes,colors,indices};fits.set(key,fitted);
 }
 const {binds,sizes,colors,indices}=fitted;
 if(!binds.length)return;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(sizes,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(indices);
 const m=dye.clone();m.vertexColors=true;m.roughness=.76;
 const mesh=new T.Mesh(g,m);mesh.name='upper-lash-groom';mesh.frustumCulled=false;parent.add(mesh);
 const coords=g.getAttribute('position');
 const render=()=>{
  for(let k=0;k<binds.length;k++){
   const {tri,w,side,u,length,width}=binds[k];
   tri.forEach((id,j)=>P[j].fromBufferAttribute(positions,id));
   root.copy(P[0]).multiplyScalar(w.x).addScaledVector(P[1],w.y).addScaledVector(P[2],w.z);
   for(let j=0;j<3;j++){
    const t=j*.5,x=root.x+side*length*t*(.10+.54*u),y=root.y-length*(.20*t-.32*t*t),z=root.z+.00020+length*t*(1-.27*t),r=width*(1-.94*t);
    coords.setXYZ(k*6+j*2,x-r,y,z);coords.setXYZ(k*6+j*2+1,x+r,y,z);
   }
  }
  coords.needsUpdate=true;g.computeVertexNormals();
 };
 render();
 return render;
}
