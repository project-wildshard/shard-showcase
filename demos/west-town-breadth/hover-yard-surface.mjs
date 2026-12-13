import * as T from 'three';

const target='zone_paving_precise_footprint_and_Park_Gate_route';
const scopedBounds=[-234,0,112,-100,0,234];

export function rebuildHoverYardSurface({base}){
 const surface=base.getObjectByName(target);
 if(!surface?.isMesh||Array.isArray(surface.material))throw Error('Missing native HOVER floor');
 surface.updateWorldMatrix(true,false);
 const b=new T.Box3().setFromObject(surface,true);
 if([...b.min.toArray(),...b.max.toArray()].some((n,i)=>Math.abs(n-scopedBounds[i])>.03))throw Error('Native HOVER floor datum moved');
 const original=surface.material,geometry=surface.geometry,paint=original.clone();
 paint.customProgramCacheKey=()=>original.customProgramCacheKey()+'/hover-yard-surface-v1';
 paint.onBeforeCompile=(s,renderer)=>{
  original.onBeforeCompile(s,renderer);
  s.fragmentShader=`
float hYdHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1191,.1077));q+=dot(q,q.yzx+23.42);return fract((q.x+q.y)*q.z);}
float hYdNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hYdHash(i),hYdHash(i+vec2(1.,0.)),f.x),mix(hYdHash(i+vec2(0.,1.)),hYdHash(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 {
  // Reconstruct world position from the existing view-position varying.
  // Keeping the varying budget unchanged matters on the combined preview.
  vec3 viewP=-vViewPosition;
  vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,viewP),dot(viewMatrix[1].xyz,viewP),dot(viewMatrix[2].xyz,viewP));
  vec2 p=w.xz;
  float fw=max(length(dFdx(p)),length(dFdy(p)));
  float fine=1.-smoothstep(.025,.15,fw);
  float f1=hYdNoise(p*vec2(.095,.084)),f2=hYdNoise(p*.56+2.41);
  float edge=1.-smoothstep(0.,7.13,p.y-112.+2.40*(f1-.50)+1.37*(f2-.50));
  float west=1.-smoothstep(-174.0,-144.5,p.x);
  float north=1.-smoothstep(188.,220.,p.y);
  float nearSteps=(1.-smoothstep(1.6,14.2,abs(p.x+207.35)))*(1.-smoothstep(31.,45.,abs(p.y-142.)));
  float apron=smoothstep(.28,.72,nearSteps);
  float strip=smoothstep(.27,.83,hYdNoise(p*vec2(.134,.446)+7.11));
  float legacyBand=1.-smoothstep(9.1,18.5,abs(p.x+155.4));
  float region=west*north*(.81+.15*strip);
  vec2 deckCell=(p+vec2(.022*sin(p.y*17.),.031*cos(p.x*21.)))/vec2(.71,.53);
  deckCell.x+=.48*mod(floor(deckCell.y),2.);
  vec2 side=fract(deckCell);side=min(side,1.-side)*vec2(.71,.53);
  float mortar=1.-smoothstep(.016,.046+min(fw*.23,.046),min(side.x,side.y));
  float f3=hYdNoise(p*13.2),f4=hYdNoise(p*47.7);
  vec3 flint=mix(vec3(.19,.158,.103),vec3(.366,.307,.20),hYdHash(floor(deckCell)+8.28));
  flint=mix(flint,flint*.52,mortar*.81);
  vec3 sandy=mix(vec3(.217,.179,.118),vec3(.377,.308,.214),.22+.61*f1);
  sandy*=.86+.36*f2+.14*f3+fine*.14*(f4-.49);
  vec3 verge=mix(vec3(.136,.170,.096),vec3(.261,.281,.152),.22+.74*f2);
  vec3 ground=mix(sandy,verge,edge*(.68-.39*legacyBand));
  vec3 tone=mix(ground,flint*(.89+.30*f3),apron*.87);
  diffuseColor.rgb=mix(diffuseColor.rgb,tone,region);
  roughnessFactor=mix(roughnessFactor,clamp(.91-.16*apron+.036*strip,.72,.96),region);
 }
 `);
 };
 const toggle=on=>{surface.material=on?paint:original;};
 toggle(true);
 if(surface.geometry!==geometry)throw Error('Native hover travel surface was changed');
 return {toggle,receipt:{originalSurface:target,originalBounds:scopedBounds,width:134,depth:122,visualScope:'west/north apron, procedural stone and sandy verge',addedVaryings:0,sceneryOnly:true}};
}
