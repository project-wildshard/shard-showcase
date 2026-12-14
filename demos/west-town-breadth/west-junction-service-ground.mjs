import * as T from 'three';
const guard='WIP_precinct_ground';
const noise=`
float wsgH(vec2 p){vec3 a=fract(p.xyx*vec3(.1221,.1039,.1181));a+=dot(a,a.yxz+25.2);return fract((a.x+a.y)*a.z);}
float wsgN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wsgH(i),wsgH(i+vec2(1,0)),f.x),mix(wsgH(i+vec2(0,1)),wsgH(i+1.),f.x),f.y);}
float wsgSpan(vec2 p,vec2 a,vec2 b,float start,float stop){
 vec2 r=b-a;float t=clamp(dot(p-a,r)/dot(r,r),0.,1.);
 return 1.-smoothstep(start,stop,length(p-a-r*t));
}
`;
const blend=`
{
 vec3 v=-vViewPosition,world=cameraPosition+vec3(dot(viewMatrix[0].xyz,v),dot(viewMatrix[1].xyz,v),dot(viewMatrix[2].xyz,v));
 vec2 q=world.xz;
 float coast=smoothstep(-239.,-227.,q.x)*(1.-smoothstep(-160.,-148.,q.x))*
   smoothstep(-140.,-128.,q.y)*(1.-smoothstep(-83.,-70.,q.y));
 float lowGrade=1.-smoothstep(.021,.130,abs(world.y));
 float wsgCoverage=coast*lowGrade;
 if(wsgCoverage>.001){
  float scrub=wsgN(q*vec2(.103,.128));
  float gravel=wsgN(q*2.19);
  float detail=max(length(dFdx(q)),length(dFdy(q)));
  float chips=wsgN(q*33.1)*(1.-smoothstep(.022,.082,detail));
  float foot=length(q-vec2(-206.,-104.));
  float apron=clamp(smoothstep(15.92,16.35,foot)*(1.-smoothstep(20.0,24.9,foot)),0.,1.);
  float serviceN=wsgSpan(q,vec2(-182.7,-115.4),vec2(-170.2,-115.2),2.35,5.5);
  float serviceS=wsgSpan(q,vec2(-184.7,-91.4),vec2(-168.1,-94.6),2.22,5.8);
  float linking=wsgSpan(q,vec2(-190.8,-105.1),vec2(-162.9,-104.05),1.55,3.44);
  float circuit=max(apron,max(max(serviceS,serviceN),linking*.9));
  float trench=wsgSpan(q,vec2(-181.7,-110.0),vec2(-163.5,-108.1),.138,.91)*(.41+.58*scrub);
  float nearTank=wsgSpan(q,vec2(-199.7,-123.75),vec2(-188.5,-114.4),.44,2.14)*(.26+.46*gravel);
  vec2 cell=q/vec2(1.17,.73);cell.x+=.49*mod(floor(cell.y),2.);
  vec2 sides=min(fract(cell),1.-fract(cell))*vec2(1.17,.73);
  float bond=1.-smoothstep(.020,.047+min(detail*.19,.049),min(sides.x,sides.y));
  vec3 stone=mix(vec3(.194,.194,.156),vec3(.368,.335,.261),wsgH(floor(cell))*.63+.27*scrub);
  stone=mix(stone,stone*.60,bond*.75);
  vec3 green=mix(vec3(.106,.148,.086),vec3(.239,.267,.145),.28+.62*scrub);
  vec3 worn=mix(vec3(.201,.185,.130),vec3(.303,.271,.197),.17+.68*gravel);
  vec3 surface=mix(green,worn,.13+.58*scrub);
  surface=mix(surface,stone,.83*circuit);
  surface=mix(surface,vec3(.102,.137,.112)*(.76+.42*scrub),max(trench,nearTank)*.68);
  surface*=.86+.22*gravel+.12*chips;
  diffuseColor.rgb=mix(diffuseColor.rgb,surface,wsgCoverage*.90);
  roughnessFactor=mix(roughnessFactor,.96-.17*circuit-.15*trench,wsgCoverage);
 }
}
`;
export function buildWestJunctionServiceGround(base){
 const g=base.getObjectByName(guard),tank=base.getObjectByName('JUNCTION_|_landmark_tank_shell'),shell=tank?.geometry;
 if(!g?.isMesh||!tank?.isMesh||!g.material?.isMeshStandardMaterial)throw Error('Original Junction ground and signed tank are required');
 const b=new T.Box3().setFromObject(tank,true),c=b.getCenter(new T.Vector3());
 if(Math.abs(c.x+206)>.10||Math.abs(c.z+104)>.10||Math.abs(b.max.y-17.7)>.039)throw Error('Original tank moved');
 const old=g.material,geo=g.geometry,o=old.clone();
 o.customProgramCacheKey=()=>old.customProgramCacheKey()+'|west-junction-service-ground-v3';
 o.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.fragmentShader=noise+s.fragmentShader.replace('#include <metalnessmap_fragment>',blend+'\n#include <metalnessmap_fragment>');
 };
 const toggle=on=>{if(g.geometry!==geo||tank.geometry!==shell)throw Error('The original waterworks or path geometry is changed');g.material=on?o:old;};toggle(true);
 return {toggle,receipt:{materialOnly:true,originalGroundUnchanged:true,originalTankUnchanged:true,linkingWorkYards:2,
  nativeBridgeFootingsUntouched:true,paintScopeXZ:[-239,-140,-148,-70],addedDraws:0,addedColliders:0}};
}
