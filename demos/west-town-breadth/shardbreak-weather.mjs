import * as T from 'three';

const presets={
 afterRain:{sun:'#ffdbad',intensity:3.0,offset:[-56,28,-30],sky:'#b1cce9',ground:'#7c8370',fill:.77,environment:.23,exposure:1.04,fog:'#aab4b6',near:104,far:380,cloud:.54,drift:2.18},
 lateCrosslight:{sun:'#ffcc8e',intensity:3.38,offset:[-56,22,48],sky:'#8dacd8',ground:'#80796a',fill:.86,environment:.27,exposure:1.00,fog:'#a8aeb6',near:116,far:398,cloud:.62,drift:6.52},
};
const cloudGLSL=`
float wsHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11167,.13787));a+=dot(a,a.yxz+23.74);return fract((a.x+a.y)*a.z);}
float wsNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wsHash(i),wsHash(i+vec2(1.,0.)),f.x),mix(wsHash(i+vec2(0.,1.)),wsHash(i+1.),f.x),f.y);}
float wsCloud(vec2 p){
 mat2 M=mat2(.82,-.57,.57,.82);
 vec2 w=vec2(wsNoise(p*.34),wsNoise(p*.41+18.));
 p=p+1.23*(w-.50);
 return .57*wsNoise(p)+.24*wsNoise(M*p*1.96)+.12*wsNoise(p*4.42)+.05*wsNoise(M*p*9.73)+.02*wsNoise(M*p*17.65);
}
`;
export function fitShardbreakWeather({scene,sun,renderer,preset='afterRain'}){
 const q=presets[preset];if(!q)throw Error('Unknown Shardbreak weather '+preset);
 const sky=scene.getObjectByName('West Town high haze and broken cloud');
 const hemi=scene.children.find(o=>o.isHemisphereLight);
 if(!sky||!hemi||!sun.isDirectionalLight||!scene.fog)throw Error('Expected original town lights');
 const old={material:sky.material,sun:sun.color.clone(),sunIntensity:sun.intensity,upper:hemi.color.clone(),lower:hemi.groundColor.clone(),fill:hemi.intensity,environment:scene.environmentIntensity,exposure:renderer.toneMappingExposure,fogColor:scene.fog.color.clone(),near:scene.fog.near,far:scene.fog.far};
 const mat=new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{sunDir:{value:new T.Vector3(...q.offset).normalize()},cover:{value:q.cloud},drift:{value:q.drift}},
  vertexShader:`varying vec3 weatherDir;
   void main(){weatherDir=position;vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=c.xyww;}`,
  fragmentShader:`varying vec3 weatherDir;
   uniform vec3 sunDir;
   uniform float cover,drift;
   ${cloudGLSL}
   void main(){
    vec3 dir=normalize(weatherDir);
    float y=max(0.,dir.y),edge=smoothstep(.012,.21,y);
    vec3 atmosphere=mix(vec3(.524,.590,.621),vec3(.137,.267,.419),pow(clamp(y*1.44,0.,1.),.59));
    float sunDot=max(0.,dot(dir,sunDir));
    atmosphere+=vec3(.38,.22,.11)*pow(sunDot,13.)*exp(-y*.87);
    vec2 p=dir.xz*vec2(1.61,2.27)/(y+.167)+vec2(drift,4.56);
    float n=wsCloud(p),nLit=wsCloud(p+sunDir.xz*.14);
    float vol=smoothstep(cover-.02,cover+.105,n)*edge;
    float lighting=clamp(.38+2.45*(n-nLit)+.36*n+.22*sunDot,0.,1.);
    vec3 lowCloud=mix(vec3(.294,.352,.431),vec3(.71,.70,.67),lighting);
    vec3 highCloud=vec3(.81,.81,.80)+vec3(.23,.13,.04)*pow(sunDot,4.);
    vec3 clouds=mix(lowCloud,highCloud,smoothstep(cover+.047,cover+.21,n));
    vec3 c=mix(atmosphere,clouds,vol);
    c+=vec3(6.65,3.83,1.65)*smoothstep(.99946,.99986,sunDot)*(.81-.72*vol);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
 });
 const enable=on=>{
  sky.material=on?mat:old.material;
  sun.color.set(on?q.sun:old.sun);sun.intensity=on?q.intensity:old.sunIntensity;
  hemi.color.set(on?q.sky:old.upper);hemi.groundColor.set(on?q.ground:old.lower);
  hemi.intensity=on?q.fill:old.fill;
  scene.environmentIntensity=on?q.environment:old.environment;
  renderer.toneMappingExposure=on?q.exposure:old.exposure;
  scene.fog.color.set(on?q.fog:old.fogColor);
  scene.fog.near=on?q.near:old.near;scene.fog.far=on?q.far:old.far;
 };
 enable(true);
 return {sunOffset:q.offset,originalSkyMaterial:old.material,enable,
  receipt:{preset,sunOffset:q.offset,exposure:q.exposure,sunIntensity:q.intensity,visibility:[q.near,q.far],changesCollision:false,changesGeometry:false}};
}
