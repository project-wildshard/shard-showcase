import * as T from 'three';
// Diffuse pigment is defined on local anatomical landmarks. The orbital
// shading is wash pigment; the actual lid surfaces and lashes cast light.
export function nariComplexion(tone){
 const mat=new T.MeshPhysicalMaterial({color:tone,roughness:.56,specularIntensity:.35,ior:1.40,clearcoat:.035,clearcoatRoughness:.48,side:T.DoubleSide});
 mat.customProgramCacheKey=()=>'inkpetal-porcelain-complexion-1';
 mat.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 nariP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nnariP=position*1000.;');
 sh.fragmentShader='varying vec3 nariP;float npBlob(vec2 p,vec2 c,vec2 a){vec2 q=(p-c)/a;return exp(-dot(q,q));}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 p=nariP;float ax=abs(p.x),gate=smoothstep(32.,68.,p.z);vec2 q=vec2(ax,p.y);
  float cheek=npBlob(q,vec2(46.,-13.),vec2(22.,16.)),temple=npBlob(q,vec2(60.,21.),vec2(15.,28.));
  diffuseColor.rgb*=mix(vec3(1.0),vec3(1.085,.82,.83),gate*(.43*cheek+.13*temple+.15*npBlob(q,vec2(0.,-18.),vec2(13.,14.))));
  float t=clamp((ax-15.)/32.,0.,1.),arc=sin(t*3.14159),ey=9.5+4.0*t+7.4*pow(max(0.,arc),.68);
  float eyeGate=gate*smoothstep(14.,21.,ax)*(1.-smoothstep(45.,53.,ax));
  float smoke=exp(-pow((p.y-ey-1.1)/(2.7+3.4*t),2.))*eyeGate;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.61,.38,.44),smoke*(.34+.23*t));
  float browT=clamp((ax-15.)/39.,0.,1.),browY=35.6+3.1*sin(3.14159*browT)-4.4*browT;
  float w=(.75+1.6*pow(max(0.,sin(3.14159*browT)),.51))*(1.09-.4*browT);
  float brow=smoothstep(14.,19.,ax)*(1.-smoothstep(49.,54.,ax))*(1.-smoothstep(w*.62,w+1.1,abs(p.y-browY)))*gate;
  float fibre=1.27*(ax-p.y*mix(.28,1.3,browT));float hair=.5+.5*cos(6.283*fibre+.46*sin(7.*fibre));
  hair=mix(hair,.53,smoothstep(.2,.7,fwidth(fibre)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.039,.037),brow*(.68+.21*hair));
  float mouth=clamp(ax/24.,0.,1.),curve=sqrt(max(0.,1.-mouth*mouth));
  float seam=-47.7+1.5*mouth*mouth;
  float hi=seam+curve*(3.5+2.3*exp(-pow((ax-6.7)/4.5,2.)));
  float lo=seam-curve*(4.7+.8*exp(-pow(ax/11.,2.)));
  float pigment=gate*(1.-smoothstep(19.7,24.,ax))*smoothstep(lo-1.,lo+1.4,p.y)*(1.-smoothstep(hi-1.4,hi+.9,p.y));
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.07,.58,.66),vec3(.83,.46,.55),smoothstep(seam-1.2,seam+1.3,p.y)),pigment*.79);
  float wet=exp(-pow((p.y-seam)/.84,2.))*(1.-smoothstep(13.,23.,ax))*gate;diffuseColor.rgb*=1.-.21*wet;
  float nares=npBlob(q,vec2(9.4,-24.3),vec2(3.2,1.6))*gate;diffuseColor.rgb*=1.-.29*nares;
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor-=.13*pigment+.04*npBlob(q,vec2(5.,-12.),vec2(10.,16.))*gate;`);};return mat;
}
