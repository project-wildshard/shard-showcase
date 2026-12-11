import * as T from 'three';

// Read the authored stone courses, then weather them in world metres. Four
// differently bounded passes use the same mix of loam, lime and dark gutters.
const common=`
varying vec3 rcfWorld;
float rcfHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1157,.1379));
 q+=dot(q,q.zyx+31.7);
 return fract((q.x+q.y)*q.z);
}
float rcfNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(rcfHash(i),rcfHash(i+vec2(1.,0.)),f.x),
 mix(rcfHash(i+vec2(0.,1.)),rcfHash(i+1.),f.x),f.y);
}
float rcfWindow(float a,float l,float lo,float hi,float h){
 return smoothstep(l,lo,a)*(1.-smoothstep(hi,h,a));
}
`;
const finish=`
 float rcfRelief=0.;
 {
  vec3 p=rcfWorld;
  vec3 N=abs(normalize(cross(dFdx(p),dFdy(p))));
  vec2 f=N.y>.63?p.xz:vec2(N.x>N.z?p.z:p.x,p.y);
  float lod=max(length(dFdx(f)),length(dFdy(f)));
  float coarse=rcfNoise(f*vec2(.45,.58));
  float grain=rcfNoise(f*vec2(5.82,9.84));
  float micro=(rcfNoise(f*22.9)-.5)*(1.-smoothstep(.015,.069,lod));
  vec3 old=diffuseColor.rgb;
 #if RCF_RANGE_FLOOR == 1
  {
  float rangeWeight=rcfWindow(p.x,-45.8,-42.3,-29.68,-26.3)*
   rcfWindow(p.z,41.5,46.9,65.7,68.2)*(1.-smoothstep(.148,.238,p.y))*smoothstep(.65,.90,N.y);
  float z=p.z, x=p.x+36.02+.34*sin(z*.215)+.24*(coarse-.5);
  float edges=smoothstep(2.62,4.83,abs(x));
  float run=(1.-smoothstep(.12,.45,abs(abs(x)-3.97+.23*(coarse-.5))))*(.59+.38*grain);
  float ruts=(1.-smoothstep(.17,.74,abs(abs(x)-1.27)))*(.38+.53*coarse);
  vec3 field=old*mix(vec3(.74,.78,.76),vec3(1.01,.99,.88),.24*grain+.76*coarse);
  field=mix(field,field*vec3(.62,.56,.44),edges*(.32+.40*coarse));
  field=mix(field,field*vec3(.52,.59,.55),run*.71);
  field=mix(field,old*vec3(1.02,.94,.79),.78*ruts);
  diffuseColor.rgb=mix(old,field*(1.+.10*micro),rangeWeight*.94);
  roughnessFactor-=min(max(0.,roughnessFactor-.42),rangeWeight*(.13*run+.08*ruts));
  rcfRelief=rangeWeight*(.0024*(grain-.5)+.0005*micro);
  }
 #endif
 #if RCF_COURT_FLOOR == 1
  {
  float s=rcfWindow(p.x,-50.5,-46.8,-30.55,-26.8)*
   rcfWindow(p.z,4.65,7.0,14.42,17.6)*(1.-smoothstep(.147,.238,p.y))*smoothstep(.66,.91,N.y);
  float run=p.z-(8.76+.36*sin((p.x+36.)*.23)+.23*(coarse-.5));
  float gutter=(1.-smoothstep(.10,.42,abs(run)))*(.49+.39*grain);
  float shelter=smoothstep(9.12,12.15,p.z+.62*(coarse-.5));
  float flags=1.-smoothstep(.29,.94,abs(p.z-6.78-.25*sin(p.x*.43)));
  vec3 tint=old*mix(vec3(.60,.69,.68),vec3(.91,.92,.86),.44*coarse+.33*grain+.23*flags);
  tint=mix(tint,tint*vec3(.66,.71,.67),(.35+.26*coarse)*shelter);
  tint=mix(tint,old*vec3(.54,.60,.58),gutter*.73);
  diffuseColor.rgb=mix(old,tint*(1.+.105*micro),s*.92);
  roughnessFactor-=min(max(0.,roughnessFactor-.48),s*(.127*gutter+.05*shelter));
  rcfRelief+=s*(.0029*(grain-.5)+.0012*micro);
  }
 #endif
 #if RCF_WALL == 1
  {
  float s=rcfWindow(p.x,-17.1,-16.55,-9.05,-8.6)*rcfWindow(p.z,5.85,6.45,17.55,18.45)*
    rcfWindow(p.y,.08,.4,8.6,10.35)*(1.-smoothstep(.39,.76,N.y));
  float base=(1.-smoothstep(.44,3.48,p.y+.43*(coarse-.5)));
  float seep=rcfNoise(f*vec2(3.23,.68))*rcfNoise(f*vec2(2.11,.19)+32.);
  float rills=smoothstep(.26,.63,seep)*(.27+.73*base);
  float bloom=rcfNoise(f*vec2(.92,1.62));
  vec3 aged=old*mix(vec3(.62,.71,.72),vec3(.94,.96,.91),.33*grain+.58*bloom+.09*coarse);
  aged=mix(aged,aged*vec3(.73,.78,.68),.45*base+.41*rills);
  aged=mix(aged,old*vec3(1.04,1.04,.97),.19*smoothstep(.59,.83,bloom));
  diffuseColor.rgb=mix(diffuseColor.rgb,aged*(1.+.12*micro),s*.94);
  roughnessFactor-=min(max(0.,roughnessFactor-.50),s*.077*rills);
  rcfRelief+=s*(.0041*(grain-.5)-.0016*rills+.0008*micro);
  }
 #endif
 #if RCF_CLOTH == 1
  {
   float q=rcfWindow(p.x,-42.53,-42.41,-35.80,-35.69)*
    rcfWindow(p.z,10.45,10.55,14.03,14.14)*smoothstep(2.91,2.98,p.y);
   float t=(p.x+42.425)/.95;
   float grainCloth=clamp(.85+.19*coarse+.21*micro,.66,1.08);
   float phase=fract(t+.020);
   float stitch=1.-smoothstep(.011,.039,min(phase,1.-phase));
   float roofEdge=smoothstep(1.04,1.68,abs(p.z-12.28));
   vec3 dark=vec3(.055,.124,.126);
   vec3 bright=vec3(.147,.228,.202);
   vec3 colored=mix(dark,bright,.38*coarse+.62*step(.8,mod(floor(t),3.)));
   vec3 hem=mix(vec3(.31,.248,.115),vec3(.41,.337,.178),.67*grain+.33*coarse);
   vec3 cloth=mix(colored,hem,roofEdge*.82);
   cloth*=grainCloth*(1.-.16*stitch);
   diffuseColor.rgb=mix(diffuseColor.rgb,cloth,q*.88);
   rcfRelief+=q*.0018*micro;
  }
 #endif
 }
`;
const normals=`
 {
  vec3 rDx=dFdx(-vViewPosition),rDy=dFdy(-vViewPosition);
  vec3 rA=cross(rDy,normal),rB=cross(normal,rDx);
  float rDet=dot(rDx,rA);
  vec3 rG=sign(rDet)*(dFdx(rcfRelief)*rA+dFdy(rcfRelief)*rB);
  if(abs(rDet)>1e-8&&dot(rG,rG)>1e-16)normal=normalize(abs(rDet)*normal-rG);
 }
`;
const area=(b,x0,x1,z0,z1)=>b.min.x<x1&&b.max.x>x0&&b.min.z<z1&&b.max.z>z0;
function materialVariant(old,mask){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-civic-fabric-v1/'+mask;
 m.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile.call(old,s,renderer);
  s.vertexShader='varying vec3 rcfWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n rcfWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=`#define RCF_RANGE_FLOOR ${mask&1?1:0}\n#define RCF_COURT_FLOOR ${mask&2?1:0}\n#define RCF_WALL ${mask&4?1:0}\n#define RCF_CLOTH ${mask&8?1:0}\n`+common+'\n'+s.fragmentShader
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+finish)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normals);
 };
 return m;
}
const classify=({name,parent,material,bounds:b})=>{
 const id=[name,parent,material].join(' ');
 const floor=b.min.y>=-.21&&b.max.y<=.235&&/square|road|paving|setts|stone flag|flagstone|path|circulation|approach|plaza|threshold|cart|apron/i.test(id);
 let mask=0;
 if(floor&&area(b,-45.8,-26.3,41.5,68.2))mask|=1;
 if(floor&&area(b,-50.5,-26.8,4.65,17.6))mask|=2;
 const wall=b.max.y>.38&&/masonry|limestone|plaster|W0b lime|W0b stone|civic arris|gatehouse stone/i.test(id)&&!/glass|roof|timber|lamp|iron|door|sign/i.test(material);
 // Both authored towers are merged by material. Only admit that exact
 // group as an exception to the compact donor rule; the NW render mask
 // still excludes the northern tower and native east arch.
 const paired=parent==='Paired civic gatehouses with carved masonry';
 if(wall&&area(b,-17.1,-8.6,5.85,18.45)&&
    (paired||(b.min.x>=-18.4&&b.max.x<=-7.1&&b.min.z>=5.7&&b.max.z<=19.3)))mask|=4;
 if(name==='Civic canvas shelter batch'&&area(b,-42.53,-35.69,10.45,14.14))mask|=8;
 return mask;
};
export function fitRangeCivicFabric(scene){
 const variants=new Map(),which=[0,0,0,0],donors=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent||o.material.alphaTest>0)return;
  const b=new T.Box3().setFromObject(o,true);
  const mask=classify({name:o.name,parent:o.parent?.name??'',material:o.material.name,bounds:b});
  if(mask===0)return;
  const old=o.material;
  if(!variants.has(old))variants.set(old,new Map());
  const table=variants.get(old);
  if(!table.has(mask))table.set(mask,materialVariant(old,mask));
  o.material=table.get(mask);for(let i=0;i<4;i++)which[i]+=Number(Boolean(mask&(1<<i)));
  donors.push({name:o.name,zoneMask:mask});
 });
 if(which.slice(0,3).some(n=>n<1))throw Error('Range/Civic material donor survey failed: '+which);
 return {ranges:['Range Gate cart approach','Civic south shelter court','South gatehouse walls','South civic shelter canvas'],donors,which,materialsChanged:donors.length,nativeGeometryChanged:false};
}
