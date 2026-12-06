import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

// A removable art-review mode. Keep the same geometry, shadows and
// camera; add short-range contact between objects and a softer sky/sun
// balance instead of painting dark strips into every Three.js asset.
export function makeTownContactLight({T,scene,camera,sun,renderer}){
 const hemi=scene.children.find(o=>o.isHemisphereLight);
 if(!hemi)throw Error('Contact-light study needs the existing town sky');
 const previous={fill:hemi.intensity,environment:scene.environmentIntensity,sun:sun.intensity,exposure:renderer.toneMappingExposure};
 hemi.color.set('#b8d0e1');hemi.groundColor.set('#78796c');hemi.intensity=.85;
 scene.environmentIntensity=.29;
 sun.color.set('#ffe0ad');sun.intensity=3.13;
 renderer.toneMappingExposure=.98;
 // Attach explicit resize sizing to the existing camera viewport. No
 // temporal accumulation that would differ between still screenshots.
 const size=renderer.getSize(new T.Vector2());
 const rt=new T.WebGLRenderTarget(size.x,size.y,{type:T.HalfFloatType,depthBuffer:true,samples:2});
 const composer=new EffectComposer(renderer,rt);
 composer.addPass(new RenderPass(scene,camera));
 const ao=new GTAOPass(scene,camera,size.x,size.y);
 const aoParams={radius:.81,distanceExponent:1.32,thickness:.36,distanceFallOff:.80,scale:1,samples:12,screenSpaceRadius:false};
 const denoise={radius:4.0,radiusExponent:1.6,samples:10,depthPhi:2.4,normalPhi:2.1,lumaPhi:2.3};
 ao.updateGtaoMaterial(aoParams);
 ao.updatePdMaterial(denoise);
 ao.blendIntensity=.89;
 const sunOffset=[17.4,15.4,29.0];
 composer.addPass(ao);composer.addPass(new OutputPass());
 const resize=()=>{
  const w=innerWidth,h=innerHeight;
  renderer.setSize(w,h,false);composer.setSize(w,h);
  camera.aspect=w/h;camera.updateProjectionMatrix();composer.render();
 };
 addEventListener('resize',resize,{passive:true});
 return {
  sunOffset,
  render:()=>composer.render(),
  receipt:{technique:'view-space ground-truth ambient occlusion, denoised',artPreviewOnly:true,sunOffset,radiusMeters:aoParams.radius,aoSamples:aoParams.samples,blend:ao.blendIntensity,denoise:denoise.samples,previous,after:{fill:hemi.intensity,environment:scene.environmentIntensity,sun:sun.intensity,exposure:renderer.toneMappingExposure},explicitTarget:[size.x,size.y],nativePerformanceMeasured:false,nativeMaterialsChanged:false}
 };
}
