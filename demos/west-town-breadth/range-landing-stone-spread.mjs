import * as T from 'three';
const V=(...p)=>new T.Vector3(...p);
const targets=[
 {id:'green_footprint_with_pedestrian_square_and_curbs_1',key:'RANGE LAND pathstone',lo:[-81.36,.01,60],hi:[-24.64,.18,150.39],slot:0},
 {id:'green_footprint_with_pedestrian_square_and_curbs_2',key:'RANGE LAND sand',lo:[-86,.01,78],hi:[-15.25,.03,150],slot:1},
 {id:'green_footprint_with_pedestrian_square_and_curbs_3',key:'RANGE LAND light',lo:[-86.19,.01,69.78],hi:[-19.81,.19,150.39],slot:2},
];
const world=`
float landingH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+31.31);return fract((q.x+q.y)*q.z);}
float landingN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(landingH(i),landingH(i+vec2(1.,0.)),f.x),mix(landingH(i+vec2(0.,1.)),landingH(i+1.),f.x),f.y);}
`;
const compute=`
 vec3 eye=-vViewPosition;
 vec3 pos=cameraPosition+vec3(dot(viewMatrix[0].xyz,eye),dot(viewMatrix[1].xyz,eye),dot(viewMatrix[2].xyz,eye));
 vec2 p=pos.xz;
 float px=max(length(dFdx(p)),length(dFdy(p)));
 float mask=smoothstep(-69.0,-57.0,p.x)*(1.-smoothstep(-21.0,-16.2,p.x))*
    smoothstep(61.,65.,p.y)*(1.-smoothstep(93.,104.,p.y));
 float broad=landingN(p*vec2(.129,.218));
 float stain=landingN(p*.71+31.7);
 float fine=landingN(p*37.4);
 float sharp=1.-smoothstep(.022,.078,px);
 float small=landingN(p*15.41);
 float wet=exp(-pow(length((p-vec2(-48.63,70.95))/vec2(5.6,3.95)),2.))+
   exp(-pow(length((p-vec2(-23.12,73.5))/vec2(4.75,3.42)),2.));
 wet=clamp(wet,0.,1.);
`;
const shade=[
 `
 // Stagger the original open landing across its two directions of travel.
 float weave=1.-smoothstep(-.9,3.8,abs(p.x+36.)-6.1);
 vec2 f=p+vec2(.036*sin(p.y*7.1),.034*sin(p.x*12.1));
 vec2 cell=f/vec2(.688,.428);
 if(weave<.5)cell=f.yx/vec2(.633,.422);
 cell.x+=.47*mod(floor(cell.y),2.);
 vec2 u=fract(cell),e=min(u,1.-u)*vec2(.68,.43);
 float grout=1.-smoothstep(.017,.044+min(px*.23,.024),min(e.x,e.y));
 float key=landingH(floor(cell)+vec2(29.4,1.7));
 vec3 stone=mix(vec3(.230,.190,.135),vec3(.449,.380,.270),.22+.63*key);
 stone*=.84+.22*broad+.18*stain+.13*(fine-.50)*sharp;
 vec3 mortar=mix(vec3(.139,.128,.105),vec3(.203,.186,.146),broad);
 stone=mix(stone,mortar,.79*grout);
 stone=mix(stone,stone*vec3(.72,.79,.82),.40*wet);
 diffuseColor.rgb=mix(diffuseColor.rgb,stone,mask*.94);
 roughnessFactor=mix(roughnessFactor,.84-.19*wet+.04*small,mask);
 `,
 `
 vec3 sandy=mix(vec3(.229,.194,.135),vec3(.397,.340,.228),.32+.51*broad+.14*stain);
 float grit=smoothstep(.62,.75,landingN(p*24.1))*sharp;
 vec3 pebble=mix(vec3(.342,.299,.212),vec3(.459,.419,.309),small);
 vec3 ground=mix(sandy,pebble,grit*.54)*(.81+.31*stain+.11*fine*sharp);
 ground=mix(ground,ground*vec3(.62,.69,.65),wet*.53);
 diffuseColor.rgb=mix(diffuseColor.rgb,ground,mask*.89);
 roughnessFactor=mix(roughnessFactor,.92-.13*wet,mask);
 `,
 `
 vec3 stone=mix(vec3(.274,.237,.172),vec3(.47,.415,.306),.23+.62*broad);
 float stripe=.54+.46*landingN(vec2(p.x*1.34,p.y*6.71));
 float grit=landingN(p*7.9);
 float calm=abs(cross(dFdx(pos),dFdy(pos)).y)/(length(cross(dFdx(pos),dFdy(pos)))+.00001);
 stone*=.83+.15*stripe+.16*grit+.071*fine*sharp;
 stone=mix(stone,stone*vec3(.74,.75,.71),.45*(1.-calm));
 diffuseColor.rgb=mix(diffuseColor.rgb,stone,mask*.90);
 roughnessFactor=mix(roughnessFactor,.89-.09*wet,mask);
 `,
];
export function buildRangeLandingStoneSpread({base}){
 const records=[];
 for(const t of targets){
  const o=base.getObjectByName(t.id);
  if(!o?.isMesh||Array.isArray(o.material)||String(o.material.name).split(' · ')[0]!==t.key)throw Error('Expected original Range paving material '+t.id);
  o.updateWorldMatrix(true,false);
  const b=new T.Box3().setFromObject(o,true),got=[...b.min.toArray(),...b.max.toArray()],need=[...t.lo,...t.hi];
  if(got.some((v,i)=>Math.abs(v-need[i])>.024))throw Error('Original Range paving envelope changed '+t.id);
  const start=o.material,geometry=o.geometry,finish=start.clone();
  finish.customProgramCacheKey=()=>start.customProgramCacheKey()+'/range-landing-stone-v2/'+t.slot;
  finish.onBeforeCompile=(s,r)=>{
   start.onBeforeCompile(s,r);
   s.fragmentShader=world+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${compute}${shade[t.slot]}}\n#include <metalnessmap_fragment>`);
  };
  records.push({o,start,geometry,finish,key:t.key,bounds:got.map(x=>+x.toFixed(3))});
 }
 const toggle=on=>{for(const v of records){if(v.o.geometry!==v.geometry)throw Error('Range landing sources are not the original floor');v.o.material=on?v.finish:v.start;}};
 toggle(true);
 return {toggle,receipt:{sourceSurfaces:records.map(v=>[v.o.name,v.key,v.bounds]),at:'Range Gate approach and crossing',geometryChanged:false,sceneryOnly:true,addsVaryings:0}};
}
