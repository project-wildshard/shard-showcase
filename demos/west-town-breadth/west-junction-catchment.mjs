import * as T from 'three';
const env='wildshard-west-junction-catchment-r1';
const n2=`
float jch(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float jcn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(jch(i),jch(i+vec2(1.,0.)),f.x),mix(jch(i+vec2(0.,1.)),jch(i+1.),f.x),f.y);}
`;
const fabric=`
 vec3 jcw=-vViewPosition;
 vec3 world=cameraPosition+vec3(dot(viewMatrix[0].xyz,jcw),dot(viewMatrix[1].xyz,jcw),dot(viewMatrix[2].xyz,jcw));
 vec2 p=world.xz;
 float level=1.-smoothstep(.015,.155,abs(world.y));
 float land=smoothstep(-247.,-233.,p.x)*(1.-smoothstep(-128.,-110.,p.x))*smoothstep(-192.,-165.,p.y)*(1.-smoothstep(-48.,-25.,p.y));
 float handoff=smoothstep(24.,40.,length(p-vec2(-206.,-104.)));
 float blend=land*handoff*level;
 float pix=max(length(dFdx(p)),length(dFdy(p)));
 if(blend>.003){
  float meander=jcn(p*vec2(.033,.061));
  float swale=-108.+.46*(p.x+205.)+11.*(meander-.5)+3.2*sin(p.x*.087);
  float eastBank=-139.+.22*(p.x+202.)+6.5*sin(p.x*.143);
  float low=1.-smoothstep(1.15,10.25,abs(p.y-swale));
  float secondary=1.-smoothstep(3.5,12.1,abs(p.y-eastBank));
  float longRidges=jcn((p+vec2(0.,swale*.14))*vec2(.062,.23));
  float leafMatter=jcn(p*.806+18.),rock=jcn(p*4.7-17.);
  float high=jcn(p*14.6)*(1.-smoothstep(.05,.22,pix));
  float spread=jcn(p*.121+9.54);
  float damp=clamp(low*(.42+.52*longRidges)+secondary*.37+spread*.28,0.,1.);
  vec3 grass=mix(vec3(.178,.228,.114),vec3(.284,.303,.146),meander*.72+leafMatter*.21);
  vec3 ochre=mix(vec3(.220,.195,.118),vec3(.342,.307,.199),.21+.58*leafMatter);
  vec3 dampShade=mix(vec3(.113,.159,.084),vec3(.239,.238,.126),longRidges);
  float dry=smoothstep(.44,.79,spread*.68+rock*.23)*(1.-damp*.83);
  vec3 base=mix(mix(grass,ochre,dry*.83),dampShade,damp*.66);
  float toe=1.-smoothstep(.38,1.14+pix*.27,abs(p.y-swale+4.24+1.1*leafMatter));
  float brokenToe=toe*smoothstep(.27,.63,rock*.59+leafMatter*.41);
  base=mix(base,vec3(.315,.284,.204),brokenToe*.49);
  base*=.84+.16*rock+.13*high+.15*longRidges;
  diffuseColor.rgb=mix(diffuseColor.rgb,base,blend*.92);
  roughnessFactor=mix(roughnessFactor,.98-.17*damp,blend);
 }
`;
export function buildWestJunctionCatchment(base){
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh||Array.isArray(ground.material))throw Error('Original native ground is absent');
 const g=ground.geometry,old=ground.material,mat=old.clone();
 mat.name=old.name+' · Junction catchment';
 mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'/'+env;
 mat.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const key='#include <metalnessmap_fragment>';
  if(!s.fragmentShader.includes(key))throw Error('Catchment PBR stage unavailable');
  s.fragmentShader=n2+s.fragmentShader.replace(key,'{'+fabric+'}\n'+key);
 };
 const toggle=on=>{if(ground.geometry!==g)throw Error('Original playable ground was modified');ground.material=on?mat:old;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalGroundMesh:ground.name,originalGeometryUnchanged:true,addedMeshes:0,areaXZ:[-247,-192,-110,-25],protectedReservoirRadius:24,originalTraversalUnchanged:true}};
}
