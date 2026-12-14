// Water dynamics expressed directly on the older water surfaces. Static
// shadow maps stay valid, and motion is reproducible at a given timestamp.
const declarations=`
varying vec3 eastFlowPoint;
uniform float eastFlowSeconds;
float coldH(vec2 v){vec3 t=fract(v.xyx*vec3(.1031,.0967,.1379));t+=dot(t,t.yzx+31.2);return fract((t.x+t.y)*t.z);}
float coldN(vec2 v){vec2 a=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(coldH(a),coldH(a+vec2(1,0)),f.x),mix(coldH(a+vec2(0,1)),coldH(a+1.),f.x),f.y);}
`;
const falling=`
 vec3 u=eastFlowPoint;
 float t=eastFlowSeconds;
 vec2 plane=vec2(field.x*6.12,u.y*1.81+3.41*t);
 float ribbon=coldN(plane*vec2(1.71,.32)+vec2(.12*sin(t*.7),.27));
 float wave=coldN(plane*vec2(2.77,.48)+ribbon*.72);
 float trail=(.5+.5*sin(field.x*94.2+6.2*ribbon+wave*1.7));
 float edge=smoothstep(.13,.82,abs(field.x-.50)*2.);
 float legible=1.-smoothstep(.032,.143,max(length(dFdx(u)),length(dFdy(u))));
 float foam=smoothstep(.63,.88,ribbon*.57+wave*.31+trail*.23);
 vec3 aqua=mix(vec3(.091,.239,.236),vec3(.235,.373,.361),.55+.34*ribbon);
 vec3 froth=mix(vec3(.315,.463,.455),vec3(.721,.859,.808),.2+.47*edge+.33*trail);
 diffuseColor.rgb=mix(aqua,froth,foam*.77+.24*edge)*( .77+.21*ribbon+.12*trail*legible);
 roughnessFactor=mix(.19,.51,foam*.65+.22*edge);
 normal=normalize(normal+mat3(viewMatrix)*vec3(.028*wave,.018*ribbon,.070*(trail-.5))*legible);
`;
const level=`
 vec2 p=eastFlowPoint.xz;
 float t=eastFlowSeconds;
 vec2 w=vec2(dot(p,vec2(.94,.33)),dot(p,vec2(-.33,.94)));
 float bandsA=sin(2.77*w.y+.68*w.x-t*1.42+3.2*coldN(w*.19));
 float bandsB=sin(4.19*w.x-1.71*w.y-t*2.65+coldN(w*.31)*3.3);
 float bandsC=cos(9.17*w.y+1.08*w.x+t*1.75+1.1*coldN(w*.65));
 float coldFine=1.-smoothstep(.05,.23,max(length(dFdx(p)),length(dFdy(p))));
 float lap=.41*bandsA+.29*bandsB+.10*bandsC*coldFine;
 normal=normalize(normal+mat3(viewMatrix)*vec3(.048*bandsA+.022*bandsB,0.,.037*bandsB+.016*bandsC*coldFine));
 float eyeDot=abs(dot(normalize(normal),normalize(vViewPosition)));
 float sky=pow(1.-eyeDot,3.2);
 diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.7,.88,.88),vec3(.246,.397,.409),sky*.68);
 diffuseColor.rgb*=.89+.18*lap;
 roughnessFactor=mix(.33,.13,clamp(.35+.50*sky+.20*lap,0.,1.));
`;
export function addShardbreakWaterMotion(scene){
 const rows=[
  ['Cliff spillway 1',falling],['Cliff spillway 2',falling],
  ['Water surface triangulated from native terrain contours',level]
 ];
 const seconds={value:0};
 const source=rows.map(([name,shader])=>{
  const o=scene.getObjectByName(name);
  if(!o?.isMesh||!o.material?.isMeshStandardMaterial)throw Error('Signed East water surface missing '+name);
  const original=o.material,m=original.clone();
  m.customProgramCacheKey=()=>original.customProgramCacheKey()+'|shardbreak-water-motion-v1|'+name;
  m.onBeforeCompile=(s,r)=>{
   original.onBeforeCompile(s,r);s.uniforms.eastFlowSeconds=seconds;
   const begin='#include <begin_vertex>',normal='#include <normal_fragment_maps>';
   s.vertexShader='varying vec3 eastFlowPoint;\n'+s.vertexShader.replace(begin,begin+'\neastFlowPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
   // Run after the donor normal and color treatment to preserve both.
   s.fragmentShader=declarations+s.fragmentShader.replace('#include <lights_physical_fragment>','{'+shader+'}\n#include <lights_physical_fragment>');
   if(!s.fragmentShader.includes(normal)||!s.fragmentShader.includes('uniform float eastFlowSeconds'))throw Error('Existing East PBR fragments are required');
  };
  return [o,o.geometry,original,m];
 });
 function toggle(on){
  for(const [o,g,original,m] of source){
   if(o.geometry!==g)throw Error('The original water sheet or native ponds changed');
   o.material=on?m:original;
  }
 }
 function time(t){
  if(!Number.isFinite(t))throw Error('Expected a finite water playback time');
  seconds.value=((t%3600)+3600)%3600;
  return seconds.value;
 }
 toggle(true);
 return {toggle,time,receipt:{nativeWaterGeometryUnchanged:true,surfaces:source.length,originalFalls:2,originalPondSurfaces:1,
  separatelyPacedFoamAndRipples:true,addedDraws:0,addedColliders:0}};
}
