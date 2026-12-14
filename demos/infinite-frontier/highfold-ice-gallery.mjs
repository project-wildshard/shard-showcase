import * as T from 'three';
import {hash,SEED,groundAtWalk} from './world.mjs';
import {iceGallery,iceWorld,iceBed,iceFloorFor,galleryCurve,galleryRoof,galleryWidth} from './highfold-ice-route.mjs';

const V=(a,b,c)=>new T.Vector3(a,b,c),C=(x)=>new T.Color(x),L=T.MathUtils.lerp;
const pale=[C('#81a9b3'),C('#749da8'),C('#365e77'),C('#507f94'),C('#9ab6bb'),C('#6e9d9f')];
const ice=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.57,metalness:.13,emissive:'#254250',emissiveIntensity:.22});
const floorMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.77,metalness:.04,side:T.DoubleSide});
const frost=new T.MeshPhysicalMaterial({color:'#7eacb9',metalness:.04,roughness:.25,clearcoat:.65,clearcoatRoughness:.16,emissive:'#225166',emissiveIntensity:.26,side:T.DoubleSide});
const metal=new T.MeshStandardMaterial({color:'#6b5644',roughness:.65,metalness:.44});
const lamp=new T.MeshBasicMaterial({color:'#ffcf85'});
const white=new T.MeshBasicMaterial({color:'#c1e7e6'});

function caveShade(mat,isFloor){
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 caveNear;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n caveNear=position;');
  s.fragmentShader=`varying vec3 caveNear;
   float iceH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   float iceN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(iceH(i),iceH(i+vec2(1.,0.)),f.x),mix(iceH(i+vec2(0.,1.)),iceH(i+1.),f.x),f.y);}
   `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   {
    vec3 q=caveNear;vec2 u=vec2(q.z,q.y+.63*q.x);
    float f=iceN(u*vec2(.113,.53)+vec2(.29*q.x,0.)),g=iceN(u*vec2(.31,1.6));
    float px=max(length(dFdx(q)),length(dFdy(q)));
    vec2 ridge=vec2(q.z*.43+.21*q.x,q.y*1.20+.26*q.x);
    float band=1.-abs(2.*iceN(ridge*.65)-1.);
    float vein=pow(max(0.,sin(q.z*3.6+q.y*5.7+q.x*9.7+iceN(u*.62)*9.)),18.);
    float shard=(iceN(ridge*3.1)-.5)*(1.-smoothstep(.036,.235,px));
    float glazed=.73+.37*f+.20*g+.14*shard-.13*band+.12*vein;
    diffuseColor.rgb*=glazed;
    ${isFloor?'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.39,.42),.19*vein);':'diffuseColor.rgb+=vec3(.018,.072,.093)*vein+vec3(.009,.033,.05)*f;'}
    roughnessFactor=clamp(roughnessFactor+.13*band-.13*f,.40,.95);
   }
   `);
 };
 mat.customProgramCacheKey=()=>'highfold-gallery-procedural-'+isFloor;
 return mat;
}
caveShade(ice,false);caveShade(floorMat,true);
function meshData(root,material,label){
 const P=[],C=[],I=[];
 const vertex=(p,t)=>{const i=P.length/3;P.push(...p.toArray());C.push(...t.toArray());return i;};
 const quad=(a,b,c,d)=>I.push(a,b,c,a,c,d);
 const tri=(a,b,c)=>I.push(a,b,c);
 const finish=()=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,material);m.name=label;m.receiveShadow=true;root.add(m);return m;
 };
 return {vertex,quad,tri,finish};
}
function insideBed(u,s){
 const q=iceWorld(u,s),g=groundAtWalk(q.x,q.z);
 return iceFloorFor(q.x,q.z,g,iceBed(s));
}
function shell(root){
 const wall=meshData(root,ice,'Stratified ice shell and fractured ribs'),
  track=meshData(root,floorMat,'Smooth snow ramp and layered frozen channel');
 const n=165,ringN=31,rows=[],deck=[];
 for(let j=0;j<=n;j++){
  const s=-4.2+(iceGallery.length+8.4)*j/n,x=galleryCurve(s),w=galleryWidth(s),h=galleryRoof(s),y=iceBed(s);
  const row=[];rows.push(row);const last=rows[j-1],a=.23*Math.sin(s*1.17)+.17*Math.sin(s*.61),fray=.17*Math.cos(s*1.93+.7);
  const distant=Math.abs(Math.min(s,iceGallery.length-s)),mouth=(1-T.MathUtils.smoothstep(distant,0,7.9));
  for(let k=0;k<=ringN;k++){
   const t=k/ringN*Math.PI,d=.12*(hash(k,j,SEED+2841)-.5),arch=Math.sin(t),u=x+(w+a*.24+d)*Math.cos(t),
   q=V(u,y+h*arch+.21*fray*arch+(mouth*.41)*Math.sin(t*7.1+s*.11)*arch,s+d*.75);
   let tint=pale[Math.floor(hash(j>>2,k>>1,SEED+2842)*pale.length)].clone();
   tint.lerp(pale[4],.42*mouth).multiplyScalar(.81+.25*hash(k,j,SEED+2843)+.15*arch);
   if(Math.abs(Math.cos(t))>.75&&j%13>7)tint.multiplyScalar(.73);
   row.push(wall.vertex(q,tint));
   if(j&&k)wall.quad(last[k-1],last[k],row[k],row[k-1]);
  }
 }
 for(let j=0;j<=181;j++){
  const s=-8+(iceGallery.length+16)*j/181,x=galleryCurve(s);
  const cent=1.-T.MathUtils.smoothstep(Math.min(s,iceGallery.length-s),-8,4),w=galleryWidth(s)*(1.-.49*cent);
  const row=[];deck.push(row);
  for(let k=0;k<=14;k++){
   const z=k/14*2-1,u=x+z*w*.993,y=insideBed(u,s);
   const t=pale[4].clone().lerp(pale[2],.27+.27*Math.abs(z)+.12*hash(j,k,SEED+2845)).multiplyScalar(.84+.27*hash(k>>1,j>>2,SEED+2848));
   t.lerp(new T.Color('#c1d1d4'),Math.min(.92,cent*(.34+.69*Math.abs(z))+.26*cent*hash(j,k,SEED+2873)));
   row.push(track.vertex(V(u,y+.035+(Math.abs(z)>.8?.08:0),s),t));
   if(j&&k){const last=deck[j-1];track.quad(last[k-1],row[k-1],row[k],last[k]);}
  }
 }
 wall.finish();track.finish();
 return {rings:rows.length,floorRows:deck.length};
}
function stalactites(root){
 const p=meshData(root,frost,'Sinter ribs and hanging ice knots');
 function point(u,s,length,r,j){
  const x=galleryCurve(s),w=galleryWidth(s),f=(u-x)/w,top=iceBed(s)+galleryRoof(s)*Math.sqrt(Math.max(.0,1.-f*f));
  const dims=[1.17,.86,.64,.36,.08],row=[];
  let last=null;
  for(let k=0;k<5;k++){
   const t=k/4,a=top+.11-length*t,q=[];
   for(let i=0;i<6;i++){
    const ang=i*Math.PI/3+.29*(hash(i,j+k,SEED+2851)-.5),rr=r*dims[k]*(.82+.28*hash(i,j,SEED+2852));
    q.push(p.vertex(V(u+Math.cos(ang)*rr+t*.104,a+.028*Math.sin(ang*2),s+Math.sin(ang)*rr+t*.05),C('#8bb8c5')));
    if(last&&i)p.quad(last[i-1],last[i],q[i],q[i-1]);
   }
   if(last)p.quad(last[5],last[0],q[0],q[5]);
   last=q;
  }
 }
 let clusters=0;
 for(let i=0;i<81;i++){
  const s=7+118*i/82+1.9*hash(i,65,SEED+2853),w=galleryWidth(s),
   k=hash(i,69,SEED+2854),u=galleryCurve(s)+w*(.52+.32*k)*(i%2?1:-1);
  point(u,s,.31+1.62*hash(i,72,SEED+2855),.084+.14*k,i);
  if(k>.46)point(u+.13,s+.24,.37+.97*k,.061+.072*k,i+28);
  clusters++;
 }
 p.finish();return clusters;
}
function loadLanterns(root){
 for(const [i,s] of [0.6,16.8,35.4,54.1,73.66,93.1,111.2,130.7].entries()){
  const x=galleryCurve(s)+galleryWidth(s)*.79*(i%2?1:-1),y=iceBed(s)+1.72;
  const a=new T.Mesh(new T.CylinderGeometry(.13,.16,.40,8),lamp);
  a.position.set(x,y,s);root.add(a);
  const cap=new T.Mesh(new T.ConeGeometry(.24,.18,8),metal);cap.position.set(x,y+.29,s);root.add(cap);
  const pole=new T.Mesh(new T.CylinderGeometry(.047,.064,1.95,8),metal);pole.position.set(x+.11,y-.99,s+.29);root.add(pole);
  for(let j=0;j<3;j++){
   const angle=(j/3)*Math.PI*2;
   const b=new T.Mesh(new T.CylinderGeometry(.017,.022,.42,6),metal);b.position.set(x+.161*Math.cos(angle),y,s+.161*Math.sin(angle));root.add(b);
  }
 }
 for(const s of [-5.6,138.9]){
  const y=insideBed(3.75,s),flag=new T.Mesh(new T.CylinderGeometry(.037,.05,1.83,10),metal);
  flag.position.set(3.75,y+.91,s);root.add(flag);
  const token=new T.Mesh(new T.TorusGeometry(.18,.024,6,18),white);token.position.set(3.75,y+1.66,s);root.add(token);
 }
 return 8;
}
export function buildHighfoldIceGallery(){
 const root=new T.Group();root.name='Highfold Ice Gallery';
 root.position.set(iceGallery.x,0,iceGallery.z);root.rotation.y=iceGallery.yaw;
 const profile=shell(root),fractures=stalactites(root),lanterns=loadLanterns(root);
 return {root,receipt:{tunnelMetres:iceGallery.length,...profile,fractures,lanterns}};
}
