// Named art-direction presets. The comparison camera uses the exact
// same road, scene bounds and eye height, with no post-painted changes.
export function tuneWardLight({T,scene,sun,renderer}){
 const hemi=scene.children.find(o=>o.isHemisphereLight);
 hemi.color.set('#b5cdda');hemi.groundColor.set('#8b806e');hemi.intensity=.81;
 scene.environmentIntensity=.238;
 sun.color.set('#ffe1af');sun.intensity=3.25;
 scene.fog.color.set('#b8c4bc');scene.fog.near=68;scene.fog.far=195;
 renderer.toneMappingExposure=.991;
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.00013;sun.shadow.radius=1.75;
 Object.assign(sun.shadow.camera,{left:-28,right:28,top:24,bottom:-24,near:.26,far:111});sun.shadow.camera.updateProjectionMatrix();
 const sky=scene.children.find(o=>o.name==='West Town high haze and broken cloud');
 if(sky){sky.material.uniforms.cool.value=new T.Color('#6689a4');sky.material.uniforms.warm.value=new T.Color('#bdc8ce');}
 return {sunOffset:[30,20.9,14.6],sky:'clear cool bounce, broken high cloud',shadowMap:[2048,2048],nativeChange:false};
}
