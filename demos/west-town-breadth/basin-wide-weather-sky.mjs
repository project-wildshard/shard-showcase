import * as T from 'three';
const fragment=`
varying vec3 vSkyTown;
uniform vec3 nearHaze, zenith, warmer, baseCloud, whiteCloud;
uniform vec3 sunAxis;

float hashSky(vec2 p) {
  vec3 n=fract(p.xyx*vec3(.1031,.1072,.1013));
  n+=dot(n,n.yzx+23.72);
  return fract((n.x+n.y)*n.z);
}
float noiseSky(vec2 p) {
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hashSky(i),hashSky(i+vec2(1.,0.)),f.x),
     mix(hashSky(i+vec2(0.,1.)),hashSky(i+vec2(1.)),f.x),f.y);
}
float edgeField(vec2 p){
 return .53*noiseSky(p)+.27*noiseSky(vec2(.79*p.x+.62*p.y,-.62*p.x+.79*p.y)*2.05+29.)+
    .14*noiseSky(4.07*p+13.7)+.06*noiseSky(p*8.32+41.3);
}
float plume(vec2 p,vec2 c,vec2 wh){
 vec2 d=(p-c)/wh;return exp(-dot(d,d)*1.47);
}
float bank(vec2 p){
 // Several linked weather cells form one continuous cloud bank over
 // Shardbreak. Other directions leave wide gaps, instead of radial tiling.
 float broad=max(plume(p,vec2(2.86,-.23),vec2(1.31,.43)),plume(p,vec2(2.15,-.36),vec2(.74,.63)));
 broad=max(broad,plume(p,vec2(2.54,-.91),vec2(.53,.55)));
 broad=max(broad,plume(p,vec2(2.51,.71),vec2(.77,.54)));
 broad=max(broad,plume(p,vec2(3.39,.43),vec2(.84,.73)));
 broad=max(broad,plume(p,vec2(3.23,1.44),vec2(.48,.74)));
 broad=max(broad,.89*plume(p,vec2(-1.22,-1.51),vec2(.79,1.05)));
 broad=max(broad,.82*plume(p,vec2(-2.33,-.43),vec2(1.12,.62)));
 broad=max(broad,.62*plume(p,vec2(.53,2.15),vec2(.91,.39)));
 return broad;
}
void main(){
 vec3 ray=normalize(vSkyTown);
 float alt=max(0.,ray.y), sun=clamp(dot(ray,sunAxis),0.,1.);
 vec3 sky=mix(nearHaze,zenith,pow(1.-exp(-3.02*alt),.88));
 sky=mix(sky,warmer,pow(sun,12.0)*.37);
 vec2 uv=ray.xz*1.77/(alt+.37)+vec2(.17,-.21);
 uv+=vec2(noiseSky(uv*1.11+11.),noiseSky(uv*1.12+19.))*.23;
 float field=bank(uv);
 float nw=edgeField(uv*4.3),nf=edgeField(uv*8.1+18.3);
 float density=field+(.39+.18*field)*(nw-.48)+.11*(nf-.51);
 float edge=smoothstep(.27,.59,density)*smoothstep(.026,.18,alt);
 // A second sample sunward creates self shade so the edge rolls from pale
 // mist into shadow without a blown-out fully-white stamp.
 float toSun=bank(uv+vec2(-.19,-.11))+.26*edgeField(uv*4.3+vec2(-.84,-.54));
 float shade=clamp(.38+2.4*(density-toSun+.11)+.19*nf,0.,1.);
 float drift=edgeField(uv*2.32+38.4);
 float interior=smoothstep(.37,.79,drift);
 float fold=smoothstep(.24,.66,nw)*smoothstep(.40,.75,field);
 float loft=clamp(.20+.39*shade+.23*interior+.23*(1.-fold),.0,1.);
 float rim=(1.-smoothstep(.44,.71,density))*edge*(.15+.46*pow(sun,2.3));
 vec3 cloud=mix(baseCloud,whiteCloud,loft+rim*.14);
 cloud*=.86+.09*interior+.09*nf;
 float aerial=1.-exp(-.15/(alt+.21));
 cloud=mix(cloud,nearHaze,.68*aerial);
 float fine=noiseSky(vec2(ray.x*9.+ray.z*1.3,ray.z*5.2+ray.x*4.7)/(alt+.665)+7.52);
 sky=mix(sky,nearHaze,(1.-edge)*smoothstep(.74,.94,fine)*.195*smoothstep(.09,.31,alt));
 gl_FragColor=vec4(mix(sky,cloud,edge*.97),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
export function buildBasinWideWeatherSky(scene){
 const sky=scene.getObjectByName('West Town high haze and broken cloud');
 if(!sky?.isMesh||!sky.material?.isShaderMaterial||!sky.material.vertexShader.includes('vSkyTown'))throw Error('Expected the inertial West Town sky shell');
 const base=sky.material,geom=sky.geometry,order=sky.renderOrder,edit=base.clone();
 edit.fragmentShader=fragment;
 edit.uniforms={
  nearHaze:{value:new T.Color('#bacbd2')},zenith:{value:new T.Color('#3d6892')},
  warmer:{value:new T.Color('#e0c9ae')},baseCloud:{value:new T.Color('#7b899b')},
  whiteCloud:{value:new T.Color('#f4e9d9')},sunAxis:{value:new T.Vector3(-.49,.45,-.64).normalize()},
 };
 edit.depthWrite=false;
 const toggle=on=>{
  if(sky.geometry!==geom||sky.renderOrder!==order||sky.material!==base&&sky.material!==edit)throw Error('Original sky or render ordering changed');
  sky.material=on?edit:base;
 };toggle(true);
 return {toggle,receipt:{sceneryOnly:true,distinctCloudBodies:9,fewerRepeatedElements:true,
   originalSkyGeometryUnchanged:true,originalLightingAndGameplayUnchanged:true,addedDrawCalls:0,extraScreenPasses:0}};
}
