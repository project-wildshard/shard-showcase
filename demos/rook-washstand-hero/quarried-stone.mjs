import * as T from 'three';

// Each ashlar retains its own bedding direction, mineral tone, dressed edge
// distances and fracture phase after merge. No decals, textures or extra meshes.
const rng=n=>{const x=Math.sin(422.71*n+2.74)*39781.247;return x-Math.floor(x)};
export function tagAshlar(g,seed,kind){
 g.computeBoundingBox();
 const b=g.boundingBox, p=g.attributes.position;
 const a=new Float32Array(p.count*4), wh=new Float32Array(p.count*3);
 const w=Math.max(.04,b.max.x-b.min.x), h=Math.max(.04,b.max.y-b.min.y);
 const n=rng(seed+789.34);
 for(let i=0;i<p.count;i++){
   a[i*4]=b.min.x; a[i*4+1]=b.min.y; a[i*4+2]=b.max.z; a[i*4+3]=n;
   wh[i*3]=w;wh[i*3+1]=h;wh[i*3+2]=kind;
 }
 g.setAttribute('quarryDatum',new T.BufferAttribute(a,4));
 g.setAttribute('quarrySpan',new T.BufferAttribute(wh,3));
 return g;
}
const noise=`
float qsHash(vec3 p){
 p=fract(p*vec3(.1031,.1013,.1099));
 p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float qsNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 a=vec4(qsHash(i),qsHash(i+vec3(1,0,0)),qsHash(i+vec3(0,1,0)),qsHash(i+vec3(1,1,0)));
 vec4 b=vec4(qsHash(i+vec3(0,0,1)),qsHash(i+vec3(1,0,1)),qsHash(i+vec3(0,1,1)),qsHash(i+vec3(1,1,1)));
 vec4 t=mix(a,b,f.z);return mix(mix(t.x,t.y,f.x),mix(t.z,t.w,f.x),f.y);
}
`;
export function quarryMaterial(source,id){
 const m=source.clone();
 m.customProgramCacheKey=()=>`Rook-quarried-ashlar:2:${id}`;
 m.onBeforeCompile=s=>{
   s.vertexShader=`attribute vec4 quarryDatum;
     attribute vec3 quarrySpan;
     varying vec4 qD;
     varying vec3 qS,qP;\n`+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n qD=quarryDatum;qS=quarrySpan;qP=position;');
   s.fragmentShader='varying vec4 qD;\nvarying vec3 qS,qP;\n'+noise+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float phase=65.3*qD.w;
  vec3 p=vec3(qP.xy-qD.xy,qP.z-qD.z);
  float distancePerPixel=max(length(dFdx(qP)),length(dFdy(qP)));
  float fineMask=1.-smoothstep(.003,.020,distancePerPixel);
  float faceMask=smoothstep(-.12,-.015,p.z);
  float type=qS.z;
  float bedY=p.y+p.x*mix(-.24,.20,qD.w)+p.z*.17;
  float broad=qsNoise(vec3(p.x*5.7,bedY*17.6,p.z*9.)+phase);
  float stone=qsNoise(vec3(p.x*15.,bedY*29.,p.z*22.)+2.37*phase);
  float mud=qsNoise(vec3(qP.x*3.75,qP.y*8.2,qP.z*6.7));
  float grit=qsNoise(p*73.+phase*2.1);
  float crossCut=qsNoise(vec3((p.x+.54*p.y)*14.,(p.y-.19*p.x)*89.,p.z*13.)+phase);
  float band=sin((bedY+.015*stone)*78.+phase)*.5+.5;
  float quartz=smoothstep(.66,.91,stone)*(.74+.26*band);
  float brokenRind=smoothstep(.39,.69,.62*stone+.38*broad);
  float shadowEdge=min(min(p.x,qS.x-p.x),min(p.y,qS.y-p.y));
  float soak=(1.-smoothstep(.018,.105,shadowEdge))*(.6+.4*mud);
  // Related iron-bearing and cool beds, not uniformly colored lines over the blocks.
  vec3 cold=mix(vec3(.71,.76,.79),vec3(1.01,1.01,.96),qD.w);
  vec3 warm=mix(vec3(.88,.83,.75),vec3(1.34,1.24,1.12),qD.w);
  float seam=smoothstep(.925,.98,band)*smoothstep(.43,.68,stone);
  vec3 tone=mix(cold,warm,broad*.52+.1)*(1.-.075*seam);
  tone*=.855+.215*brokenRind+.172*quartz+.10*crossCut*fineMask;
  tone*=1.-soak*(.091+.102*faceMask);
  float damp=(1.-smoothstep(.2,.82,qP.y))*mud;
  tone=mix(tone,tone*vec3(.62,.78,.73),damp*.51);
  if(type>1.5)tone*=.92+.12*broad;
  diffuseColor.rgb*=tone;
  float qRelief=((stone-.5)*.0043+(broad-.5)*.0028+quartz*.0018-seam*.0009)
       *(1.-smoothstep(.008,.047,distancePerPixel))+(crossCut-.5)*.0016*fineMask+(grit-.5)*.0016*fineMask;
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor=clamp(roughnessFactor-.111*quartz+.062*soak+.052*mud,.71,.99);
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),qu=cross(qy,normal),qv=cross(normal,qx);
  float qDet=dot(qx,qu);
  normal=normalize(abs(qDet)*normal-sign(qDet)*(dFdx(qRelief)*qu+dFdy(qRelief)*qv));
  `);
 };
 return m;
}
