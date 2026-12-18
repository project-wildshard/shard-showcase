// Original Bell Courier crossfall. An offset root, one load-bearing free
// fall, and a short tuck. All editable paths are in neutral head metres.
// No third-party character geometry, image, or hairstyle is embedded.
import * as T from 'three';
import {sculptCrown,continuousCrossfall} from './liora-crown-flow.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),mix=T.MathUtils.lerp,S=T.MathUtils.smoothstep,TAU=Math.PI*2;
const wrap=x=>(x%1+1)%1;
const wave=(x,y)=>.64*Math.sin(x*TAU*3.1+y)+.36*Math.sin(x*TAU*6.7-y*2.2);
function capSample(cap){
 const P=cap.attributes.position,N=cap.attributes.normal;
 const work=V(),q=V(),a0=V(),b0=V();
 return (u,v,lift=0)=>{
  const a=64*wrap(u),b=40*Math.min(.9999,Math.max(0,v)),i=65*Math.floor(b)+Math.floor(a);
  const get=(at,result)=>result.fromBufferAttribute(at,i).lerp(work.fromBufferAttribute(at,i+1),a%1)
   .lerp(q.fromBufferAttribute(at,i+65).lerp(work.fromBufferAttribute(at,i+66),a%1),b%1);
  return get(P,a0).clone().addScaledVector(get(N,b0).normalize(),lift);
 };
}
function capCloth(cap){
 const d=cap.clone(),src=d.attributes.uv,flow=new Float32Array(src.count*2);
 const p=d.attributes.position,n=d.attributes.normal;
 for(let i=0;i<src.count;i++){
  const u=src.getX(i),v=src.getY(i),a=TAU*u,off=Math.atan2(Math.sin(a+.25),Math.cos(a+.25));
  // Follow the oblique part on the surface without stripe banding. The
  // shallow groove is formed in the crown, tapering to the untouched rim.
  const part=Math.exp(-(((off-.21*Math.sin(v*2.2))/.096)**2));
  const bend=.0028*Math.sin(Math.PI*v)*part;
  p.setXYZ(i,p.getX(i)-bend*n.getX(i),p.getY(i)-bend*n.getY(i),p.getZ(i)-bend*n.getZ(i));
  flow[2*i]=u+.016*Math.sin(a+v*2.8)*Math.sin(Math.PI*v)+.010*Math.sin(2*a-v*2.53);
  flow[2*i+1]=v;
 }
 // The ray-fit samples follow cranial detail, so relax its tessellation
 // at the upper shell only. Keep the authored lower hairline pinned.
 for(let pass=0;pass<3;pass++){
  const old=Float32Array.from(p.array),q=V(),r=V();
  for(let j=1;j<=39;j++)for(let i=0;i<=64;i++){
   const k=j*65+i,a=j*65+(i+63)%64,b=j*65+(i+1)%64;
   q.fromArray(old,a*3).add(r.fromArray(old,b*3)).add(r.fromArray(old,(k+65)*3)).add(r.fromArray(old,(k-65)*3)).multiplyScalar(.25);
   r.fromArray(old,k*3).lerp(q,.44*S(j/40,.075,.35));p.setXYZ(k,r.x,r.y,r.z);
  }
 }
 d.setAttribute('uv',new T.BufferAttribute(flow,2));d.computeVertexNormals();
 const k=V(),l=V(),m=d.attributes.normal;
 for(let j=0;j<=40;j++){const i=j*65;k.fromBufferAttribute(m,i).add(l.fromBufferAttribute(m,i+64)).normalize();m.setXYZ(i,k.x,k.y,k.z);m.setXYZ(i+64,k.x,k.y,k.z);}
 return d;
}
function material(isCap){
 const mat=new T.MeshPhysicalMaterial({color:0x312524,roughness:isCap?.60:.68,side:T.DoubleSide,ior:1.45,specularIntensity:isCap?.23:.125,sheen:isCap?.17:.10,sheenColor:0x74594b,sheenRoughness:.56,anisotropy:.24,anisotropyRotation:Math.PI*.5,envMapIntensity:.4});
 if(isCap){mat.alphaToCoverage=true;mat.alphaTest=.20;}
 mat.customProgramCacheKey=()=>`liora-crossfall-v49853-${isCap}`;
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 silk;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsilk=uv;');
  sh.fragmentShader='varying vec2 silk;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float x=silk.x, y=silk.y;
   float p=x*${isCap?'241.':'151.'}+1.17*sin(3.2*x+5.21*y)+.59*sin(27.9*x-4.1*y);
   float comb=.5+.5*cos(6.283185*p);
   float aa=1.-smoothstep(.19,.77,fwidth(p));
   float soft=sin(6.283185*(x*23.5+.24*sin(28.9*x+4.0*y)));
   float locks=sin(6.283185*(x*8.5+.29*sin(12.4*x+2.1*y)));
   float sweep=sin(6.283185*(x*67.8+1.6*sin(15.1*x+y*4.9)));
   diffuseColor.rgb*=(.88+.15*mix(.5,comb,aa)+.055*soft+.045*locks+.027*sweep)*vec3(1.04,1.,.97);
   ${isCap?`float root=.015+.0026*sin(122.*x+.54*sin(193.*x))+.002*sin(281.*x)+.005*mix(.5,comb,aa);
   diffuseColor.a*=smoothstep(root-.010,root+.015,y);
   diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,.22,y));`:''}
  `);
 };
 return mat;
}
// Every strip starts tangent to the measured skull, never on a free-floating
// plane. The same station order survives in the UV and animation arrays.
function authoredPatch(group,mat,name,nx,ny,build,strandScale,frames){
 const xyz=[],uv=[],idx=[],drag=[];
 for(let i=0;i<=nx;i++){
  const u=i/nx,f=build(u);
  for(let j=0;j<=ny;j++){
   const t=j/ny,p=f.at(t);
   xyz.push(p.x,p.y,p.z);uv.push(u*strandScale,t);drag.push(f.drag(t),u);
   if(i&&j){const k=i*(ny+1)+j;idx.push(k-ny-2,k-1,k-ny-1,k-1,k,k-ny-1);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
 const sealed=name==='continuous closed shoulder fall';
 const normals=()=>{g.computeVertexNormals();if(sealed){const a=V(),b=V(),n=g.attributes.normal,k=nx*(ny+1);for(let j=0;j<=ny;j++){a.fromBufferAttribute(n,j).add(b.fromBufferAttribute(n,k+j)).normalize();n.setXYZ(j,a.x,a.y,a.z);n.setXYZ(k+j,a.x,a.y,a.z);}}};
 normals();const mesh=new T.Mesh(g,mat);mesh.name=name;group.add(mesh);
 frames.push({g,normals,sealed,xyz:Float32Array.from(xyz),drag:Float32Array.from(drag),animated:drag.some((v,i)=>i%2===0&&v!==0)});mesh.frustumCulled=false;
 return mesh;
}
export function addLioraCrossfall(parent,cap,crownFlow=false){
 const group=new T.Group();group.name='Liora crossfall';parent.add(group);
 const fitted=capCloth(cap),study=crownFlow?sculptCrown(fitted):null,at=study?.locate??capSample(fitted),scalp=new T.Mesh(study?.g??fitted,material(true));scalp.name='swept fitted crown';group.add(scalp);
 const mat=material(false),frames=[];
 // Main fan travels from crown to rear-left; the other temple remains
 // behind the ear. Hang behind the shoulder-blade plane, not through the
 // collar. A shallower second surface gives volume to the one free fall.
 if(crownFlow)authoredPatch(group,mat,'continuous closed shoulder fall',92,78,u=>continuousCrossfall(at,u),1.43,frames);
 else for(const under of [true,false]){
  authoredPatch(group,mat,under?'tapered underfall':'single shoulder fall',58,61,u=>{
   const edge=.435+.317*u;
   const endIndex=S(u,.04,.9),section=Math.sin(Math.PI*u)**.84;
   const strandAt=t=>at(edge-.011*(1-t)*section,.16*(1-t),(under?.00045:.00125)+(under?.00015:.0013)*section*Math.sin(Math.PI*t));
   const back=strandAt(1),prev=strandAt(.66),dir=back.clone().sub(prev).normalize();
   const length=.242+.112*section+.053*endIndex-.0105*wave(u,.8);
   const spread=mix(-.080,-.151,u),k=-.117-.028*section;
   const rootToGravity=back.clone().addScaledVector(dir,.024);
   rootToGravity.z=Math.min(rootToGravity.z,back.z-.0065,-.065-.015*section);
   rootToGravity.y=Math.min(rootToGravity.y,back.y-.018);
   const mid=V(mix(back.x,spread,.39),back.y-.112,Math.min(k+(under?.009:0),back.z-.008));
   const low=V(spread,back.y-length*.77,k-.019+.009*Math.cos(u*3.4)+(under?.013:0));
   const tip=V(spread-.014+.027*u,back.y-length*(under?.905:1),k-.006-.013*u+(under?.016:0));
   const fall=new T.CatmullRomCurve3([prev,back,rootToGravity,mid,low,tip],false,'centripetal');
   return {at(t){
    if(t<=.28&&!under)return strandAt(t/.28);
    const q=under?mix(.47,1,t):S(t,.28,1),p=fall.getPoint(.2+.8*(under?q:((t-.28)/.72)));
    p.z+=.0012*wave(u,2.2*t)*section*Math.sin(Math.PI*q);
    return p;
   },drag:t=>S(t,.49,1)**1.64};
  },1.29+(under?.21:0),frames);
 }
 // Side part and leading veil: one broad shallow scalp-hugging sweep,
 // then a progressively shorter curve beside the eye, leaving the jaw.
 authoredPatch(group,mat,'rooted diagonal face sweep',36,48,u=>{
  const root=-.014-.029*u,rim=-.111-.109*u;
  const strandAt=t=>at(mix(root,rim,S(t,0,1)),mix(.76+.13*u,.072-.060*u,t),.00085+.00325*Math.sin(Math.PI*t)**1.75*Math.sin(Math.PI*u)**.78);
  const p=strandAt(1),prior=strandAt(.91),sign=Math.sin(Math.PI*u);
  const E=V(-.070-.004*u,p.y-(.022+.061*sign+.015*u),-.001-.008*u);
  const F=p.clone().add(V(-(.004+.005*sign),-(.013+.025*sign),-(.001+.007*u)));
  const fall=new T.CatmullRomCurve3([prior,p,F,E],false,'centripetal');
  return {at:t=>t<=.63?strandAt(t/.63):fall.getPoint(1/3+(2/3)*(t-.63)/.37),drag:t=>.32*S(t,.73,1)};
 },.90,frames);
 // Opposite temple is flat to the head and terminates above the earlobe.
 authoredPatch(group,mat,'clean temple tuck',23,32,u=>{
  const root=.020+.080*u,tip=.279+.072*u;
  return {at:t=>at(mix(root,tip,S(t,0,1)),mix(.71+.17*u,.026+.084*Math.sin(Math.PI*u),t),.0007+.0021*Math.sin(Math.PI*t)*Math.sin(Math.PI*u)),
   drag:()=>0};
 },.83,frames);
 parent.userData.fitGroom=(phase,walk)=>{
  const swing=(walk?.0075:.0025)*Math.sin(phase*.92-.45),lag=Math.sin(phase*1.16-1.05)*(walk?.006:.00185);
  for(const {g,normals,sealed,xyz,drag,animated} of frames){
   if(!animated)continue;
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++){
    const d=drag[i*2],u=drag[i*2+1],k=i*3;if(!d)continue;
    const weight=d*(.88+.15*Math.cos((sealed?TAU:6)*u));
    p.setXYZ(i,xyz[k]+weight*swing,xyz[k+1]+weight*(.0018*Math.sin(phase*.85-(sealed?Math.cos(TAU*u):u)*1.95)),xyz[k+2]+weight*lag);
   }
   p.needsUpdate=true;normals();
  }
 };
 return group;
}
