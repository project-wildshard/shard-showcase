import * as T from 'three';
const sourceKey='east_south_walls_and_three_gates_2';
const common=`
varying vec3 rgsP;
varying vec3 rgsN;
float rgsHash(vec2 p){vec3 a=fract(p.xyx*vec3(.11369,.13783,.10313));a+=dot(a,a.yxz+21.29);return fract((a.x+a.y)*a.z);}
float rgsGrain(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(rgsHash(i),rgsHash(i+vec2(1,0)),f.x),mix(rgsHash(i+vec2(0,1)),rgsHash(i+1.),f.x),f.y);
}
float rgsPanelScope(vec3 p){
 return (1.-smoothstep(.013,.041,abs(p.y-6.245)))*smoothstep(.29,.62,-normalize(rgsN).y)*
        (1.-smoothstep(6.043,6.13,abs(p.x+36.)))*(1.-smoothstep(.875,.914,abs(p.z-60.)));
}
vec4 rgsPanel(vec3 p){
 vec2 q=vec2((p.x+41.99)/.856,(p.z-59.11)/.884);
 vec2 f=min(fract(q),1.-fract(q));
 float joint=min(f.x*1.43,f.y);
 float border=smoothstep(.026,.091,joint)*(1.-smoothstep(.171,.221,joint));
 float middle=smoothstep(.191,.242,joint);
 float rivet=(1.-smoothstep(.044,.068,length((abs(fract(q)-.5)-vec2(.280,.276))*vec2(.98,1.09))));
 float noise=rgsHash(floor(q));
 return vec4(border,middle,rivet,noise);
}
`;
const color=`
{
 float cover=rgsPanelScope(rgsP);
 if(cover>.001){
  vec3 p=rgsP;vec4 f=rgsPanel(p);
  vec2 v=vec2(p.x*.84+p.z*.17,p.z*38.);
  float detail=1.-smoothstep(.039,.12,length(fwidth(p.xz)));
  float thread=rgsGrain(v),grain=rgsGrain(v*4.17);
  vec3 beam=mix(vec3(.265,.177,.099),vec3(.373,.267,.166),thread);
  vec3 sunk=mix(vec3(.179,.153,.108),vec3(.270,.205,.125),f.w);
  vec3 cutEdge=vec3(.401,.300,.163);
  vec3 nail=vec3(.290,.300,.229);
  vec3 newColor=mix(beam,sunk,f.y*.81);
  newColor=mix(newColor,cutEdge,f.x*.74);
  newColor*=.78+.24*thread+.14*grain*detail;
  newColor=mix(newColor,nail,f.z*.96);
  diffuseColor.rgb=mix(diffuseColor.rgb,newColor,.94*cover);
  roughnessFactor=mix(roughnessFactor,.74-.43*f.z,cover);
 }
}
`;
const ambient=`
{
 float gain=rgsPanelScope(rgsP);
 if(gain>.001){
  float warms=exp(-.24*min(pow(rgsP.x+38.43,2.),pow(rgsP.x+33.52,2.)));
  vec4 f=rgsPanel(rgsP);
  totalEmissiveRadiance+=gain*vec3(.032,.020,.009)*(.48+.52*warms)*(.52+.48*f.x);
 }
}
`;
export function buildRangeLanternSoffit(base){
 const old=base.getObjectByName(sourceKey);
 if(!old?.isMesh||old.material?.isMeshStandardMaterial!==true||old.children.length)throw Error('Original Range threshold beam slug changed');
 const g=old.geometry,start=old.material,material=start.clone(),ray=new T.Raycaster();
 old.updateWorldMatrix(true,false);const signed=[];
 for(const z of [59.18,59.55,60,60.41,60.78])for(const x of [-41.8,-40.07,-38.11,-36.0,-33.88,-31.92,-30.2]){
  ray.set(new T.Vector3(x,1.76,z),new T.Vector3(0,1,0));ray.near=.001;ray.far=5.3;
  const h=ray.intersectObject(old,false)[0];
  if(!h||Math.abs(h.point.y-6.245)>.003||h.face.normal.y>-.92)throw Error('Range clear span does not match the original underside');
  signed.push(h.point.y);
 }
 material.customProgramCacheKey=()=>start.customProgramCacheKey()+'|range-lantern-soffit-v1';
 material.onBeforeCompile=(s,r)=>{
  start.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 rgsP;varying vec3 rgsN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rgsP=(modelMatrix*vec4(position,1.)).xyz;rgsN=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>',color+'\n#include <metalnessmap_fragment>').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+ambient);
 };
 const toggle=on=>{if(old.geometry!==g)throw Error('Original clear span changed');old.material=on?material:start;};
 toggle(true);
 return {toggle,receipt:{materialOnly:true,originalBeamName:sourceKey,verifiedUnderfaceProbes:signed.length,nativeHeadHeight:+Math.min(...signed).toFixed(3),
  interpretedCofferRows:14,untouchedSign:true,addedDraws:0,addedColliders:0}};
}
