// Continuous physical grain in metres; octave weights disappear before the
// swells get finer than a pixel. The same microheight drives roughness and
// bump, including the wet pockets on the concourse rather than gloss over all.
export const HARBOR_STONE_GLSL=`
float hsHash(vec2 q){vec3 z=fract(q.xyx*vec3(.0973,.1031,.11369));z+=dot(z,z.yzx+33.24);return fract((z.x+z.z)*z.y);}
float hsNoise(vec2 q){
 vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
 return mix(mix(hsHash(i),hsHash(i+vec2(1.,0.)),f.x),mix(hsHash(i+vec2(0.,1.)),hsHash(i+1.),f.x),f.y);
}
vec4 hsSurface(vec3 p,vec3 n,float fw){
 vec2 face=mix(vec2(abs(n.z)>abs(n.x)?p.x:p.z,p.y),p.xz,smoothstep(.56,.89,abs(n.y)));
 vec2 warp=vec2(hsNoise(face*.81),hsNoise(face*.58+56.));
 float sheet=.64*hsNoise(face*vec2(.72,.38)+warp*.78)+.36*hsNoise(face*vec2(2.62,1.45)-warp*.41);
 float span=1.-smoothstep(.056,.225,fw),fine=1.-smoothstep(.013,.070,fw);
 float pores=hsNoise(face*18.3+warp*.45),chip=hsNoise(face*vec2(5.61,9.30)+warp*.60);
 float cleft=smoothstep(.77,.93,.60*chip+.40*pores)*span;
 float veins=smoothstep(.74,.88,.5+.5*sin(face.y*16.+warp.x*9.9+2.2*sheet))*smoothstep(.38,.71,sheet)*span;
 float algae=smoothstep(.59,.76,.72*hsNoise(face*.46+11.)+.28*hsNoise(face*3.09-8.));
 float tone=.77+.48*sheet+.13*(chip-.5)*span+.12*(pores-.5)*fine+.15*veins-.16*cleft;
 float micro=.030*(sheet-.5)+.010*(chip-.5)*span+.003*(pores-.5)*fine-.010*cleft;
 return vec4(tone,micro,clamp(.89-.24*algae+.11*cleft,.60,.98),algae);
}
vec3 hsNormal(vec3 original,float amount,vec3 viewPosition){
 vec3 dx=dFdx(-viewPosition),dy=dFdy(-viewPosition);
 vec3 r=cross(dy,original),s=cross(original,dx);
 float det=dot(dx,r);
 return abs(det)<1.e-10?original:normalize(abs(det)*original-sign(det)*(dFdx(amount)*r+dFdy(amount)*s));
}
`;
export function coatColdwaterAshlar(m,{weight=1}={}){
 m.onBeforeCompile=shader=>{
  shader.uniforms.harborMicro={value:weight};
  shader.vertexShader='varying vec3 harborObject;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n harborObject=position;');
  shader.fragmentShader='varying vec3 harborObject;uniform float harborMicro;\n'+HARBOR_STONE_GLSL+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 gx=dFdx(harborObject),gy=dFdy(harborObject);
   vec3 gn=normalize(cross(gx,gy)+vec3(0.,1.e-10,0.));
   vec4 hs=hsSurface(harborObject,gn,max(length(gx),length(gy)));
   diffuseColor.rgb*=hs.x*mix(vec3(1.),vec3(.66,.84,.69),hs.w*.57);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=hsNormal(normal,hs.y*harborMicro,vViewPosition);
   roughnessFactor=hs.z;
  `);
 };
 m.customProgramCacheKey=()=>'frostglass-ashlar-metric-w1144';
 return m;
}
export const harborDaylight=(x,z)=>{const a=Math.hypot((x+198683)/310,(z-23364)/214),t=Math.max(0,Math.min(1,(a-.28)/.70));return 1-t*t*(3-2*t);};
