import {fitShardbreakWeather} from './shardbreak-weather.mjs';

// Review-only western crosslight. The existing weather sky stays in the
// same renderer; changes are reversible scene lights, haze and exposure.
export const junctionCrossOffset=Object.freeze([-31,35,54]);
export function buildJunctionCrosslight(scene,sun,renderer){
 const hemis=scene.children.find(o=>o.isHemisphereLight);
 if(!hemis||!sun?.isDirectionalLight||!scene.fog?.isFog)throw Error('Original scene light rig not present');
 const source=fitShardbreakWeather({scene,sun,renderer,preset:'lateCrosslight'});
 const shadow=sun.shadow.camera;
 const old=[shadow.left,shadow.right,shadow.top,shadow.bottom,sun.shadow.normalBias];
 let active=null;
 function toggle(on){
  on=!!on;if(on===active)return;active=on;
  source.enable(on);
  if(on){
   sun.color.set('#ffdbab');sun.intensity=3.62;
   hemis.color.set('#a5c1d8');hemis.groundColor.set('#85816e');hemis.intensity=.82;
   renderer.toneMappingExposure=.98;scene.environmentIntensity=.245;
   scene.fog.color.set('#aabcc6');scene.fog.near=81;scene.fog.far=285;
  }
  const frustum=on?[-39,39,39,-39,.033]:old;
  [shadow.left,shadow.right,shadow.top,shadow.bottom,sun.shadow.normalBias]=frustum;
  shadow.updateProjectionMatrix();
 }
 toggle(false);
 return {toggle,get active(){return active;},sunOffset:junctionCrossOffset,receipt:{
  sceneryOnly:true,geometryUnchanged:true,shadowSpan:78,originalShadowMap:[sun.shadow.mapSize.x,sun.shadow.mapSize.y],sunOffset:junctionCrossOffset,alternateNearFog:81,alternateFarFog:285,newScreenPasses:0
 }};
}
