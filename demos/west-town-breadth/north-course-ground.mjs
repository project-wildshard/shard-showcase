import * as T from 'three';
const pinned={
 'Stable_Lane_exact_12m':[-42,-30,-59,-20,'lane'],
 'Stable_to_paddock_approach':[-42,-30,-72,-60,'lane'],
 'Paddock_central_route':[-42,-34,-132,-72,'lane'],
 'Paddock_to_oval_chute_12m':[-46,-34,-148,-132,'lane'],
 '479m_oval_actual_geometry':[-226,-18,-230,-142,'oval'],
 'R02_paddock_worn_verge':[-64.1,-62.5,-132.5,-71.5,'edge'],
 'R02_paddock_worn_verge001':[-13.5,-11.9,-132.5,-71.5,'edge'],
 'R02_gate_approach_shoulder':[-42.8,-29.2,-72,-60,'edge'],
};
const noise=`
float ncH(vec2 v){vec3 k=fract(v.xyx*vec3(.1031,.11369,.13787));k+=dot(k,k.yxz+19.19);return fract((k.x+k.y)*k.z);}
float ncN(vec2 p){vec2 k=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(ncH(k),ncH(k+vec2(1.,0.)),q.x),mix(ncH(k+vec2(0.,1.)),ncH(k+1.),q.x),q.y);}
`;
const core=`
 vec3 eye=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,eye),dot(viewMatrix[1].xyz,eye),dot(viewMatrix[2].xyz,eye));
 vec2 p=w.xz;
 vec2 dx=dFdx(p),dy=dFdy(p);
 float px=max(length(dx),length(dy));
 float fine=1.-smoothstep(.013,.093,px);
 float wide=ncN(p*vec2(.103,.135)),scuff=ncN(p*vec2(.43,1.14));
 float crumbles=ncN(p*vec2(19.7,24.1));
 float grit=ncN(p*38.1);
 float boot=ncN(p*vec2(5.10,9.93));
`;
const finish=`
 float rain=(.39+.61*wide)*(.34+.66*scuff);
 float trail=smoothstep(.42,.99,tread+.22*boot);
 vec3 dry=mix(vec3(.317,.246,.157),vec3(.444,.348,.221),wide*.77);
 vec3 compact=mix(vec3(.217,.167,.118),vec3(.311,.224,.142),boot*.30+scuff*.48);
 vec3 shoulder=mix(vec3(.257,.271,.132),vec3(.395,.336,.198),.25+wide*.62);
 vec3 color=mix(dry,compact,.19+.73*trail);
 color=mix(color,shoulder,edge*.83);
 color*=.81+.17*scuff+.12*wide+.13*crumbles*fine;
 float quartz=smoothstep(.62,.79,grit)*fine*smoothstep(.62,.81,scuff);
 color=mix(color,vec3(.405,.388,.282),quartz*.46);
 diffuseColor.rgb=color;
 roughnessFactor=.955-.18*trail*rain;
`;
export function ovalSignedRadius(x,z){return Math.hypot(x-T.MathUtils.clamp(x,-182,-62),z+186)-38;}
export function buildNorthCourseGround(base,{brokenGravel=false}={}){
 base.updateMatrixWorld(true);const rows=[];
 for(const [name,[a,b,c,d,kind]] of Object.entries(pinned)){
  const o=base.getObjectByName(name);
  if(!o?.isMesh||!/^(sand|path)( |$)/.test(o.material.name))throw Error('Original course route donor missing '+name);
  const box=new T.Box3().setFromObject(o,true);
  if([box.min.x-a,box.max.x-b,box.min.z-c,box.max.z-d].some(n=>Math.abs(n)>.025))throw Error('Native course polygon moved '+name);
  const old=o.material,ma=old.clone(),g=o.geometry;
  ma.customProgramCacheKey=()=>old.customProgramCacheKey()+'/north-gravel-v1/'+name+(brokenGravel?'/broken-weather':'');
  let profile='';
  if(kind==='oval')profile=`
   float lateral=length(vec2(p.x-clamp(p.x,-182.,-62.),p.y+186.))-38.;
   float a0=abs(lateral-.49*sin((p.x+p.y)*.044)-.52*(wide-.5));
   float tread=1.-smoothstep(.32,1.57,abs(a0-1.61));
   tread=max(tread,.58*(1.-smoothstep(.36,2.82,a0)));
   float edge=smoothstep(4.5,6.1,abs(lateral)+.51*(scuff-.5));
  `;
  else if(kind==='lane')profile=`
   float middle=${((a+b)/2).toFixed(2)};
   float q=abs(p.x-middle+.33*sin(p.y*.047));
   float tread=1.-smoothstep(.27,1.22,abs(q-1.15-.43*(wide-.5)));
   float edge=smoothstep(${((b-a)*.38).toFixed(2)},${((b-a)*.49).toFixed(2)},q+.27*(scuff-.5));
  `;
  else profile='float tread=.087*scuff; float edge=.65+.28*wide;';
  const actual=brokenGravel?`
    float scour=ncN(p*vec2(.442,.603)+8.7);
    float gravelPocket=smoothstep(.40,.80, .54*scour+.29*wide+.17*boot);
    float friable=(1.-smoothstep(.15,1.1,abs(edge-.52)))*.51*gravelPocket;
    float shallow=.53+.47*ncN(vec2(p.x*.21+p.y*.142,p.y*.57));
    float drift=smoothstep(.36,.79,scuff*.44+.56*scour);
    float damp=drift*(.46+.54*scour)*(.23+.75*shallow)*(1.-edge*.64);
    vec3 dampBed=vec3(.119,.096,.061);
    vec3 crumb=mix(vec3(.214,.201,.129),vec3(.338,.294,.209),scour);
    color=mix(color,dampBed,.46*damp*(.60+.40*boot));
    color=mix(color,crumb,.25*gravelPocket+.13*friable);
    float seeds=smoothstep(.69,.87,ncN(p*vec2(7.9,12.1)))*smoothstep(.47,.86,gravelPocket)*fine;
    float darkGravel=smoothstep(.53,.82,crumbles)*fine*(.22+.78*boot);
    color=mix(color,vec3(.141,.124,.101),.41*darkGravel);
    color=mix(color,vec3(.503,.464,.366),.58*seeds);
    diffuseColor.rgb=color;
    roughnessFactor=mix(roughnessFactor,.74,damp*.67);
   `:'';
  ma.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=noise+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${core}${profile}${finish}${actual}}\n#include <metalnessmap_fragment>`);};
  rows.push([o,g,old,ma]);
 }
 const toggle=on=>{for(const [o,g,old,ma] of rows){if(o.geometry!==g)throw Error('Original course geometry changed');o.material=on?ma:old;}};
 toggle(true);
 return {toggle,receipt:{originalGeometry:true,sceneryOnly:true,nativeSlots:rows.length,ovalLength:479,ovalWidth:12}};
}
