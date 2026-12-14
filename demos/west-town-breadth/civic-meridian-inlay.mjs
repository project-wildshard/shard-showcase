/*
 * The Beacon surveyors' meridian. Mineral/metal inlays are part of the existing
 * flagstone shader, not decals or co-planar planes. Reference origin is the
 * signed obelisk center; the sighting line shares the carriageway's axis.
 */
const CENTER_X=-34, OUTER_RADIUS=5.86;
export function buildCivicMeridianInlay(scene){
 const ground=scene.getObjectByName('Fitted civic paving and four-sided stone plinth');
 if(!ground?.isMesh||!ground.material?.isMeshStandardMaterial||!ground.geometry.attributes.color)
  throw Error('The Civic fitted flagstone render mesh is required');
 const source=ground.material,geom=ground.geometry,mat=source.clone();
 mat.name='Civic fitted flagstone with surveyors’ inlaid meridian';
 const active={value:1};
 mat.customProgramCacheKey=()=>source.customProgramCacheKey()+'|beacon-meridian-01';
 mat.onBeforeCompile=function(s,r){
  source.onBeforeCompile.call(source,s,r);
  const token='#include <roughnessmap_fragment>';
  if(!s.fragmentShader.includes('varying vec3 civicSurface;')||!s.fragmentShader.includes(token))
   throw Error('Unknown Civic flagstone shader; cannot install the meridian');
  s.uniforms.civicMeridian=active;
  s.fragmentShader='uniform float civicMeridian;\n'+s.fragmentShader.replace(token,token+`
   if (civicMeridian > 0.0) {
    vec2 p=civicSurface.xz-vec2(${CENTER_X.toFixed(1)},0.0);
    float r=length(p), ax=abs(p.x), az=abs(p.y);
    float aa=max(.009, min(.083, length(fwidth(p))*.56));
    // Retain the stone faces and upper bevels, not the shaded joint-bed. The
    // original tiles sit variously at 0.028–0.043 m, so use a softer cut-in.
    float core=smoothstep(.018,.031,civicSurface.y)*(1.-smoothstep(.12,.18,civicSurface.y));
    float a=atan(p.y,p.x);
    float angleAbs=abs(fract((a+3.14159265)*5.09295818+.5)-.5);
    float quarterAbs=abs(fract((a+3.14159265)*.63661977+.5)-.5);
    float distanceOuter=abs(r-${OUTER_RADIUS.toFixed(2)});
    float ring=1.-smoothstep(.193-aa,.193+aa,distanceOuter);
    float lip=1.-smoothstep(.033-aa*.45,.033+aa*.48,abs(r-5.67));
    float inner=1.-smoothstep(.042-aa*.6,.042+aa*.6,abs(r-4.61));
    float ticks=(1.-smoothstep(.038,.105,angleAbs))*
      smoothstep(5.10-aa,5.10+aa,r)*(1.-smoothstep(5.62-aa,5.62+aa,r));
    float diamond=(1.-smoothstep(.25-aa,.25+aa,abs(r-5.31)+quarterAbs*4.5));
    float sail=1.-smoothstep(.045-aa*.55,.045+aa*.55,abs(ax*.47+az-3.99));
    sail*=smoothstep(3.52,3.8,r)*(1.-smoothstep(4.52,4.68,r));
    float lobe=1.-smoothstep(.12-aa,.12+aa,abs(ax-az));
    lobe*=smoothstep(3.88,4.08,r)*(1.-smoothstep(5.06,5.18,r));
    float stem=(1.-smoothstep(.25-aa,.25+aa,az))*smoothstep(5.78,6.24,ax)*(1.-smoothstep(18.5,21.,ax));
    float pin=(1.-smoothstep(.033-aa*.5,.033+aa*.5,abs(az-.17)))*smoothstep(5.83,6.33,ax)*(1.-smoothstep(14.9,18.1,ax));
    // Copper tone is deliberately dull, brighter at repeated cut edges,
    // never uniformly mirror-like or self-luminous.
    float pits=sin(p.x*171.3+p.y*146.7)*cos(p.x*93.9-p.y*109.7)*
      (1.-smoothstep(.018,.065,aa));
    float tide=.50+.29*sin(p.x*1.7+p.y*.8)*sin(p.y*1.3-p.x*1.4);
    float quartz=clamp(dot(diffuseColor.rgb,vec3(.39,.51,.1))/.27,.58,1.33);
    vec3 dark=mix(vec3(.034,.055,.057),vec3(.065,.084,.085),tide)*quartz;
    vec3 brass=mix(vec3(.202,.117,.042),vec3(.351,.227,.102),tide)*quartz;
    brass*=1.+pits*.17;
    float ink=clamp(max(ring,max(stem,lobe*.75))*core,0.,1.);
    float gold=clamp(max(max(lip,inner*.80),max(max(ticks*.78,diamond),max(sail*.69,pin)))*core,0.,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,dark,ink*.92);
    diffuseColor.rgb=mix(diffuseColor.rgb,brass,gold*.94);
    roughnessFactor=mix(roughnessFactor,.70,gold*.82);
   }
  `);
 };
 ground.material=mat;
 const toggle=on=>{
  if(ground.geometry!==geom||ground.material!==mat)
   throw Error('Native Civic paving attachments changed during comparison');
  active.value=on?1:0;
 };
 return {root:ground,toggle,receipt:{nativePavingAndGeometryUnchanged:true,existingStoneJointsPreserved:true,
   addedDrawCalls:0,addedColliders:0,outerDiameterMeters:OUTER_RADIUS*2,center:[CENTER_X,0],
   axis:'Main Street to civic gate',radialNotches:32}};
}
