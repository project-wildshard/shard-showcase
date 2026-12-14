import * as T from 'three';
import {junctionApproachPoints} from './west-junction-approach-walk.mjs';

const path=[[-170.2,-92.0],[-176.5,-89.0],...junctionApproachPoints.slice(4),[-193.5,-97.0],[-192.65,-102.0]];
const shader=`
float jafHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1137,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float jafNoise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(jafHash(a),jafHash(a+vec2(1,0)),b.x),mix(jafHash(a+vec2(0,1)),jafHash(a+vec2(1.)),b.x),b.y);}
float jafDistance(vec2 p,vec2 a,vec2 b){vec2 t=b-a;return length(p-a-t*clamp(dot(p-a,t)/dot(t,t),0.,1.));}
vec3 jafStone(vec2 p,float angle,float fine,float course){
 vec2 g=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;
 float iy=floor(g.y/course),offset=.68*mod(iy,2.)+jafHash(vec2(iy,3.))*.39;
 vec2 cell=vec2(g.x+offset*course,g.y)/vec2(1.64*course,course);
 vec2 id=floor(cell), uv=fract(cell);
 float taper=jafNoise(p*18.5)*.17;
 float edge=min(min(uv.x,1.-uv.x)*1.43,min(uv.y,1.-uv.y));
 float px=max(length(dFdx(p)),length(dFdy(p)));
 float joint=1.-smoothstep(.023+.026*taper,.071+.018*taper+min(px*1.62,.10),edge);
 float edgeLift=exp(-37.*pow(abs(edge-.073),1.34));
 float bedding=jafNoise(vec2(p.x*1.13+p.y*.38,p.y*6.7)), scatter=jafHash(id);
 vec3 stone=mix(vec3(.177,.176,.144),vec3(.364,.317,.229),scatter*.71+bedding*.25);
 stone=mix(stone,vec3(.108,.112,.092),joint*.86);
 return stone*(.91+.16*fine+.15*edgeLift+.15*bedding);
}
`;
const expressions=path.slice(1).map(([x,z],i)=>{
 const [u,v]=path[i];
 return `d=min(d,jafDistance(q,vec2(${u.toFixed(3)},${v.toFixed(3)}),vec2(${x.toFixed(3)},${z.toFixed(3)})));`;
}).join('\n');
function inject(old,name,scope){
 const m=old.clone();
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|junction-connected-approach-v1|'+name;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const k='#include <metalnessmap_fragment>';
  if(!s.fragmentShader.includes(k))throw Error('No native PBR stage for Junction approach');
  const world=`
    vec3 pv=-vViewPosition;
    vec3 world=cameraPosition+vec3(dot(viewMatrix[0].xyz,pv),dot(viewMatrix[1].xyz,pv),dot(viewMatrix[2].xyz,pv));
    vec2 q=world.xz;
    float grain=jafNoise(q*28.3)*(1.-smoothstep(.021,.114,max(length(dFdx(q)),length(dFdy(q)))));
    `;
  s.fragmentShader=shader+s.fragmentShader.replace(k,'{'+world+scope+'}\n'+k);
 };
 return m;
}
export function buildWestJunctionApproachFabric(base){
 const terrain=base.getObjectByName('WIP_precinct_ground');
 const road=base.getObjectByName('MOVERS_|_Station_observation_path');
 if(!terrain?.material?.isMeshStandardMaterial||!road?.material?.isMeshStandardMaterial||!road.material.name.startsWith('MOVERS approach gravel'))throw Error('Expected original West road donors');
 const roadBox=new T.Box3().setFromObject(road,true);
 if(Math.abs(roadBox.min.x+168)>.06||Math.abs(roadBox.min.z+94)>.08)throw Error('Native approach lane no longer matches');
 const native=[[terrain,terrain.geometry,terrain.material],[road,road.geometry,road.material]];
 const look=[
  inject(native[0][2],'meadow-handoff',`
  float nativePlane=1.-smoothstep(.033,.083,abs(world.y));
  if(q.x< -164.&&q.x> -200.&&q.y> -110.&&q.y< -82.&&nativePlane>.01){
   float d=100.;
   ${expressions}
   float erosion=jafNoise(q*.64);
   float core=1.-smoothstep(1.56,2.19,d-(erosion-.55)*.38);
   float edge=1.-smoothstep(2.05,3.28,d-(erosion-.51)*1.06);
   float ends=(1.-smoothstep(-166.8,-164.4,q.x))*smoothstep(-106.4,-101.3,q.y);
   vec3 rock=jafStone(q,.20,grain,.69);
   vec3 shoulder=mix(vec3(.139,.165,.106),vec3(.288,.250,.172),erosion*.80+grain*.16);
   float track=ends*nativePlane;
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(shoulder,rock,core),max(core,edge*.74)*track);
   roughnessFactor=mix(roughnessFactor,.87-.13*erosion,core*track);
  }
  `),
  inject(native[1][2],'native-gravel',`
   float lateral=abs(q.y+92.);
   float t=1.-smoothstep(1.77,1.98,lateral);
   float crop=1.-smoothstep(-145.,-126.,q.x);
   float earth=jafNoise(q*vec2(1.09,.73));
   vec3 dirt=mix(vec3(.159,.152,.107),vec3(.316,.259,.165),earth*.74+grain*.16);
   float loam=smoothstep(1.09,1.90,lateral);
   vec3 core=jafStone(q,.016,grain,.69);
   float wheel=exp(-22.*pow(abs(lateral-.88),2.));
   core*=1.-.125*wheel;
   core=mix(core,dirt,loam*(.56+.42*earth));
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(dirt,core,t),crop*.93);
   roughnessFactor=mix(roughnessFactor,.91-.17*wheel,crop);
  `)
 ];
 const toggle=b=>{
  native.forEach(([o,g,m],i)=>{
   if(g!==o.geometry)throw Error('Original observation path or terrain changed');
   o.material=b?look[i]:m;
  });
 };
 toggle(true);
 return {toggle,receipt:{nativeGeometryUnchanged:true,roadRestoredToOriginalWhenOff:true,addedDrawCalls:0,addedColliders:0,
  roadWidth:+(roadBox.max.z-roadBox.min.z).toFixed(2),continuousDressedShoulderPoints:path.length}};
}
