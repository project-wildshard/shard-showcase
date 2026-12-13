import * as T from 'three';
import {fitShardbreakWeather} from './shardbreak-weather.mjs';
// Review-only aerial perspective in the same physical camera. Integrating
// the view ray through a low layer leaves ridge tops readable while the
// town's ground-level departures sit in the same air.
export const morningOffset=[-45,32,-37];
const layerHeight=10.5,baseDensity=.0104;
export function morningAirFactor(cameraY,surfaceY,distance){
 const h0=Math.max(0,cameraY)/layerHeight,h1=Math.max(0,surfaceY)/layerHeight,dy=h1-h0;
 const means=Math.abs(dy)<.006?Math.exp(-.5*(h0+h1)):(Math.exp(-h0)-Math.exp(-h1))/dy;
 const t=T.MathUtils.smoothstep(distance,34,132);
 return 1-Math.exp(-Math.max(0,distance-28)*baseDensity*(.133+.867*means)*t);
}
const aerial=`
#ifdef USE_FOG
 {
   vec3 eye=-vViewPosition;
   float d=length(eye);
   float endY=cameraPosition.y+dot(viewMatrix[1].xyz,eye);
   float h0=max(0.,cameraPosition.y)/10.5,h1=max(0.,endY)/10.5,dy=h1-h0;
   float a=abs(dy)<.006?exp(-.5*(h0+h1)):(exp(-h0)-exp(-h1))/dy;
   float optical=max(0.,d-28.)*.0104*(.133+.867*a)*smoothstep(34.,132.,d);
   float haze=min(.92,1.-exp(-optical));
   vec3 air=mix(fogColor*vec3(.99,1.016,1.033),fogColor*vec3(1.028,1.015,.981),smoothstep(19.,42.,endY)*.63);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,air,haze);
 }
#endif
`;
export function buildZoneMorningAir({scene,sun,renderer}){
 const source=fitShardbreakWeather({scene,sun,renderer,preset:'afterRain'});
 const hemis=scene.children.find(o=>o.isHemisphereLight);
 const base=new Map();
 scene.traverse(o=>{
  if(!o.isMesh)return;
  const mats=Array.isArray(o.material)?o.material:[o.material];
  for(const m of mats)if(m?.isMeshStandardMaterial&&m.fog!==false&&!base.has(m)){
    const compile=m.onBeforeCompile,cache=m.customProgramCacheKey,oldKey=cache.call(m);
    const hook=(shader,r)=>{compile.call(m,shader,r);
     shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',aerial);
    };
    const key=()=>oldKey+'/wildshard-zone-morning-air-v1';
    base.set(m,{compile,cache,hook,key});
  }
 });
 if(!base.size)throw Error('No physically shaded scene materials for aerial perspective');
 let on=null;
 function enable(active){
  active=!!active;if(on===active)return;
  on=active;
  source.enable(active);
  if(active){
   sun.color.set('#ffe4b7');sun.intensity=3.43;
   hemis.color.set('#a6c1e3');hemis.groundColor.set('#7a7967');hemis.intensity=.79;
   scene.environmentIntensity=.231;renderer.toneMappingExposure=1.01;
   scene.fog.color.set('#bcc4c4');
  }
  for(const [m,o] of base){m.onBeforeCompile=active?o.hook:o.compile;m.customProgramCacheKey=active?o.key:o.cache;m.needsUpdate=true;}
 }
 enable(false);
 return {enable,get active(){return on;},sunOffset:morningOffset,receipt:{sceneryOnly:true,geometryChanged:false,layerHeight,baseDensity,sunOffset:morningOffset,materials:base.size,screenPasses:0,newVaryings:0}};
}
