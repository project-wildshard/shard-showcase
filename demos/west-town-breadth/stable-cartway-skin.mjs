import * as T from 'three';

const sources=[
 {name:'Stable_Lane_exact_12m',key:'cartway',bounds:[-42,-30,-59,-20]},
 {name:'R02_stable_west_approach_apron',key:'west apron',bounds:[-30,-28,-56,-38]},
 {name:'R02_stable_north_arcade_apron',key:'north apron',bounds:[-28,-10,-59.6,-56]},
 {name:'source_ground_plane_and_added_circulation',key:'ground infill',bounds:[-128,-8,-60,60]},
 {name:'R02_low_lane_curb001',key:'old lane curb',bounds:[-29.8,-29.6,-59,-20]}
];
const common=`
varying vec3 stableSkinWorld;
float w253Hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1077,.0973));q+=dot(q,q.yzx+31.71);return fract((q.x+q.y)*q.z);
}
float w253Noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(w253Hash(i),w253Hash(i+vec2(1.,0.)),f.x),mix(w253Hash(i+vec2(0.,1.)),w253Hash(i+vec2(1.,1.)),f.x),f.y);
}
float w253Inside(float x,float low,float high,float fade){
 return smoothstep(low,low+fade,x)*(1.-smoothstep(high-fade,high,x));
}
vec3 w253Setts(vec2 p,float pitch,float longPitch,float phase){
 vec2 q=p/vec2(pitch,longPitch);
 q+=vec2(w253Noise(p*.97)-.5,w253Noise(p*1.46+4.1)-.5)*vec2(.20,.13);
 float row=floor(q.y);
 q.x+=.48*mod(row,2.)+.18*(w253Hash(vec2(row,phase))-.5);
 vec2 cell=floor(q);
 vec2 f=abs(fract(q)-.5);
 float ed=min(.5-max(f.x,f.y),(.914-f.x-f.y)*.72);
 float aa=clamp(max(length(dFdx(q)),length(dFdy(q)))*.58,.004,.11);
 float bed=smoothstep(.018-aa,.061+aa,ed),rise=smoothstep(.018,.104,ed);
 return vec3(bed,rise,w253Hash(cell+vec2(phase,phase*.51)));
}
`;
const paint=`
 vec2 w253p=stableSkinWorld.xz;
 float x253=w253p.x,z253=w253p.y;
 float b253=w253Noise(w253p*vec2(.62,.41)),wear253=w253Noise(w253p*vec2(1.9,1.18)+19.);
 float sand253=w253Noise(w253p*22.),detail253=w253Noise(w253p*56.);
 float stable253=w253Inside(z253,-59.0,-34.25,1.75);
 float gate253=smoothstep(-59.62,-58.96,z253);
 float bare253=0.,foot253=0.,road253=0.,curb253=0.;
 // Materials meet along the native route plan, not the source mesh seams.
 const float donor253=@@DONOR@@.;
 if(donor253<.5)road253=stable253;
 else if(donor253<1.5)foot253=stable253;
 else if(donor253<2.5)foot253=gate253*(1.-smoothstep(-12.,-10.01,x253)*.58);
 else if(donor253<3.5){
  float neck=w253Inside(x253,-30.19,-24.9,1.19)*w253Inside(z253,-59.03,-55.62,.55);
  float west=w253Inside(x253,-30.17,-27.79,.39)*w253Inside(z253,-57.3,-37.28,.49);
  float south=w253Inside(z253,-39.9,-35.30,.66)*w253Inside(x253,-30.20,-9.94,.90);
  bare253=max(neck,max(west,south));foot253=bare253;
 }else curb253=stable253;
 vec3 w253road=w253Setts(vec2(w253p.y,-w253p.x),.49,.387,19.);
 vec3 w253foot=w253Setts(w253p,.52,.62,33.);
 float gutterX=abs(x253+30.45-.07*(b253-.5));
 float gutter=(1.-smoothstep(.105,.237,gutterX))*road253;
 float stableDoor=1.-smoothstep(.70,2.35,abs(z253+48.02));
 float damp253=clamp(.64*(1.-smoothstep(.3,.9,gutterX))*road253+.34*wear253+.23*stableDoor,0.,1.);
 float stripe253=max(1.-smoothstep(.15,.65,abs(x253+34.28+.19*(b253-.5))),1.-smoothstep(.15,.67,abs(x253+37.36-.16*(b253-.5))));
 float trampling253=clamp(stripe253*(.16+.24*wear253)*road253+stableDoor*.14,0.,.52);
 vec3 footStone=mix(vec3(.245,.220,.171),vec3(.445,.392,.297),.39*w253foot.z+.30*b253+.22*wear253);
 vec3 cartStone=mix(vec3(.163,.155,.126),vec3(.341,.329,.270),.47*w253road.z+.31*b253+.16*sand253);
 vec3 seam253=mix(vec3(.118,.105,.085),vec3(.221,.190,.143),(.42*sand253+.58*wear253));
 vec3 cart253=mix(seam253,cartStone,w253road.x);
 vec3 flags253=mix(seam253,footStone,w253foot.x);
 flags253=mix(flags253,vec3(.198,.164,.111),trampling253*.71);
 cart253=mix(cart253,vec3(.145,.121,.083),trampling253*.57);
 // Weathering is strongest against the shallow channel and curb. The
 // existing curb stays 0.18 m high; the new drain is purely a surface.
 cart253=mix(cart253*.97,cart253*.53,damp253*.38);
 cart253=mix(cart253,mix(seam253,cartStone*.54,w253road.x),gutter*.91);
 flags253*=1.+.14*(sand253-.5)+.057*(detail253-.5);
 vec3 curbSkin=mix(seam253,vec3(.277,.259,.214),.51+.34*wear253)*(.90+.18*b253);
 diffuseColor.rgb=mix(diffuseColor.rgb,cart253,road253*.93);
 diffuseColor.rgb=mix(diffuseColor.rgb,flags253,foot253*.95);
 diffuseColor.rgb=mix(diffuseColor.rgb,curbSkin,curb253*.90);
 float w253Raise=.009*(w253road.y*road253+w253foot.y*foot253)
  +.0014*(sand253-.4)*(road253+foot253+curb253)
  -.0025*gutter;
`;
const normal=`
 vec3 vx253=dFdx(-vViewPosition),vy253=dFdy(-vViewPosition);
 vec3 ru253=cross(vy253,normal),rv253=cross(normal,vx253);
 float det253=dot(vx253,ru253);
 if(abs(det253)>1e-7)
  normal=normalize(abs(det253)*normal-sign(det253)*(dFdx(w253Raise)*ru253+dFdy(w253Raise)*rv253));
`;
const gates=[
 {id:'cartway south to gate throat',x:[-40.5,-34.5,-30.45],z:[-58.5,-55.1,-51.3,-47.1,-43.1,-39.1,-35.6]},
 {id:'west apron to entry',x:[-29.46,-28.9,-28.22],z:[-55.6,-53.4,-50.49,-48.11,-46.59,-42.9,-38.63]},
 {id:'north apron and wedge',x:[-29.46,-28.9,-28.22,-26.17,-20.3,-15.17,-11.4],z:[-58.48,-57.69,-56.23]},
 {id:'south service crossing',x:[-31.05,-27.45,-24.78,-21.11,-17.37,-13.47,-10.65],z:[-37.66,-36.63,-35.68]}
];
export function paintStableCartway({base,floorY}){
 const found=new Map();base.traverse(o=>{
  if(!o.isMesh||!sources.some(q=>q.name===o.name))return;
  if(found.has(o.name))throw Error('Duplicate Stable donor '+o.name);
  found.set(o.name,o);
 });
 const support=gates.map(({id,x,z})=>{
  const values=z.flatMap(b=>x.map(a=>floorY(a,b)));
  if(values.some(v=>v===null||v<-.086||v>.235))throw Error('Stable public floor was not supported: '+id);
  return {id,samples:values.length,heights:[Math.min(...values),Math.max(...values)]};
 });
 const painted=sources.map((s,i)=>{
  const o=found.get(s.name);
  if(!o||Array.isArray(o.material))throw Error('Missing Stable single material donor '+s.name);
  const b=new T.Box3().setFromObject(o,true);
  if([b.min.x,b.max.x,b.min.z,b.max.z].some((v,j)=>Math.abs(v-s.bounds[j])>.020))throw Error('Stable donor boundary drift '+s.name);
  const prior=o.material,m=prior.clone();
  m.name=prior.name+' · Stable '+s.key;
  m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|stable-street-fabric-v1/'+i;
  m.onBeforeCompile=(shader,renderer)=>{
   prior.onBeforeCompile.call(prior,shader,renderer);
   shader.vertexShader='varying vec3 stableSkinWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n stableSkinWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=common+shader.fragmentShader.replace('#include <alphamap_fragment>',
    paint.replace('@@DONOR@@',String(i))+'\n#include <alphamap_fragment>').replace('#include <normal_fragment_maps>',
    '#include <normal_fragment_maps>\n'+normal);
  };
  o.material=m;
  return {name:o.name,key:s.key,bounds:s.bounds.slice(),positions:o.geometry.attributes.position.count};
 });
 return {sources:painted,support,worldSpaceMaterialOnly:true,nativeCollisionAndPropsRetained:true};
}
