import * as T from 'three';
const fits=new Map();

// Find the visible eye opening against the same high-detail face and
// cornea as the eye shader. Each lash root follows three face vertices,
// so blink and preset shape move the lashes without separate offsets.
export function bindLashes(parent, surface, dye, eyeX, eyeY, key, eyeFit=[1,1]){
 const sable=key.startsWith('Sable:');
 const heroine=key.startsWith('Liora:');
 const positions=surface.getAttribute('position');
 const P=[new T.Vector3(),new T.Vector3(),new T.Vector3()],root=new T.Vector3();
 let fitted=fits.get(key);
 if(!fitted){
 const binds=[],sizes=[],colors=[],indices=[];
 const target=new T.Mesh(surface,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const ray=new T.Raycaster(),direction=new T.Vector3(0,0,-1),origin=new T.Vector3();
 const scholar=key.startsWith('Aster:'),ry=.01160*(sable?eyeFit[1]:scholar?1.073:heroine?1.15:1),rx=.01382*(sable?eyeFit[0]:scholar?1.066:heroine?1.13:1),rz=.01349;
 const seed=n=>{const x=Math.sin(n*167.16+.51)*43758.551;return x-Math.floor(x);};
 const behind=(x,y,dx)=>{
  ray.set(origin.set(x,y,.15),direction);
  const hit=ray.intersectObject(target,false)[0];
  const sphere=.05845+rz*Math.sqrt(Math.max(0,1-(dx/rx)**2-((y-eyeY)/ry)**2));
  return {hit,visible:!hit||hit.point.z<sphere};
 };
 for(const sign of [-1,1])for(let i=0;i<(sable?56:scholar?46:29);i++){
  const rawU=(i+.45+.40*seed(i+43))/(sable?56:scholar?46:29),u=sable?.085+.875*rawU:rawU,dx=sign*((u-.47)*(sable?.029:scholar?.025:heroine?.029:.020));
  const x=sign*eyeX+dx;
  let y0,prev,point;
  for(let j=0;j<=(sable?45:heroine?34:25);j++){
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
   length:(sable?.00205+.00115*seed(i+38):scholar?.0028+.00135*seed(i+38):(heroine?1.75:1)*(.00105+.00135*seed(i+38)))*(.60+.40*u),
   width:(sable?1.34:heroine?1.67:1)*((scholar?.00015:.000074)+.000049*seed(i+29)),scholar});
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
 const m=dye.clone();if(sable)m.color.setHex(0x443029);m.vertexColors=true;m.roughness=.76;
 const mesh=new T.Mesh(g,m);mesh.name='upper-lash-groom';mesh.frustumCulled=false;parent.add(mesh);
 const coords=g.getAttribute('position');
 let rim;
 if(heroine){
  const ids=[];
  for(let k=1;k<binds.length;k++)if(binds[k].side===binds[k-1].side&&binds[k].u-binds[k-1].u<.12){const j=k*2;ids.push(j-2,j-1,j,j,j-1,j+1);}
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(binds.length*6,3)).setIndex(ids);
  rim=geom.getAttribute('position');const strip=new T.Mesh(geom,new T.MeshBasicMaterial({color:0x352222,side:T.DoubleSide}));
  strip.frustumCulled=false;strip.name='Liora upper lid root';parent.add(strip);
 }
 const render=()=>{
  for(let k=0;k<binds.length;k++){
   const {tri,w,side,u,length,width,scholar}=binds[k];
   tri.forEach((id,j)=>P[j].fromBufferAttribute(positions,id));
   root.copy(P[0]).multiplyScalar(w.x).addScaledVector(P[1],w.y).addScaledVector(P[2],w.z);
   if(rim){const pigment=(.00017+.00062*Math.sin(Math.PI*u)**.65+.00038*u)*Math.min(1,Math.min(u,1-u)*12);
    rim.setXYZ(2*k,root.x,root.y-.00013,root.z+.00030);rim.setXYZ(2*k+1,root.x,root.y+pigment,root.z+.00053);}
   for(let j=0;j<3;j++){
    const t=j*.5,x=root.x+side*length*t*(sable?.29+.83*u:.10+.54*u),y=root.y+length*(sable?.11*t+.65*t*t:scholar?-.05*t+.91*t*t:-.20*t+.32*t*t),z=root.z+(sable?.00026:.00020)+length*t*(1-.27*t),r=width*(1-.94*t);
    coords.setXYZ(k*6+j*2,x-r,y,z);coords.setXYZ(k*6+j*2+1,x+r,y,z);
   }
  }
  if(rim)rim.needsUpdate=true;
  coords.needsUpdate=true;g.computeVertexNormals();
 };
 render();
 return render;
}
