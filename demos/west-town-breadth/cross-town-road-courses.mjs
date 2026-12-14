// Procedural wear over existing walking surfaces. The broad cart spine and
// garden-side rainline meet at Main Street without adding a second floor.
export const crossTownRoadWindow=Object.freeze({west:-99.25,east:-90.75,north:-65,south:70});
const header=`
varying vec3 ctCourseWorld;
float ctHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.129,.113,.105));
 q+=dot(q,q.yzx+23.8);
 return fract((q.x+q.y)*q.z);
}
float ctN(vec2 p){
 vec2 k=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(ctHash(k),ctHash(k+vec2(1.,0.)),f.x),mix(ctHash(k+vec2(0.,1.)),ctHash(k+1.),f.x),f.y);
}
`;
const body=`
vec3 w=ctCourseWorld;
vec3 n=normalize(cross(dFdy(w),dFdx(w)));
vec2 p=w.xz;
float x=w.x+95.,z=w.z;
float north=smoothstep(4.,12.,-z),south=smoothstep(8.,19.,z);
float mask=smoothstep(-4.25,-3.44,x)*(1.-smoothstep(3.44,4.25,x))
 *smoothstep(-65.,-57.,z)*(1.-smoothstep(64.,70.,z))
 *smoothstep(.72,.94,abs(n.y))*(1.-smoothstep(.23,.48,w.y));
float low=ctN(p*vec2(.29,.38)),chips=ctN(p*4.11+2.4);
float step=max(length(dFdx(p)),length(dFdy(p)));
float near=1.-smoothstep(.019,.069,step);
float grit=ctN(p*31.1)*near;
float cart=exp(-pow((abs(x+.16)-1.13)/.53,2.));
float seam=abs(x-(.36*sin(w.z*.19)+.23));
float gutter=exp(-pow((abs(x)-2.73)/.47,2.))*(.72+.28*sin(z*.43));
float channel=smoothstep(.38,.76,ctN(vec2(x*.24,z*.69))*.70+.30*low);
float damp=clamp(.61*south*gutter+.58*channel*cart+.33*south*channel+.14*north*gutter,0.,1.);
vec2 g=vec2(x/mix(.53,.37,south),w.z/mix(.71,.44,south));
g.y+=.5*mod(floor(g.x),2.);
vec2 f=abs(fract(g)-.5);
float joint=smoothstep(.438,.496,max(f.x,f.y))*(1.-smoothstep(.032,.15,step));
float tone=ctHash(floor(g));
vec3 limestone=mix(vec3(.79,.81,.78),vec3(1.23,1.14,.95),.21+.65*tone);
vec3 bluestone=mix(vec3(.70,.85,.88),vec3(1.12,1.06,.97),.23+.60*tone);
vec3 worn=mix(limestone,bluestone,south*.81);
worn*=.87+.17*low+.15*chips+.09*grit;
float shoulder=smoothstep(2.28,3.35,abs(x))*(1.-gutter*.27);
worn*=mix(vec3(1.),vec3(.96,1.045,1.03),shoulder*south*.77);
worn*=1.-joint*.27+cart*.072*north;
worn*=mix(vec3(1.),vec3(.65,.74,.78),damp*.82);
float stepshine=exp(-pow(seam/.55,2.))*(.81+.19*low);
float streetCourse=mask*(.65+.17*max(north,south));
diffuseColor.rgb*=mix(vec3(1.),worn,streetCourse);
roughnessFactor=mix(roughnessFactor,.91-.46*damp-.10*stepshine-.10*north*cart,streetCourse*.85);
ctHeight=streetCourse*((.0035*grit+.0096*chips)*(1.-.38*cart)-.017*joint)*near;
`;
const normals=`#include <normal_fragment_maps>
vec3 ctX=dFdx(-vViewPosition),ctY=dFdy(-vViewPosition);
vec3 ctR1=cross(ctY,normal),ctR2=cross(normal,ctX);
float ctDet=dot(ctX,ctR1);
if(abs(ctDet)>1e-7)normal=normalize(abs(ctDet)*normal-sign(ctDet)*(dFdx(ctHeight)*ctR1+dFdy(ctHeight)*ctR2));`;
export function dressCrossTownRoadCourses(scene,land){
 if(land?.route?.length!==142||land.route.samples!==693)throw Error('Signed Movers–Park road required');
 const rows=[],variants=new Map(),q=crossTownRoadWindow;
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  const original=o.material;
  if(!o.isMesh||!original?.isMeshStandardMaterial||original.transparent||!o.geometry?.attributes.normal)return;
  const id=o.name+' '+o.parent?.name;
  const signed=/^(?:R02_source_cross_lane_north_fragment|source_ground_plane_and_added_circulation(?:_[234])?|MOVERS_.+gravel_threshold|ZIP_.+Main_Street_measured_section)$/i.test(o.name);
  if((!signed&&!/flagstone|footway|paving|setts|paved|apron|carriageway|road|street|cobbled/i.test(id))||/roof|fountain|pool|water surface|stone frame|corner pier/i.test(o.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x>=q.east||b.max.x<=q.west||b.min.z>=q.south||b.max.z<=q.north||b.min.y>=.38||b.max.y<-.11)return;
  if(b.max.x-b.min.x<1.0||b.max.z-b.min.z<1.0)return;
  if(!variants.has(original)){
   const m=original.clone();
   m.customProgramCacheKey=()=>original.customProgramCacheKey()+'|cross-town-road-courses-1';
   m.onBeforeCompile=(s,r)=>{
    original.onBeforeCompile(s,r);
    s.vertexShader='varying vec3 ctCourseWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nctCourseWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=header+s.fragmentShader.replace('#include <metalnessmap_fragment>','float ctHeight=0.;\n{'+body+'}\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',normals);
   };
   variants.set(original,m);
  }
  rows.push({o,original,geometry:o.geometry,material:variants.get(original),name:o.name,north:b.min.z< -16,south:b.max.z>16});
 });
 if(rows.length<4||!rows.some(r=>r.north)||!rows.some(r=>r.south))throw Error('Cross-town street surfaces needed at both ends; found '+rows.length);
 const toggle=on=>{
  for(const v of rows){
   if(v.o.geometry!==v.geometry)throw Error('Native cross-town paving geometry changed');
   v.o.material=on?v.material:v.original;
  }
 };
 toggle(true);
 return {toggle,receipt:{visualFootprint:q,retainedRail:land.route,materialBatches:rows.length,
  materialFamilies:variants.size,roadParts:[...new Set(rows.map(r=>r.name))],
  zones:['Movers wheel-worn limestone','upper town saddle','Dyers wet bluestone and rainline'],
  projectedRelief:true,originalGeometry:true,additionalDraws:0,additionalColliders:0}};
}
