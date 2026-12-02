import * as T from 'three';

// WSC-KIT-011: texture only. This replaces neither vertices nor collision.
// Color is generated in global meters so seams line up across the three donors.
export function fitChannelFinish(launch,enabled=true){
 const floor=new T.Color('#384f52'),concrete=new T.Color('#8d7860'),blue=new T.Color('#408078');
 const gold=new T.Color('#d1a165'),teal=new T.Color('#80aa9e');
 const ids=[];
 launch.traverse(o=>{
  if(!o.isMesh)return;
  const isCenter=/flat_center/i.test(o.name),name=o.material?.name??'';
  if(!isCenter&&!/orange/i.test(name))return; // Preserve original steel coping.
  if(!isCenter&&/darkorange/i.test(name))return; // Preserve transverse original seams.
  ids.push(o.name);
  if(!enabled)return;
  const m=o.material.clone();o.material=m;m.roughness=.87;m.metalness=.02;
  const useFloor=isCenter?1:0;
  m.customProgramCacheKey=()=> 'cinderline-meter-v1-'+useFloor;
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{floorTint:{value:floor},baseTint:{value:concrete},blueTint:{value:blue},edgeTint:{value:gold},paintTint:{value:teal},channelMode:{value:useFloor}});
   shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 finishP;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nfinishP=(modelMatrix * vec4(transformed,1.)).xyz;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 finishP;uniform vec3 floorTint,baseTint,blueTint,edgeTint,paintTint;uniform float channelMode;
    float hp(vec2 p){return fract(sin(dot(p,vec2(123.17,317.59)))*43758.5453);}
    float np(vec2 p){vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hp(k),hp(k+vec2(1,0)),f.x),mix(hp(k+vec2(0,1)),hp(k+vec2(1,1)),f.x),f.y);}
   `).replace('#include <color_fragment>',`#include <color_fragment>
    float z=finishP.z,u=abs(finishP.x+220.);
    float aggregate=np((finishP.xz+vec2(finishP.y*.19,0.))*48.);
    float mineral=np(finishP.xz*.54)*.64+np(finishP.xz*3.83)*.36;
    float weather=clamp(.84+.23*aggregate+.12*mineral,0.,1.15);
    float chip=smoothstep(.17,.64,np(finishP.xz*18.))*.71+.28;
    float shoulder=smoothstep(8.7,8.97,u)*(1.-smoothstep(12.1,12.3,u));
    float rim=smoothstep(12.33,12.41,u)*(1.-smoothstep(12.68,12.74,u));
    float inner=smoothstep(4.19,4.25,u)*(1.-smoothstep(4.69,4.75,u));
    float dashes=1.-smoothstep(.66,.77,abs(fract((z-120.)*.25)-.5)*2.);
    vec3 wall=mix(baseTint,blueTint,shoulder*(.77+.18*chip));
    wall=mix(wall,edgeTint,(rim*.85+inner*.49*dashes)*chip);
    float floorEdge=smoothstep(3.22,3.25,u)*(1.-smoothstep(3.38,3.40,u));
    vec3 bed=mix(floorTint,paintTint,floorEdge*dashes*chip*.47);
    diffuseColor.rgb=mix(wall,bed,channelMode)*weather;
   `);
  };
 });
 return ids;
}
