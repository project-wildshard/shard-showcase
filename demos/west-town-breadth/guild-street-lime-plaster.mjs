import * as T from 'three';
const plasterNames=new Set([
 'W0b lime','ZIP plaster','ZIP lime plaster','civic limestone'
]);
const regions={x:[-125,-57],z:[-20.6,22],y:[.08,15.2]};
const header=`
 varying vec3 guildLimeWorld;
 float glHash(vec2 u){vec3 a=fract(u.xyx*vec3(.1101,.1382,.0931));a+=dot(a,a.yzx+31.1);return fract((a.x+a.y)*a.z);}
 float glNoise(vec2 p){
  vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(glHash(a),glHash(a+vec2(1,0)),f.x),mix(glHash(a+vec2(0,1)),glHash(a+vec2(1,1)),f.x),f.y);
 }
`;
const paint=`
 float guildHeight=0.;
 {
  vec3 p=guildLimeWorld;
  vec3 a=dFdx(p),b=dFdy(p),n=abs(normalize(cross(b,a)));
  vec2 wall=n.x>n.z?p.zy:p.xy;
  float gx=smoothstep(-125.,-122.1,p.x)*(1.-smoothstep(-60.,-57.,p.x));
  float gz=smoothstep(4.4,5.8,abs(p.z))*(1.-smoothstep(18.5,22.0,abs(p.z)));
  float gh=smoothstep(.06,.41,p.y)*(1.-smoothstep(10.7,15.2,p.y));
  float face=1.-smoothstep(.41,.77,n.y);
  float mask=gx*gz*gh*face;
  if(mask>.001){
   float mip=max(length(dFdx(wall)),length(dFdy(wall)));
   float nearF=1.-smoothstep(.025,.13,mip);
   float broad=glNoise(wall*vec2(.71,.48)+11.27);
   float grain=glNoise(wall*vec2(13.8,17.1));
   float sand=glNoise(wall*42.26)*nearF;
   float age=glNoise(wall*vec2(1.91,.74)+p.x*.03);
   float marks=glNoise(wall*vec2(6.19,.36)+2.9);
   float repairs=smoothstep(.44,.69,.61*broad+.39*age);
   float heel=1.-smoothstep(.81,3.0,p.y);
   float water=smoothstep(.48,.78,marks*.65+age*.35)*(heel*.64+.21);
   float corner=smoothstep(.17,.58,abs(fract((wall.x+.08*broad)*.48)-.50))*.35;
   float relief=.78+.21*broad+.088*(grain-.25)+.10*sand;
   vec3 source=diffuseColor.rgb;
   vec3 lime=mix(source*.74,source*vec3(.99,.97,.87),repairs);
   vec3 chalk=mix(lime,lime*vec3(.69,.75,.75),water*.61);
   chalk*=relief*(1.-corner*.26);
   diffuseColor.rgb=mix(source,chalk,mask*.86);
   roughnessFactor=mix(roughnessFactor,clamp(.96-.31*water+.037*age,.65,1.),mask*.72);
   guildHeight=mask*nearF*(.009*age+.004*(grain-.48)+.0026*sand-.0045*water);
  }
 }
`;
const rough=`#include <normal_fragment_maps>
{
 vec3 gv=dFdx(-vViewPosition),gw=dFdy(-vViewPosition);
 vec3 a=cross(gw,normal), b=cross(normal,gv);
 float z=dot(gv,a);
 if(abs(z)>1e-7)normal=normalize(abs(z)*normal-sign(z)*(a*dFdx(guildHeight)+b*dFdy(guildHeight)));
}
`;
export function dressGuildStreetLimePlaster(scene){
 const rows=[],cache=new Map(),count={original:0,rebuilt:0};
 scene.updateMatrixWorld(true);
 const b=new T.Box3(),area=new T.Box3(
  new T.Vector3(regions.x[0],regions.y[0],regions.z[0]),new T.Vector3(regions.x[1],regions.y[1],regions.z[1]));
 scene.traverseVisible(o=>{
  const mat=o.material;
  if(!o.isMesh||!mat?.isMeshStandardMaterial||mat.transparent||o.isInstancedMesh||o.isSkinnedMesh)return;
  const original=plasterNames.has(mat.name)||/lime plaster|rough lime|lime render/i.test(mat.name),
   rebuilt=/Rebuilt block plaster|limed plaster wall|plaster face/i.test(o.name);
  if(!original&&!rebuilt)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!b.intersectsBox(area)||b.max.y-b.min.y<.98||b.max.y<2.4)return;
  const previous=o.material;
  if(!cache.has(previous)){
   const m=previous.clone();
   m.customProgramCacheKey=()=>previous.customProgramCacheKey()+'|guild-lime-wall-v1';
   m.onBeforeCompile=(shader,r)=>{
    previous.onBeforeCompile(shader,r);
    shader.vertexShader='varying vec3 guildLimeWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\nguildLimeWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    shader.fragmentShader=header+shader.fragmentShader.replace('#include <metalnessmap_fragment>',
     paint+'\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',rough);
   };
   cache.set(previous,m);
  }
  rows.push([o,previous,cache.get(previous),o.geometry]);
  count[original?'original':'rebuilt']++;
 });
 if(rows.length<2)throw Error('Not enough visible Guild plaster batches: '+JSON.stringify(count));
 function toggle(on){for(const [o,base,aged,shape] of rows){
  if(o.geometry!==shape)throw Error('Original Guild shell geometry altered');
  o.material=on?aged:base;
 }}
 toggle(true);
 return {toggle,receipt:{affectedBatches:rows.length,sourceBatches:count,signedSpanX:regions.x,preservedNativeMesh:true,
  newGeometryOrColliders:0,newDrawCalls:0}};
}
