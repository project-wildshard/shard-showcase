import * as T from 'three';
import {groundY as sourceEastHeight} from '../east-gate-verge/terrain.mjs';

const {smoothstep:S,lerp:L,clamp}=T.MathUtils;
const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p);
const fr=x=>x-Math.floor(x),hash=(x,z,k=0)=>fr(Math.sin(x*59.713+z*99.121+k*31.621)*41779.41);
const n=(x,z,k=0)=>{
 const i=Math.floor(x),j=Math.floor(z),u=S(x-i,0,1),v=S(z-j,0,1);
 return L(L(hash(i,j,k),hash(i+1,j,k),u),L(hash(i,j+1,k),hash(i+1,j+1,k),u),v);
};
const noise=(x,z,k=0)=>.56*n(x,z,k)+.28*n(x*2.11+9,z*2.11-5,k+1)+.16*n(x*4.27-3,z*4.27+5,k+2);
const gauss=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const round=x=>+x.toFixed(4);
const x0=2.38,x1=457,z0=-447,z1=447;
export const insideSource=(x,z)=>x>=3&&x<=110.01&&Math.abs(z)<=62.01;

// Extrapolate the real edge datum, then hand off to a broad shelf. All
// vertices under the native East rectangle remain below the real route;
// the outer height field continues well beyond the camera's far plane.
export function catchmentHeight(x,z){
 const nearX=clamp(x,3,110),nearZ=clamp(z,-62,62);
 const distance=Math.hypot(Math.max(x-110,0),Math.max(Math.abs(z)-62,0));
 const edge=sourceEastHeight(nearZ,-nearX)-.014-.48;
 const pastGate=S(x,3,12);
 const drift=noise(x*.021,z*.016,31);
 const upper=noise(x*.029+1,z*.022-3,43);
 const gully=-1.84*gauss(z,23+14*Math.sin(x*.015)+5*drift,17)*S(x,16,119);
 const closeRidge=14*gauss(z,-95-10*Math.sin(x*.038),31)*gauss(x,131,71);
 const cedarRidge=17*gauss(z,95+16*Math.sin(x*.032),36)*gauss(x,142,64);
 const lowerScree=13.6*gauss(x,126+10*Math.sin(z*.039),32)
  *(1-S(Math.abs(z),81,142))*(.41+.63*upper);
 const broad=18.7*gauss(x,228-17*Math.sin(z*.024),71)
  *(.35+.65*gauss(z,0,295));
 const farTops=23.5*gauss(x,297+31*Math.sin(.017*z),52)*(.22+.84*upper);
 const rolling=-3.9+8.7*(drift-.47)+closeRidge+cedarRidge+lowerScree+broad+farTops+gully;
 // Height- and color-matched shelf starts under the East mesh, never on
 // top of its cross-section. West source poses and paths stay unchanged.
 return L(-.55,edge*pastGate,S(x,2.38,6))+S(distance,0,36)*(rolling-edge)+(1-pastGate)*S(distance,0,36)*edge;
}

function material(){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.99});
 m.customProgramCacheKey=()=> 'w340-shardbreak-catchment-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 wCatch;\n'+s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n wCatch=position;');
  s.fragmentShader=`varying vec3 wCatch;
float ch(vec2 v){vec3 q=fract(v.xyx*vec3(.1039,.11369,.0911));q+=dot(q,q.yzx+17.51);return fract((q.x+q.y)*q.z);}
float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
  #include <roughnessmap_fragment>
  {
   vec2 p=wCatch.xz;
   float footprint=max(length(dFdx(p)),length(dFdy(p)));
   float coarse=cn(p*.27+3.57), grain=cn(p*3.96);
   float flecks=1.-smoothstep(.48,1.43,footprint);
   vec3 moss=vec3(.63,.72,.54), gravel=vec3(1.13,1.07,.91);
   diffuseColor.rgb*=mix(moss,gravel,.32+.48*coarse)+flecks*(grain-.5)*.16;
  }
 `);
 };
 return m;
}
function makeGround(){
 const xs=[x0,3,4.5,6,9,12,...Array.from({length:48},(_,i)=>14+2*i),110,112,
  ...Array.from({length:98},(_,i)=>114+i*(x1-114)/97)];
 const zs=[...Array.from({length:110},(_,i)=>z0+i*(-62-z0)/110),-62,
  ...Array.from({length:62},(_,i)=>-60+i*2),62,
  ...Array.from({length:110},(_,i)=>62+(i+1)*(z1-62)/110)];
 const p=[],c=[],ix=[],len=xs.length;
 const grass=C('#777b59'),ochre=C('#887a61'),scree=C('#918879'),deep=C('#5e6b53');
 for(let j=0;j<zs.length;j++)for(let i=0;i<len;i++){
  const x=xs[i],z=zs[j],y=catchmentHeight(x,z);
  p.push(x,y,z);
  const dry=noise(x*.039+5,z*.031-2,6),coarse=noise(x*.059,z*.11,54);
  const rim=S(y,3,19),slope=Math.abs(catchmentHeight(x+.65,z)-y)+Math.abs(catchmentHeight(x,z+.65)-y);
  const roadHaze=.42*gauss(z,0,9)*S(x,13,108)*(1-S(x,107,143));
  const bank=scree.clone().lerp(ochre,.30+.61*coarse);
  const tone=grass.clone().lerp(deep,.54*dry).lerp(bank,clamp(.10+.28*rim+.30*slope+.18*coarse+roadHaze,0,.83));
  c.push(...tone.multiplyScalar(.93+.15*noise(x*.16,z*.19,4)).toArray());
  if(i&&j){const q=p.length/3-1,u=q-len;ix.push(u-1,q-1,u,u,q-1,q);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingBox();
 const obj=new T.Mesh(g,material());obj.receiveShadow=true;obj.name='Continuous underlay and Shardbreak foothills';
 return {obj,triangles:ix.length/3,vertices:p.length/3};
}

function crownGeo(variant){
 const p=[],c=[],ix=[];
 const palette=[C('#4c5b47'),C('#5e6b4e'),C('#627151'),C('#7d7b58')];
 // Crooked crown whorls droop toward their branch tips. Each tree has
 // several offset branch skirts; not a repeated stack of cone primitives.
 for(let j=0;j<9;j++){
  const at=p.length/3,y=.29+j*.070,r0=(.277-.025*j)*(.92+.16*hash(j,variant));
  const ox=.041*Math.sin(j*.69+variant),oz=.045*Math.sin(j*.51-variant);
  for(let k=0;k<=9;k++){
   const ring=k/9;
   for(let i=0;i<19;i++){
    const t=i*2*Math.PI/19,spoke=.74+.34*hash(i,j,variant)+.31*Math.sin(t*6+j)*Math.sin(ring*Math.PI);
    const rr=r0*Math.sin(ring*Math.PI*.72)*spoke;
    const yy=y+(.22-.010*j)*(1-ring)-.078*ring*ring+.03*Math.sin(t*4+j)*ring;
    p.push(ox+Math.cos(t)*rr,yy,oz+Math.sin(t)*rr);
    const q=palette[(i+2*j+variant)%palette.length].clone().multiplyScalar(.78+.30*hash(i+2*k,j*19,variant)+.20*(1-ring));
    c.push(...q.toArray());
    if(k){const a=at+k*19+i,b=at+k*19+(i+1)%19;ix.push(a,b,a-19,b,b-19,a-19);}
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
 g.computeVertexNormals();return g;
}
function woodline(root,ground){
 const groves=[{x:[90,175],z:[-146,-67],n:76,k:7},{x:[95,193],z:[67,155],n:83,k:14},
  {x:[123,184],z:[-63,59],n:55,k:22},{x:[193,278],z:[-154,174],n:72,k:33}];
 const rootPoints=[],positions=[[],[],[]],r=new T.Raycaster(),dn=V(0,-1,0);
 const tmp=new T.Matrix4(),rot=new T.Quaternion(),up=V(0,1,0),sz=V(1,1,1);
 const species=[C('#dce0c9'),C('#d1d5b7'),C('#e2dac2')];
 for(const q of groves){
  for(let i=0,j=0;i<q.n&&j<q.n*5;j++){
   const k=q.k+37*j;
   const x=L(...q.x,hash(k,11)),z=L(...q.z,hash(k,23));
   if(insideSource(x,z)||noise(x*.15,z*.095,44)<.34||Math.abs(z)<9&&x<145)continue;
   // Keep clear of the old rock face so trees seat on earth, not on air
   // behind the vertical outcrop. The back belt lives past its plateau.
   if(Math.abs(z)<68&&x<152&&x>108)continue;
   r.set(V(x,95,z),dn);r.far=115;
   const hit=r.intersectObject(ground,false)[0];if(!hit)continue;
   if(positions.flat().some(p=>Math.hypot(p[0]-x,p[2]-z)<2.16))continue;
   const h=3.0+5.9*hash(k,199),yaw=hash(k,71)*Math.PI*2;
   const v=j%3;positions[v].push([x,hit.point.y-.06,z,h,yaw,k]);
   rootPoints.push([round(x),round(hit.point.y),round(z)]);i++;
  }
 }
 const trunkG=new T.CylinderGeometry(.021,.043,.70,7,1).translate(0,.335,0);
 const trunkM=new T.MeshStandardMaterial({color:'#6e6650',roughness:1});
 let trees=0;
 for(let k=0;k<positions.length;k++){
  const items=positions[k],body=new T.InstancedMesh(crownGeo(k),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}),items.length);
  const tr=new T.InstancedMesh(trunkG,trunkM,items.length);
  body.name='Footslope red cedar canopy '+k;tr.name='Rooted cedar stems '+k;
  for(const [i,[x,y,z,h,a,s]] of items.entries()){
   rot.setFromAxisAngle(up,a);sz.set(h*(.78+.3*hash(s,11)),h,h*(.82+.26*hash(s,19)));
   tmp.compose(V(x,y,z),rot,sz);body.setMatrixAt(i,tmp);tr.setMatrixAt(i,tmp);
   body.setColorAt(i,species[k]);trees++;
  }
  body.computeBoundingSphere();tr.computeBoundingSphere();root.add(tr,body);
 }
 return {trees,rootPoints,groves:groves.length};
}

export function buildBasinCatchment({scene}){
 const root=new T.Group();root.name='Shardbreak catchment connected to the East corridor';
 const {obj,triangles,vertices}=makeGround();root.add(obj);scene.add(root);scene.updateMatrixWorld(true);
 const woodland=woodline(root,obj);
 const bounds=obj.geometry.boundingBox;
 return {bounds:[bounds.min.toArray().map(round),bounds.max.toArray().map(round)],triangles,vertices,woodland,
  nativeRoadUnderlapMeters:.48,farPlaneCoverage:true,collisionChanged:false,usesNewFog:false};
}
