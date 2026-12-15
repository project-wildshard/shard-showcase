// One meter-based, seamless PBR finish shared between the survey outposts.
// Weather stains run downward; high-frequency porosity fades before aliasing.
const preserve='#include <normal_fragment_maps>';
export function finishArcMasonry(material,{patina=.28,weather=1}={}){
 const previous=material.onBeforeCompile.bind(material),priorKey=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=shader=>{
  previous(shader);
  shader.uniforms.arcPatina={value:patina};shader.uniforms.arcWeather={value:weather};
  shader.vertexShader='varying vec3 vArcMasonry;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvArcMasonry=position;');
  shader.fragmentShader=`
  varying vec3 vArcMasonry;
  uniform float arcPatina,arcWeather;
  float arcCrustHash(vec3 q){
   q=fract(q*vec3(.1081,.1149,.09287));q+=dot(q,q.xzy+31.32);
   return fract((q.x+q.y)*q.z);
  }
  float arcCrustNoise(vec3 q){
   vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
   return mix(mix(mix(arcCrustHash(i),arcCrustHash(i+vec3(1,0,0)),f.x),
    mix(arcCrustHash(i+vec3(0,1,0)),arcCrustHash(i+vec3(1,1,0)),f.x),f.y),
   mix(mix(arcCrustHash(i+vec3(0,0,1)),arcCrustHash(i+vec3(1,0,1)),f.x),
    mix(arcCrustHash(i+vec3(0,1,1)),arcCrustHash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  `+shader.fragmentShader.replace(preserve,preserve+`
  {
   vec3 p=vArcMasonry;
   float span=max(length(dFdx(p)),length(dFdy(p)));
   float weatherScale=1.-smoothstep(.18,1.7,span),grainScale=1.-smoothstep(.014,.082,span);
   float chroma=clamp((diffuseColor.r-diffuseColor.b)*5.,0.,1.);
   float stone=arcCrustNoise(p*2.3),channels=arcCrustNoise(p*vec3(1.7,.19,1.7)+13.);
   float spots=arcCrustNoise(p*vec3(2.53,.98,2.53)+3.);
   float seams=abs(.53-arcCrustNoise(p*vec3(.71,1.4,.71)+stone*.35));
   float darkStain=smoothstep(.58,.81,channels)*smoothstep(.27,.7,spots);
   float pores=arcCrustNoise(p*39.7+spots);
   float relief=(.32*stone+.49*pores*grainScale-.15*smoothstep(.0,.075,.075-seams))*.021*weatherScale;
   vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);
   vec3 gx=cross(vy,normal),gy=cross(normal,vx);
   float determinant=dot(vx,gx);
   if(abs(determinant)>0.0000001){
    vec3 slope=sign(determinant)*(dFdx(relief)*gx+dFdy(relief)*gy);
    normal=normalize(abs(determinant)*normal-slope);
   }
   float iron=weatherScale*smoothstep(.62,.82,spots)*smoothstep(.41,.78,channels);
   float salt=weatherScale*smoothstep(.67,.89,stone+.16*spots)*(1.-darkStain);
   float tint=1.+arcWeather*((stone-.45)*.16+(pores-.51)*.39*grainScale-.24*darkStain-.11*(1.-smoothstep(.018,.064,seams)))*weatherScale;
   diffuseColor.rgb*=tint;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.205,.109,.040),iron*.28*arcWeather);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.224,.267,.257),salt*.29*arcWeather);
   float oxide=clamp(darkStain*1.45+salt*.24,0.,1.)*arcPatina*weatherScale;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.044,.119,.113),oxide*(.42+.58*chroma));
   roughnessFactor=clamp(roughnessFactor+(.19*darkStain-.22*stone)*weatherScale, .28, .98);
  }
  `);
 };
 material.customProgramCacheKey=()=>priorKey()+':arc-worked-stone-v1';
 return material;
}
