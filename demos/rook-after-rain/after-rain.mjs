import * as T from 'three';

const valueNoise=`
float hash21(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
float n2(vec2 p){
 vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
 return mix(mix(hash21(i),hash21(i+vec2(1,0)),u.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),u.x),u.y);
}`;
const skyShader=`
varying vec3 vSky;
uniform vec3 horizon,zenith,cloud;
`+valueNoise+`
void main(){
 vec3 ray=normalize(vSky);
 float h=max(0.,ray.y);
 vec2 p=ray.xz/(.16+h);
 float v=.58*n2(p*vec2(2.75,1.36)+vec2(2.9,7.8))+.26*n2(p*vec2(5.1,3.5)+2.)+.12*n2(p*8.1+3.9)+.04*n2(p*22.);
 float directional=pow(max(0.,dot(normalize(ray.xz),normalize(vec2(.92,-.36)))),6.0);
 vec3 clear=mix(horizon,zenith,smoothstep(0.,.62,pow(h,.69)));
 vec3 bank=mix(cloud,zenith,.34*smoothstep(.0,.54,h));
 float body=smoothstep(.32,.63,v + .12*smoothstep(.12,.76,h));
 float copper=directional*exp(-h*7.8);
 vec3 afterglow=mix(vec3(.155,.085,.105),vec3(.53,.237,.135),directional);
 clear+=afterglow*copper*.82;
 vec3 c=mix(clear,bank,body*.91);
 c+=afterglow*copper*smoothstep(.48,.62,v)*.24;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
const glints=`
float warmGlint(vec3 p,vec3 towards,vec3 n,vec3 lamp,float width){
 vec3 toL=lamp-p;
 float len=length(toL);
 vec3 mirror=reflect(-towards,n);
 vec3 ref=toL/max(len,.01);
 float align=max(0.,dot(mirror,ref));
 float line=pow(align,width);
 return line/(1.0+len*len*.10);
}`;
function wet(m,lights){
 const prior=m.onBeforeCompile.bind(m),baseKey=m.customProgramCacheKey.bind(m);
 m.customProgramCacheKey=()=>baseKey()+'|after-rain-film-v1';
 m.onBeforeCompile=(s,r)=>{
  prior(s,r);
  s.uniforms.rainLampA={value:lights[0]};s.uniforms.rainLampB={value:lights[1]};s.uniforms.rainLampC={value:lights[2]};
  s.vertexShader='varying vec3 vRainWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vRainWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader='varying vec3 vRainWorld; uniform vec3 rainLampA,rainLampB,rainLampC;\n'+valueNoise+glints+'\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 rainUV=vRainWorld.xz;
   float basin=n2(rainUV*vec2(1.56,3.35)+.171);
   float runoff=n2(rainUV*vec2(2.33,1.57)+1.9);
   float fleck=n2(rainUV*16.9+7.8);
   float film=smoothstep(.37,.79,basin*.73+runoff*.23+fleck*.04);
   diffuseColor.rgb*=mix(.78,.49,film);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.31,film*.84);
  `).replace('#include <opaque_fragment>',`
   vec3 towards=normalize(cameraPosition-vRainWorld);
   vec3 n=normalize(vec3(.032*(fleck-.5),1.,.06*(runoff-.5)));
   float fresnel=pow(1.0-max(0.,towards.y),4.0);
   vec3 cool=vec3(.099,.137,.235)*(.4+.6*runoff);
   float warm=warmGlint(vRainWorld,towards,n,rainLampA,34.)+
              warmGlint(vRainWorld,towards,n,rainLampB,48.)*.78+
              warmGlint(vRainWorld,towards,n,rainLampC,32.)*.84;
   outgoingLight+=film*fresnel*(cool*.72+vec3(.82,.335,.086)*warm);
   #include <opaque_fragment>
  `);
 };
 m.needsUpdate=true;
}
export function relight({scene,sky,sun,layers}){
 const haze=new T.Color('#6f7e9d');
 scene.background.set('#707c98');
 scene.fog.color.copy(haze);scene.fog.near=24;scene.fog.far=64;
 // Reuse the v501 shadow map, tone-mapping exposure and every fixture position but one.
 sun.position.set(19.2,15.5,-15.4);sun.target.position.set(2,1,-2);
 sun.intensity=1.33;sun.color.set('#ffd1a9');sun.shadow.normalBias=.028;
 scene.environmentIntensity=.38;
 for(const o of scene.children)if(o.isHemisphereLight){o.color.set('#a0baf4');o.groundColor.set('#5d5c6c');o.intensity=.99;}
 const u=sky.material.uniforms;
 u.horizon.value.set('#777d9f');u.zenith.value.set('#303f68');u.cloud.value.set('#34435f');
 sky.material.fragmentShader=skyShader;sky.material.needsUpdate=true;
 scene.updateMatrixWorld(true);
 const targets=[];
 let warmFill=null;
 scene.traverse(o=>{
  if(o.isPointLight){
   const p=o.getWorldPosition(new T.Vector3());
   o.color.set('#ffc37d');
   if(p.z>5&&p.x<-.7){warmFill=o;return;}
   o.intensity*=2.9; o.distance*=1.36;
   if(p.z<-4)targets.push(p);
  }
 });
 if(!warmFill||targets.length<3)throw Error('Pinned lamp positions not found');
 const gate=new T.Vector3(20.45,2.41,-4.32);
 warmFill.position.copy(warmFill.parent.worldToLocal(gate.clone()));warmFill.color.set('#ffc27b');
 warmFill.intensity=20;warmFill.distance=5.7;
 // More light from the already-booked lamps rather than geometry billboards.
 const boosted=new Set();
 scene.traverse(o=>{
  if(!o.isMesh)return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(boosted.has(m)||!m.emissiveIntensity||!m.emissive||!m.emissive.getHex())continue;
   boosted.add(m);
   if(m.emissiveIntensity>=1.2){m.emissive.set('#ff9e4d');m.emissiveIntensity*=1.75;}
  }
 });
 const glintA=targets.reduce((a,b)=>a.x<b.x?a:b),glintB=targets.reduce((a,b)=>a.x>b.x?a:b);
 for(const o of layers.children)wet(o.material,[glintA,glintB,gate]);
 return {relit:true,groundMaterials:layers.children.length,fixtureSources:targets.length+1,sameExposure:true,sky:'procedural dusk overcast',wetLook:'analytic ground highlight, no reflected scene or rain simulation'};
}
