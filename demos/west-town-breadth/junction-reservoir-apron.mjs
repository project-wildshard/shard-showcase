import * as T from 'three';

const frame='junction-reservoir-apron-r1';
const span=Object.freeze({cx:-206,cz:-104,inner:15.9,west:37,south:32});
function ramp(x,a,b){const t= T.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
export function reservoirApronWeight(x,z){
 const dx=x-span.cx,dz=z-span.cz,r=Math.hypot(dx,dz);
 const limit=dx<0?span.west:span.south;
 return ramp(r,15.9,16.15)*(1-ramp(r,limit-6,limit))*(1-ramp(dx,18,22))
  *ramp(dz,-30,-22)*(1-ramp(dz,27,33));
}
const freqs=`
float jraH(vec2 p) {
 vec3 q=fract(p.xyx*vec3(.1031,.1099,.13787));
 q+=dot(q,q.yzx+31.32);return fract((q.x+q.y)*q.z);
}
float jraN(vec2 p) {
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(jraH(i),jraH(i+vec2(1.,0.)),f.x),mix(jraH(i+vec2(0.,1.)),jraH(i+vec2(1.,1.)),f.x),f.y);
}
`;
const color=`
 vec3 jraEV=-vViewPosition;
 vec3 jraWorld=cameraPosition+vec3(dot(viewMatrix[0].xyz,jraEV),dot(viewMatrix[1].xyz,jraEV),dot(viewMatrix[2].xyz,jraEV));
 vec2 jraD=jraWorld.xz-vec2(-206.,-104.);float jraR=length(jraD);
 float jraOuter=jraD.x<0.?37.:32.;
 float jraA=smoothstep(15.9,16.15,jraR)*(1.-smoothstep(jraOuter-6.,jraOuter,jraR))*(1.-smoothstep(18.,22.,jraD.x))
  *smoothstep(-30.,-22.,jraD.y)*(1.-smoothstep(27.,33.,jraD.y));
 float jraFoot=max(length(dFdx(jraD)),length(dFdy(jraD)));
 if(jraA>.001&&abs(jraWorld.y)<.056){
  float jraCov=jraN(jraD*.122),jraPebbles=jraN(jraD*4.55),jraDirt=jraN(jraD*.38);
  float jraFine=1.-smoothstep(.034,.22,jraFoot);float jraSoft=.013+jraFoot*.21;
  float jraSector=atan(jraD.y,jraD.x),jraTheta=fract(jraSector/6.2831853+.5);
  float jraBand=jraR*.99-.51*(jraDirt-.5);
  vec2 jraCell=vec2(jraTheta*149.+.5*mod(floor(jraBand),2.),jraBand);
  vec2 jraEdge=.5-abs(fract(jraCell)-.5);
  float jraJoint=1.-smoothstep(.028,.079+jraSoft,min(jraEdge.x,jraEdge.y));
  float jraStone=jraH(floor(jraCell));float jraBedding=1.-smoothstep(20.1+jraCov,24.5+jraCov*3.,jraR);
  vec3 jraSetts=mix(vec3(.215,.204,.175),vec3(.390,.367,.313),jraStone*.64+jraPebbles*.27);
  jraSetts=mix(jraSetts,vec3(.092,.093,.068),jraJoint*(.68+.25*jraFine));
  vec3 jraMoil=mix(vec3(.144,.137,.090),vec3(.287,.242,.158),jraDirt);
  vec3 jraMoss=mix(vec3(.101,.146,.089),vec3(.197,.230,.121),jraCov);
  vec3 jraBanks=mix(jraMoss,jraMoil,smoothstep(.30,.72,jraCov+.13*jraPebbles));
  jraBanks*=.90+.25*jraPebbles*jraFine;
  float jraGutter=1.-smoothstep(.16,.35+jraSoft,abs(jraR-21.05-.24*jraDirt));
  float jraExit=abs(sin(4.*jraSector+.55+.13*jraCov))*jraR*.18;
  float jraRun=(1.-smoothstep(.13,.43+jraSoft,jraExit))*smoothstep(20.9,22.,jraR);
  float jraWet=max(jraGutter*.84,jraRun*.64);
  vec3 jraMix=mix(jraBanks,jraSetts,jraBedding);
  jraMix=mix(jraMix,vec3(.097,.105,.080),jraWet)*(.94+.13*jraCov);
  diffuseColor.rgb=mix(diffuseColor.rgb,jraMix,jraA*.98);
  roughnessFactor=mix(roughnessFactor,.91-.32*jraWet,jraA);
 }
`;
export function buildJunctionReservoirApron(base){
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh||Array.isArray(ground.material))throw Error('Expected the one native WIP ground material');
 const geo=ground.geometry,old=ground.material,m=old.clone(),nativeName=old.name;
 // Compose with, rather than replace, the shader installed by the rest of the zone.
 m.name=nativeName+' · Reservoir stone apron';
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/'+frame;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const point='#include <metalnessmap_fragment>';
  if(!s.fragmentShader.includes(point))throw Error('Reservoir apron PBR insertion point absent');
  s.fragmentShader=freqs+s.fragmentShader.replace(point,'{'+color+'}\n'+point);
 };
 function toggle(on){
  if(geo!==ground.geometry)throw Error('Native ground geometry changed');
  ground.material=on?m:old;
 }
 toggle(true);
 return {toggle,receipt:{
  sceneryOnly:true,originalGroundSurface:ground.name,groundGeometryUntouched:true,footprintXZ:[-243,-134,-184,-71],
  radialSettsBand:[16.15,24.5],reservoirRadius:16,addedMeshes:0
 }};
}
