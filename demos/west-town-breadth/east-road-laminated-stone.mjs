import * as T from 'three';
import {seeded} from '../east-gate-verge/terrain.mjs';

const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp,V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const colors=['#6a6d60','#8c8878','#6b6356','#877961','#848777','#626854'].map(C);
const weather=`
float erzH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float erzN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(erzH(i),erzH(i+vec2(1.,0.)),a.x),mix(erzH(i+vec2(0.,1.)),erzH(i+1.),a.x),a.y);}
`;
function rockShape(seed){
 const geo=new T.IcosahedronGeometry(1,4),p=geo.getAttribute('position'),colorsOut=[];
 const tilt=seed*.26+.09;
 for(let m=0;m<p.count;m++){
  const x=p.getX(m),y=p.getY(m),z=p.getZ(m);
  const twist=.17*x+.093*z+.03;
  const wav=.08*Math.sin(x*6.1+y*9.3+z*3.3+tilt)+.041*Math.sin(x*18.1-y*9.2+z*11.3);
  const strat=(.08*Math.sin(y*17.9+2.1*x+seed*.42)+.046*Math.cos(y*35.9-4.7*z))*(.48+.50*Math.sin((x*x+z*z)*2.3));
  const fact=1+wav+strat-.08*(y>.68?y:0),lo=L(-.83,-.70,seeded(seed*72));
  const clipped=L(Math.max(lo,y*fact),y*fact,.24);
  const shelf=Math.tanh((clipped+.37)*11.)*.050+Math.tanh((clipped-.09)*13.)*.044+Math.tanh((clipped-.40)*12.)*.038;
  const height=clipped*.66+twist+shelf;
  p.setXYZ(m,x*fact+height*(.18+tilt),height,z*fact-.10*y);
  const a=.5+.5*Math.sin(y*11.6+x*3.2+seed*.4),b=.5+.5*Math.cos(z*2.5+x*4.7+y*4.2+tilt);
  const moss=S(y,-.18,.92)*S(b,.45,.98)*.48;
  const tone=colors[seed%colors.length].clone().lerp(colors[(seed+1)%colors.length],.33*a+.11*b).lerp(new T.Color('#626e50'),moss)
   .multiplyScalar(.72+.18*a+.12*b+.13*S(y,-.4,.9));
  colorsOut.push(...tone.toArray());
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colorsOut,3));
 // The original radial normals are deliberately kept smooth; low-amplitude
 // beds give the layered silhouette, not jagged faceted highlight bands.
 geo.computeBoundingBox();geo.computeBoundingSphere();
 return geo;
}
export function buildEastRoadLaminatedStone(scene){
 const old=scene.getObjectByName('Clipped existing East verge'),ground=scene.getObjectByName('Clipped existing East road terrain');
 if(!old?.isMesh||!ground?.isMesh)throw Error('Expected signed East road ground and verge');
 old.updateWorldMatrix(true,false);ground.updateWorldMatrix(true,false);
 const og=old.geometry,p=og.attributes.position,oi=og.index;
 if(!oi||p.count<7000)throw Error('East verge missing pinned geometry');
 const stay=[];let removed=0;
 for(let k=0;k<oi.count;k+=3){
  const a=oi.getX(k),b=oi.getX(k+1),c=oi.getX(k+2);
  if(Math.max(Math.abs(p.getX(a)),Math.abs(p.getX(b)),Math.abs(p.getX(c)))<=7.87)stay.push(a,b,c);
  else removed++;
 }
 if(stay.length<3000||removed<2000)throw Error('A signed curb row or original scree group was not identified');
 const kept=og.clone();kept.setIndex(stay);
 const r=new T.Raycaster(V(0,11,0),V(0,-1,0),0,15);
 const rolls=Array.from({length:4},()=>[]),placements=[];
 for(const side of [-1,1]){
  for(let i=0;i<36;i++){
   const x=8.3+i*1.53, z=side*(9.63+.49*Math.sin(i*.32)+.027*i);
   for(let k=0;k<2;k++){
    const size=.48+.34*seeded(i*29+k+side);
    placements.push([x+.18*k,z+side*.47*k,size*(.74+.31*seeded(i+4)),size*(.46+.45*seeded(i+k)),size*(.81+.43*seeded(i+side)),i*2+k+side*40]);
   }
  }
  for(let i=0;i<37;i++){
   const x=6.1+i*2.35,z=side*(11.3+5.4*seeded(i*2+side)+(i>24?3.9:0)),y=seeded(i*8+side);
   placements.push([x,z,.71+1.01*seeded(i*3),.34+.89*y,.62+.81*seeded(i),i+side*80]);
  }
 }
 let rootCount=0;
 for(const [x,z,sx,sy,sz,k] of placements){
  r.ray.origin.set(x,11,z);const y=r.intersectObject(ground,false)[0]?.point.y;
  if(y===undefined||Math.abs(z)-Math.max(sx,sz)*1.5<7.50)continue;
  rolls[((k%4)+4)%4].push([x,y+sy*.185,z,sx,sy,sz,seeded(k*2+7)*Math.PI]);rootCount++;
 }
 if(rootCount<190)throw Error('Too few grounded East banks '+rootCount);
 const root=new T.Group();root.name='Laminated limestone and weathered scree along the East Road';
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91});
 mat.customProgramCacheKey=()=> 'east-road-laminated-lichen-r2';
 mat.onBeforeCompile=(s)=>{
  s.fragmentShader=weather+s.fragmentShader.replace('#include <normal_fragment_begin>',`{
   vec3 e=-vViewPosition;vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
   float mip=length(dFdx(w))+length(dFdy(w)),tiny=erzN(w.xz*15.17+w.y*8.12)*(1.-smoothstep(.032,.192,mip));
   float f=erzN(vec2(w.x+w.z*.31,w.y*3.14)),lichen=smoothstep(.53,.79,erzN(w.xz*2.7+w.y*1.9));
   float strata=w.y*4.26+w.x*.384+w.z*.202+(f-.5)*.47;
   float split=1.-smoothstep(.022,.107+1.1*mip,abs(fract(strata)-.51));
   float mineral=erzN(vec2(w.x*5.3+w.z*.71,w.y*9.12));
   vec3 n=abs(normalize(cross(dFdx(w),dFdy(w))));
   float masks=(.44+.56*(1.-n.y))*(.48+.52*f);
   diffuseColor.rgb*=.77+.23*f+.19*tiny-.37*split*masks;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.187,.211,.153),lichen*.31);
   diffuseColor.rgb*=mix(vec3(.89,.99,1.10),vec3(1.04,1.00,.90),mineral);
   roughnessFactor=.90+.06*tiny;
  }\n#include <normal_fragment_begin>`);
 };
 const helper=new T.Object3D();
 for(const [k,set] of rolls.entries()){
  const m=new T.InstancedMesh(rockShape(k+1),mat,set.length);
  for(const [i,[x,y,z,a,b,c,ang]] of set.entries()){
   helper.position.set(x,y,z);helper.scale.set(a,b,c);helper.rotation.set(.05*Math.sin(i),ang,.05*Math.cos(i));helper.updateMatrix();m.setMatrixAt(i,helper.matrix);
  }
  m.computeBoundingBox();m.computeBoundingSphere();m.receiveShadow=true;root.add(m);
 }
 scene.add(root);
 const toggle=on=>{old.geometry=on?kept:og;root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,roadGroundUnchanged:true,preservedCurbTriangles:stay.length/3,replacedScreeTriangles:removed,rootedScreeForms:rootCount,drawBatches:4,roadHalfWidth:6.25,addedColliders:0}};
}
