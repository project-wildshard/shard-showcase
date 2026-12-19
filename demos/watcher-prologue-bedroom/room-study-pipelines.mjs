import * as T from 'three';
import {windowIrradiance} from './room-study-window-light.mjs';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';

// Independent light responses and post stacks, authored for the four visual
// references. These are original treatments, not the games' proprietary shaders.
const urban=`
 float diffuseBand = .12 + .27*smoothstep(.22,.27,dotNL)
                           + .53*smoothstep(.54,.58,dotNL)
                           + .08*smoothstep(.86,.91,dotNL);
 vec3 irradiance = mix(dotNL,diffuseBand,watcherDirectional) * directLight.color;
`;
const airy=`
 float wrap = saturate((dot(geometryNormal,directLight.direction)+.32)/1.32);
 vec3 irradiance = mix(dotNL,pow(wrap,1.37),watcherDirectional) * directLight.color;
`;
const cel=`
 float band = .13 + .33*step(.29,dotNL)+.52*step(.58,dotNL);
 vec3 irradiance = mix(dotNL,band,watcherDirectional) * directLight.color;
`;
export const lookPipelines=[
 {name:'Urban banded diffuse / enamel specular',model:urban,tone:T.AgXToneMapping,ev:1.15,ao:.61,env:.10,rough:(m)=>m.metalness>.1?Math.min(.56,m.roughness):m.roughness},
 {name:'Crafted continuous PBR / grounded contact',model:null,tone:T.ACESFilmicToneMapping,ev:1.15,ao:.88,env:.32},
 {name:'Lavender wrapped diffuse / highlight bloom',model:airy,tone:T.AgXToneMapping,ev:1.21,ao:.28,env:.16,bloom:[.105,.59,1.12]},
 {name:'Cobalt gamut / hard cel bands / drawn edges',model:cel,tone:T.NeutralToneMapping,ev:1.19,ao:0,env:0,ink:true}
];

export function lightMaterials(room,exterior,n){
 const p=lookPipelines[n],seen=new Set();
 for(const root of [room,exterior]){
  root.traverse(o=>{
   if(!o.isMesh)return;
   for(const m of Array.isArray(o.material)?o.material:[o.material]){
    if(!m?.isMeshStandardMaterial||m.transparent||seen.has(m))continue;
    seen.add(m);
    if(p.rough)m.roughness=p.rough(m);
    const isInterior=root===room;
    if(!p.model&&!isInterior)continue;
    const hook=m.onBeforeCompile,key=m.customProgramCacheKey();
    const replacement='float watcherDirectional = 0.0;\n'+T.ShaderChunk.lights_physical_pars_fragment
     .replace('vec3 irradiance = dotNL * directLight.color;',p.model)
     .replace('reflectedLight.directSpecular += irradiance * specularBRDF',
      'reflectedLight.directSpecular += dotNL * directLight.color * '+(p.ink?'.12':'1.0')+' * specularBRDF');
    m.onBeforeCompile=function(shader,renderer){
     hook.call(this,shader,renderer);
     if(isInterior)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',
      windowIrradiance(n)+'\n#include <lights_fragment_end>');
     if(p.model)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_pars_fragment>',replacement)
      .replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace(
       'getDirectionalLightInfo( directionalLight, directLight );',
       'getDirectionalLightInfo( directionalLight, directLight ); watcherDirectional = 1.0;'));

    };
    m.customProgramCacheKey=()=>['watcher-look-v3',n,isInterior,key].join(':');
   }
  });
 }
 if(!p.ink)return;
 // Graphic accents follow the actual geometry, so they occlude and move
 // correctly from the desk or the reverse camera. Don't outline every seam.
 const accents=[];
 const candidates=/^Cel angular full-width|^Cel lacquered angular|^Cel ash desktop|^Cel pedestal flat|^Stationery drawer flush|^Chamfered cobalt|^Folded steel cantilever|^Steam-bent backrest|^Horizontal door casing|^High cobalt storage shelf|^Exposed squared maple/;
 room.traverse(o=>{if(o.isMesh&&candidates.test(o.name))accents.push(o);});
 const line=new T.LineBasicMaterial({color:0x2a2239,transparent:true,opacity:.60,depthWrite:false,toneMapped:false});
 for(const mesh of accents){
  const contour=new T.LineSegments(new T.EdgesGeometry(mesh.geometry,24),line);
  contour.name='Selected cel ink edge';contour.renderOrder=3;mesh.add(contour);
 }
}

export function addGlow(p){
 return p.bloom?new UnrealBloomPass(new T.Vector2(400,250),...p.bloom):null;
}
