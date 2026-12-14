import * as T from 'three';
const branchLayers='Curved hardwood canopy stems',terrainLayer='Three broad graded windbreak banks';
const rig='North Oval · track marshals’ field commons and planted infield';
const baseNoise=`
float noh(vec2 q){vec3 p=fract(q.xyx*vec3(.11369,.1031,.13787));p+=dot(p,p.yxz+19.19);return fract((p.x+p.y)*p.z);}
float non(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(noh(i),noh(i+vec2(1,0)),f.x),mix(noh(i+vec2(0,1)),noh(i+vec2(1.)),f.x),f.y);}
`;
const branch=`
 vec3 p=noOvalPos;
 vec3 w=abs(normalize(cross(dFdx(p),dFdy(p))));
 vec2 x=w.x>w.z?vec2(p.z,p.y):vec2(p.x,p.y);
 float crease=non(x*vec2(17.9,2.6)),height=non(x*vec2(.91,.41));
 float split=1.-smoothstep(.075,.127,abs(fract(x.x*7.6+.47*non(x*vec2(2.6,.9))+.18*sin(x.y*2.2))-.5));
 float sc=max(length(dFdx(x)),length(dFdy(x)))*(1.-.5*w.y);
 float rib=height*.43+crease*.39;
 vec3 bark=mix(vec3(.088,.079,.051),vec3(.242,.182,.114),.18+.65*height);
 bark*=.80+.24*crease+.11*rib;
 bark=mix(bark,vec3(.097,.123,.080),smoothstep(.53,.79,non(p.xz*.95))*(1.-smoothstep(.14,1.31,p.y))*.52);
 diffuseColor.rgb=mix(diffuseColor.rgb,bark*(1.-.38*split*(1.-smoothstep(.018,.085,sc))),.89);
 roughnessFactor=.87+.09*crease;
`;
const pasture=`
 vec3 p=noOvalPos;
 float slope=1.-abs(normalize(cross(dFdx(p),dFdy(p))).y);
 float wide=non(p.xz*vec2(.17,.23)),soil=non(p.xz*vec2(1.12,1.61)),cut=non(p.xz*9.4);
 float sc=max(length(dFdx(p.xz)),length(dFdy(p.xz))),micro=1.-smoothstep(.023,.116,sc);
 float tuft=non(p.xz*34.7);
 float stripes=.5+.5*sin(p.z*.89+p.x*.26+2.47*wide);
 float flax=smoothstep(.53,.78,cut*.62+soil*.38)*(.23+.77*stripes);
 vec3 grass=mix(vec3(.102,.148,.083),vec3(.231,.267,.149),wide*.58+.27*stripes);
 vec3 exposed=mix(vec3(.135,.137,.087),vec3(.294,.262,.166),soil*.64+.31*wide);
 grass=mix(grass,exposed,smoothstep(.23,.62,slope)*(.45+.44*soil));
 grass*=.83+.21*soil+.11*cut+.09*tuft*micro;
 grass=mix(grass,vec3(.397,.343,.206),flax*.24);
 diffuseColor.rgb=mix(diffuseColor.rgb,grass,.86);
 roughnessFactor=mix(.92,.98,soil);
`;
const canopy=`
 float z=non(noOvalPos.xz*3.94),w=non(noOvalPos.xz*15.4);
 vec3 shaded=diffuseColor.rgb * (.81+.13*z+.23*w);
 float rim=1.-smoothstep(.21,.75,abs(dot(normalize(normal),normalize(vViewPosition))));
 diffuseColor.rgb=mix(shaded,shaded*vec3(1.16,1.29,1.08),rim*.48);
`;
function paint(old,identity,surface){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|north-oval-hardwood-and-lime-turf-v1|'+identity;
 m.onBeforeCompile=(shader,r)=>{
  old.onBeforeCompile(shader,r);
  shader.vertexShader='varying vec3 noOvalPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec4 worldOval=vec4(position,1.);
   #ifdef USE_INSTANCING
   worldOval=instanceMatrix*worldOval;
   #endif
   noOvalPos=(modelMatrix*worldOval).xyz;
  `);
  const key='#include <normal_fragment_maps>';
  if(!shader.fragmentShader.includes(key))throw Error('No original North Oval PBR surface setup');
  shader.fragmentShader='varying vec3 noOvalPos;\n'+baseNoise+shader.fragmentShader.replace(key,key+'\n{'+surface+'}');
 };
 return m;
}
export function refineNorthOvalTurfAndHardwood(scene){
 const group=scene.getObjectByName(rig),bark=group?.getObjectByName(branchLayers),terrain=group?.getObjectByName(terrainLayer);
 const leaves=group?.getObjectByName('Layered crown sprays visible above the low infield banks');
 if(!bark?.isMesh||!terrain?.isMesh||!leaves?.isInstancedMesh)throw Error('Working Oval lands required before the continuous turf finish');
 const rows=[[bark,'bark',branch],[terrain,'turf',pasture],[leaves,'needle-rim',canopy]].map(([o,k,s])=>[o,o.geometry,o.material,paint(o.material,k,s)]);
 function toggle(on){for(const [o,g,old,next] of rows){if(o.geometry!==g)throw Error('Original Oval meshes must not change');o.material=on?next:old;}}
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,geometryUnchanged:true,enabledFor:'turf, hardwood and canopy surfaces',surfaceCount:rows.length,treesStillRooted:true,noAddedDraws:true,addedColliders:0}};
}
