import * as T from 'three';
import {finish} from './garment-finish.mjs';

// Cut-coordinate twill: unlike world-space noise, the warp and weft travel
// with each facing and turn with the bias-cut side panels.
export function stratosTwill(pigment,bias=0,ink=false,binding=false){
 const color=new T.Color(pigment),m=new T.MeshPhysicalMaterial({color,side:T.DoubleSide,metalness:0,
  roughness:ink?.62:.70,ior:1.44,specularIntensity:ink?.47:.36,sheen:ink?.36:.29,
  sheenColor:ink?0x80b2ab:0xc3b099,sheenRoughness:.69,anisotropy:ink?.47:.22,anisotropyRotation:bias});
 m.userData.surfaceUV=true;
 m.customProgramCacheKey=()=>'stratos-bias-twill-v1';
 m.onBeforeCompile=shader=>{
  shader.uniforms.stCloth={value:new T.Vector3(Math.cos(bias),Math.sin(bias),ink?1:0)};
  shader.uniforms.stBinding={value:binding?1:0};
  shader.vertexShader='varying vec2 stPattern;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstPattern=uv;');
  shader.fragmentShader=`varying vec2 stPattern;
   uniform vec3 stCloth; uniform float stBinding;
   vec2 stThread(vec2 p){return p*vec2(258.,100.);}
   float stHash(vec2 a){vec3 t=fract(vec3(a.xyx)*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   // u/v are the points on the sewn pattern, stable under camera and motion.
   vec2 q=stPattern-.5;vec2 axes=vec2(q.x*stCloth.x-q.y*stCloth.y,q.x*stCloth.y+q.y*stCloth.x);
   q=stThread(axes);
   vec2 aa=1.-smoothstep(vec2(.18),vec2(.73),fwidth(q));
   vec2 ribs=.5+.5*cos(q*6.2831853);
   vec2 micro=mix(vec2(.5),ribs*ribs,aa);
   float cycle=mix(.54,step(1.,mod(floor(q.x)+2.*floor(q.y),4.)),min(aa.x,aa.y));
   float stInterlace=mix(micro.x,micro.y,cycle);
   float mellow=sin(27.0*axes.x+sin(axes.y*9.4)*.27);
   float drawn=sin(axes.y*60.+axes.x*31.4);
   float ring=sin(axes.x*2.8+axes.y*4.1);
   float fiber=stHash(floor(q))*min(aa.x,aa.y);
   diffuseColor.rgb*=.967+.079*stInterlace+.016*mellow+.016*drawn+.013*fiber;
   float bandEdge=min(stPattern.x,1.-stPattern.x);
   float handEdge=stBinding*(1.-smoothstep(.028,.052,bandEdge));
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.54,.44,.37),handEdge*.86);
   diffuseColor.rgb*=mix(vec3(1.018,.988,.936),vec3(.88,1.046,1.062),stCloth.z*.49+.15*ring);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor-.15*stInterlace-.06*min(aa.x,aa.y)*ribs.y+.038*mellow,.46,.81);
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   float microLift=.00021*(stInterlace-.5)+.000070*drawn;
   vec3 bx=dFdx(-vViewPosition),by=dFdy(-vViewPosition);
   vec3 lx=cross(by,normal),ly=cross(normal,bx);
   normal=normalize(normal-1.63*(lx*dFdx(microLift)+ly*dFdy(microLift))/max(.00000001,abs(dot(bx,lx))));
  `);
 };
 return m;
}

// A single flattened brass latch; interleaving split tails hook into one tab.
// All dimensions are laid on the local front bias rather than a floating object.
export function sailClasp(parent,base,{surface,strip}){
 const metal=finish(0xb08657,'bronze');metal.metalness=.80;metal.roughness=.39;
 const recess=finish(0x4a322a,'hide'),highlight=finish(0xe0c49b,'bronze');highlight.roughness=.31;highlight.metalness=.83;
 const points=(f,n=33)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const backing=(u,v)=>{const q=u-.5,h=v-.5;return base(.039*q*(1-.15*Math.abs(h)),.062*h-.013*q,.0019);};
 surface(parent,recess,backing,19,25).name='Stratos / inset sail-latch tab';
 for(const side of [-1,1]){
  const blade=(u,v,d=0)=>{
   const x=side*(.0105*Math.cos(Math.PI*v)-.001+(u-.5)*.009*Math.sin(Math.PI*v)**.77);
   const y=(v-.5)*.0435+side*.00175*(1-2*u);
   return base(x,y,.0028+.0014*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+d);
  };
  surface(parent,metal,blade,13,28).name='Stratos / interlocking shell of the single sail clasp';
  strip(parent,highlight,points(v=>blade(side>0?.23:.77,.058+.875*v,.00035)),.00042);
 }
 strip(parent,metal,points(t=>base(.007*(t-.5),.003*Math.sin(Math.PI*t),.0042),15),.00075);
}
