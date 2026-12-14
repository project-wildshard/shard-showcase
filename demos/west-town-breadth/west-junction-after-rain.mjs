import * as T from 'three';
import {junctionApproachPoints} from './west-junction-approach-walk.mjs';
const joins=junctionApproachPoints.slice(1).map(([x,z],i)=>{
 const [u,v]=junctionApproachPoints[i];
 return `lane=min(lane,wrsSegment(p,vec2(${u.toFixed(3)},${v.toFixed(3)}),vec2(${x.toFixed(3)},${z.toFixed(3)})));`;
}).join('\n');
const glsl=`
float wrsH(vec2 p){vec3 q=fract(p.yxx*vec3(.1013,.1151,.1391));q+=dot(q,q.zyx+19.7);return fract((q.x+q.y)*q.z);}
float wrsN(vec2 p){vec2 g=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wrsH(g),wrsH(g+vec2(1,0)),f.x),mix(wrsH(g+vec2(0,1)),wrsH(g+vec2(1,1)),f.x),f.y);}
float wrsSegment(vec2 p,vec2 a,vec2 b){vec2 c=b-a;return length(p-a-c*clamp(dot(p-a,c)/dot(c,c),0.,1.));}
`;
function afterRain(old,tag){
 const m=old.clone();
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|west-junction-catching-rain-v2-'+tag;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.fragmentShader=glsl+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {
    vec3 ev=-vViewPosition;
    vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,ev),dot(viewMatrix[1].xyz,ev),dot(viewMatrix[2].xyz,ev));
    vec2 p=w.xz;
    if(p.x>-204. && p.x<-142. && p.y>-124. && p.y<-79. && w.y<.26){
     float lane=100.;
     ${joins}
     float a=wrsN(p*vec2(.121,.234)+vec2(12.62,5.14));
     float b=wrsN(p*vec2(.56,.81)+vec2(9.1,27.1));
     float c=wrsN(p*vec2(2.18,1.69));
     float edge=1.-smoothstep(3.20,10.55,lane);
     float route=(1.-smoothstep(-143.,-139.,p.x))*smoothstep(-204.,-194.2,p.x);
     float drip0=1.-smoothstep(.75,2.84,wrsSegment(p,vec2(-168.6,-103.1),vec2(-177.4,-93.55)));
     float drip1=1.-smoothstep(.87,3.11,wrsSegment(p,vec2(-189.2,-98.1),vec2(-188.5,-89.3)));
     float wet=clamp(route*(.62+.61*b)*edge+.52*max(drip0,drip1),0.,1.);
     float hole=smoothstep(.62,.88,.40*a+.38*b+.23*c+.21*max(drip0,drip1));
     float temperate=smoothstep(.27,.74, .29*b+.47*a+.24*c);
     float water=clamp(hole*wet*1.52,0.,1.);
     float fine=1.-smoothstep(.018,.11,max(length(dFdx(p)),length(dFdy(p))));
     vec3 pebbles=diffuseColor.rgb*mix(vec3(.43,.58,.62),vec3(.35,.48,.53),temperate);
     diffuseColor.rgb=mix(diffuseColor.rgb,pebbles,.89*wet);
     vec3 sheen=mix(vec3(.056,.106,.122),vec3(.126,.188,.201),a);
     float littleRill=wrsN(p*vec2(7.1,9.7));
     diffuseColor.rgb=mix(diffuseColor.rgb,sheen,water*(.68+.23*littleRill));
     roughnessFactor=mix(roughnessFactor,.36+.31*c,wet*.77);
     roughnessFactor=mix(roughnessFactor,.25+.21*a,water*.87);
     normal=normalize(normal+vec3(.034*(littleRill-.5),.032*(c-.5),0.)*fine*wet);
    }
   }`);
 };
 return m;
}
export function buildWestJunctionAfterRain(scene,base,yards){
 const expected=['WIP_precinct_ground','MOVERS_|_Station_observation_path'];
 const donors=expected.map(n=>base.getObjectByName(n));
 const root=scene.getObjectByName('West Junction · tandem pressure and filtration courts');
 const plaza=root?.getObjectByName('Rebuilt block limestone');
 if(!root||!plaza?.isMesh||yards?.length!==2||donors.some(x=>!x?.isMesh))throw Error('Signed road and both pressure court foundations required');
 const meshes=[...donors,plaza],stock=meshes.map(x=>({mesh:x,material:x.material,g:x.geometry,paint:afterRain(x.material,x.name)}));
 function toggle(on){
  for(const {mesh,g,material,paint} of stock){
   if(g!==mesh.geometry)throw Error('Original West route damaged');
   mesh.material=on?paint:material;
  }
 }
 toggle(true);
 return {toggle,receipt:{nativeMeshesRestoredExactlyWhenOff:stock.length,sceneryLengthMetres:45.38,
  nativeOriginalGeometryRetained:true,puddlesAreShadingOnly:true,newDraws:0,newColliders:0}};
}
