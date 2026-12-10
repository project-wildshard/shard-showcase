// Fill the missing part of two street surfaces in world coordinates. Work on the
// existing support triangles only: no overlay, raised lip, or collider changes.
const common=`
varying vec3 w195World;
float w195hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float w195noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(w195hash(i),w195hash(i+vec2(1,0)),f.x),
  mix(w195hash(i+vec2(0,1)),w195hash(i+1.),f.x),f.y);
}
float w195box(vec2 p,vec4 b,float feather){
 vec2 d=min(p-b.xy,b.zw-p);
 return smoothstep(0.,feather,min(d.x,d.y));
}
vec3 w195Setts(vec2 p,vec2 scale,float shape,float seed,vec3 stone,vec3 grout,float aa,out float height){
 vec2 v=p*scale;
 // Chip the joints in world space, not in camera space. Derivative filtering
 // prevents the small joints from aliasing at far and grazing views.
 float row=floor(v.y);
 v.x+=.5*mod(row,2.);
 vec2 off=.091*(vec2(w195noise(p*3.8+seed),w195noise(p*4.2-seed))-.5);
 v+=off;vec2 cell=floor(v), f=fract(v);
 vec2 d=min(f,1.-f);
 float edge=min(min(d.x,d.y),.62*(d.x+d.y));
 float face=smoothstep(shape-max(.001,min(.06,aa)),shape+.019+min(.16,aa),edge);
 float broad=.63*w195noise(.61*p)+.37*w195noise(1.76*p);
 float rock=.73+.42*w195hash(cell+seed)+.22*broad;
 float grit=w195noise(p*17.3)-.5;
 float cap=smoothstep(shape,shape+.106,min(d.x,d.y));
 height=.012*cap+.0018*grit*face;
 vec3 mottled=stone*rock*(.92+.13*cap+.17*grit);
 vec3 mortar=grout*(.83+.36*broad+.13*grit);
 return mix(mortar,mottled,face);
}
`;
const treatment=`
 vec2 p=w195World.xz;
 float movers=w195box(p,vec4(-105.,-36.6,-92.9,-27.1),1.35);
 float park=w195box(p,vec4(-101.4,29.2,-96.3,42.),1.05);
 float strength=max(movers,park);
 #if W195_KIND == 1
 // Keep the fitted grey cobbles on the approach. Only the exposed edge
 // at the old back-alley end picks up the new junction treatment.
 strength*=smoothstep(-33.34,-32.31,p.y);
 #endif
 vec2 dp=fwidth(p);
 if(strength>0.){
  bool southern=park>movers;
  vec2 grid=southern?p.yx:p;
  vec2 scale=southern?vec2(2.66,3.79):vec2(2.72,3.82);
  vec2 pix=(southern?dp.yx:dp)*scale;
  float aa=.46*max(pix.x,pix.y);
  vec3 lime=southern?vec3(.263,.244,.200):vec3(.217,.214,.187);
  vec3 mortar=southern?vec3(.171,.153,.121):vec3(.155,.142,.117);
  float relief=0.;
  vec3 sett=w195Setts(grid+vec2(.05,0),scale,.059,southern?59.:22.,lime,mortar,aa,relief);
  w195Relief=relief*strength*(1.-smoothstep(.19,.61,aa));
  // Soft irregular wear rather than a flat band or repeated checker.
  sett*=.875+.225*w195noise(p*vec2(.88,.39)+17.);
  diffuseColor.rgb=mix(diffuseColor.rgb,sett,strength);
 }
`;
// Standard surface-gradient perturbation; no change to actual lips or floor heights.
const reliefNormal=`
 {
  vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
  vec3 rx=cross(sy,normal),ry=cross(normal,sx);
  float det=dot(sx,rx);
  vec3 grad=sign(det)*(dFdx(w195Relief)*rx+dFdy(w195Relief)*ry);
  if(abs(det)>1e-9&&length(grad)>1e-11)normal=normalize(abs(det)*normal-grad);
 }
`;
const receiver={
 R02_source_cross_lane_north_fragment:['path'],
 R02_source_north_back_alley_west:['path'],
 source_ground_plane_and_added_circulation:['W0b sand'],
 source_ground_plane_and_added_circulation_2:['W0b path'],
};
const localScope=o=>Object.hasOwn(receiver,o.name)&&receiver[o.name].includes(o.material?.name.split(' · ')[0]);
export function finishStreetJunctionGround(base){
 const source=[];base.traverse(o=>{if(o.isMesh&&localScope(o))source.push(o);});
 if(source.length!==Object.keys(receiver).length||new Set(source.map(o=>o.name)).size!==source.length)
  throw Error('Missing or duplicate original junction material meshes: '+source.map(o=>o.name).join(', '));
 return {
  surfaces:source.map(o=>{
   const old=o.material,next=old.clone();
   const kind=o.name==='R02_source_north_back_alley_west'?1:0;
   next.name=old.name+' · junction setts';
   next.customProgramCacheKey=()=>old.customProgramCacheKey()+'|w195-floor-matte-'+kind;
   next.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 w195World;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n w195World=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='#define W195_KIND '+kind+'\n'+common+s.fragmentShader.replace('#include <alphamap_fragment>',
      'float w195Relief=0.;\n{\n'+treatment+'\n }\n#include <alphamap_fragment>').replace(
      '#include <normal_fragment_maps>',
      '#include <normal_fragment_maps>\n'+reliefNormal);
   };
   o.material=next;
   return {mesh:o.name,source:old.name,vertices:o.geometry.getAttribute('position').count};
  }),
  footprint:{movers:[-105,-36.6,-92.9,-27.1],park:[-101.4,29.2,-96.3,42.]},
  originalGeometryOnly:true,nativeCollisionChanged:false
 };
}
