import * as T from 'three';
export const civicCloudUniforms=Object.freeze({layerOctaves:4,secondaryOctaves:3,originalSkyDrawCalls:1,newSkyDrawCalls:0});
const fragment=`
varying vec3 vSkyTown;
uniform vec3 skyHorizon,skyZenith,sunBleach,cumulusShade,cumulusSun;
uniform vec3 keyDirection;
float civSkyHash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1087,.13793));a+=dot(a,a.yxz+21.771);
 return fract((a.x+a.y)*a.z);
}
float civSkyNoise(vec2 p){
 vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(civSkyHash(i),civSkyHash(i+vec2(1.,0.)),f.x),mix(civSkyHash(i+vec2(0.,1.)),civSkyHash(i+vec2(1.)),f.x),f.y);
}
float civSkyLayer(vec2 p){
 mat2 turn=mat2(.86,.51,-.51,.86);
 float a=.48*civSkyNoise(p);
 p=turn*p*2.1+vec2(5.8,-3.2);
 a+=.26*civSkyNoise(p);
 p=turn*p*1.98+vec2(-2.1,9.1);
 a+=.16*civSkyNoise(p);
 p=turn*p*2.12+vec2(9.7,4.2);
 a+=.10*civSkyNoise(p);
 return a;
}
float civSkyVeil(vec2 p){
 return .59*civSkyNoise(p)+.29*civSkyNoise(p*2.13+9.1)+.12*civSkyNoise(p*4.18-2.32);
}
void main(){
 vec3 d=normalize(vSkyTown);float h=max(d.y,0.0);
 vec3 c=mix(skyHorizon,skyZenith,pow(1.-exp(-3.4*h),.76));
 float directional=max(.0,dot(d,keyDirection));
 c=mix(c,sunBleach,(.23*pow(directional,5.2)+.10*pow(directional,22.0))*(.9+.10*h));
 vec2 map=(d.xz+vec2(.024,-.041))*(1.67/(h+.135))+vec2(10.65,-4.24);
 map+=vec2(civSkyNoise(map*.53),civSkyNoise(map*.54+9.15))*.3;
 float bulk=civSkyLayer(map),lightMap=civSkyLayer(map+vec2(-.103,-.043));
 float altitude=smoothstep(.016,.17,h);
 float fog=1.-exp(-.083/(h+.115));
 float broad=smoothstep(.49,.66,bulk);
 float edge=clamp(.55+(bulk-lightMap)*5.8,0.,1.);
 float bright=smoothstep(.25,.77,edge);
 vec3 underside=mix(cumulusShade,cumulusSun,.20+.72*bright);
 vec3 cumulus=mix(underside,skyHorizon,min(.62,fog));
 float cirrus=civSkyVeil(vec2(d.x*7.2+d.z*1.3,d.x*2.+d.z*13.)/(h+.63)+vec2(-4.2,7.5));
 float haze=smoothstep(.59,.82,cirrus)*(1.-broad)*smoothstep(.035,.55,h);
 c=mix(c,cumulusSun,haze*.31);
 c=mix(c,cumulus,broad*altitude*.94);
 c+=.05*pow(directional,28.)*(1.-broad);
 gl_FragColor=vec4(c,1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;

export function buildCivicCloudCeiling(scene){
 const sky=scene.getObjectByName('West Town high haze and broken cloud');
 if(!sky?.isMesh||!sky.material?.isShaderMaterial||!sky.material.vertexShader.includes('vSkyTown'))throw Error('Expected the verified inertial West Town skydome');
 const old=sky.material,geometry=sky.geometry,order=sky.renderOrder;
 const next=old.clone();
 next.fragmentShader=fragment;
 next.uniforms={
  skyHorizon:{value:new T.Color('#b9ccd4')},skyZenith:{value:new T.Color('#32679a')},sunBleach:{value:new T.Color('#dfc5a8')},
  cumulusShade:{value:new T.Color('#859caf')},cumulusSun:{value:new T.Color('#eee5d3')},
  keyDirection:{value:new T.Vector3(-.49,.45,-.64).normalize()}
 };
 next.depthWrite=false;
 const toggle=on=>{if(sky.geometry!==geometry||sky.renderOrder!==order)throw Error('Original inertial skydome changed');sky.material=on?next:old;};
 toggle(true);
 return {toggle,receipt:{...civicCloudUniforms,sceneryOnly:true,originalSkyGeometryUnchanged:true,originalTerrainAndGameplayUnchanged:true,extraScreenPasses:0}};
}
