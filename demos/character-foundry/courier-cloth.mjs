import * as T from 'three';

// Use the same deforming indexed fabric surface from neck to cuff;
// fixed rest coordinates carry the cut and stitches through pose.
export function bindCourierRest(g,rest,cutPoints){
 const a=new Float32Array(3*(rest.length+cutPoints.length));
 for(let j=0;j<rest.length;j++)a.set(rest[j],3*j);
 for(let j=0;j<cutPoints.length;j++){
  const [x,y,t]=cutPoints[j];
  if(x==null||y==null||t==null)continue;
  const A=rest[x],B=rest[y],i=3*(rest.length+j);
  for(let k=0;k<3;k++)a[i+k]=A[k]+t*(B[k]-A[k]);
 }
 g.setAttribute('courierRest',new T.BufferAttribute(a,3));
}
export function fitCourierCloth(material,L){
 const original=material.onBeforeCompile;
 material.customProgramCacheKey=()=>'foundry-courier-one-piece-v1';
 material.onBeforeCompile=function(s){
  original.call(this,s);
  s.uniforms.courierScale={value:L};
  for(const [name,value] of Object.entries({twill:0x332e3c,binding:0x362f3b}))
   s.uniforms['courier_'+name]={value:new T.Color(value)};
  s.vertexShader='attribute vec3 courierRest; varying vec3 clothP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclothP=courierRest;');
  s.fragmentShader=`varying vec3 clothP; uniform float courierScale;
  uniform vec3 courier_twill,courier_binding;\n`+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
  #include <roughnessmap_fragment>
  {
  vec3 cp=clothP/courierScale;
  float lower=smoothstep(-.002,.048,cp.y);
  float front=smoothstep(.021,.084,cp.z);
  float cpEdge=cp.y-(.358-.036*front+.040*smoothstep(.063,.122,abs(cp.x)));
  float cpAA=max(.001,1.06*length(fwidth(cp.xy)));
  float cover=(1.-smoothstep(-cpAA,cpAA,cpEdge))*lower*(1.-smoothstep(.172,.256,abs(cp.x)));
  vec3 baseWool=mix(courier_binding,courier_twill,.44);
  float fibers=.976+.022*flNoise(cp*419.);
  diffuseColor.rgb=mix(diffuseColor.rgb,baseWool*fibers,cover);
  roughnessFactor=mix(roughnessFactor,.88,cover);
  }
  `);
 };
}
