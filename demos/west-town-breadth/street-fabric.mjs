import * as T from 'three';

// Ground-floor construction belongs to a district, not a copied prop.
// Treat seven residential addresses and the unmarked Zip House flank.
const addresses={
 10:['chalk','#a49178','#696b63',.53,.26,3.67],
 11:['chalk','#a49780','#686b60',.63,.28,3.79],
 17:['quarry','#a39a85','#606b60',.80,.37,3.78],
 27:['brick','#9d7761','#6b6555',.34,.167,3.14],
 28:['brick','#a37c63','#6b6557',.34,.167,3.43],
 29:['brick','#9e7d67','#646457',.34,.167,2.85],
 30:['brick','#a07a65','#6b6358',.34,.167,3.43],
};
const v=c=>'vec3('+new T.Color(c).toArray().map(x=>x.toFixed(6)).join(',')+')';
const shade=`
float fabNoise(vec2 u){
 u=fract(u*vec2(.1031,.11369));u+=dot(u,u.yx+25.12);return fract((u.x+u.y)*u.x);
}
float fabSoft(vec2 p){
 vec2 i=floor(p),f=fract(p),d=f*f*(3.-2.*f);
 return mix(mix(fabNoise(i),fabNoise(i+vec2(1.,0.)),d.x),mix(fabNoise(i+vec2(0.,1.)),fabNoise(i+vec2(1.,1.)),d.x),d.y);
}
`;
function body(source,id,t,limestoneOnly){
 const [kind,color,damp,span,rise,height]=t;
 const mat=source.clone(), prior=source.onBeforeCompile.bind(source);
 mat.name=source.name+' · '+kind+' street wall';
 mat.customProgramCacheKey=()=> 'w0b-street-fabric-v1-'+id+'-'+source.customProgramCacheKey();
 mat.onBeforeCompile=(s,r)=>{
  prior(s,r);
  s.vertexShader='varying vec3 vTownFabric;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vTownFabric=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vTownFabric;\n'+shade+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
  vec3 z=vTownFabric;
  vec3 dx=dFdx(z),dy=dFdy(z),n=normalize(cross(dx,dy));
  float vertical=1.-smoothstep(.13,.51,abs(n.y));
  vec2 w=vec2(abs(n.x)>abs(n.z)?z.z:z.x,z.y);
  float px=max(length(dx),length(dy));
  float blockH=${rise.toFixed(4)},blockW=${span.toFixed(4)};
  float line=w.y/blockH;
  float row=floor(line),jitter=fabNoise(vec2(row,${id}.))-.5;
  float column=(w.x+jitter*.1)/blockW+row*.48;
  vec2 cell=vec2(floor(column),row);
  vec2 f=vec2(fract(column),fract(line));
  float chip=(fabSoft(w*12.+vec2(${id}.,0.))-.5)*.012;
  vec2 edge=min(f,1.-f)*vec2(blockW,blockH);
  float d=max(0.,min(edge.x,edge.y)+chip);
  float edge2=max(0.,min(edge.x,edge.y+chip));
  float mask=smoothstep(.007,.022+min(px*.22,.015),min(d,edge2));
  float hollow=1.-smoothstep(.021,.069+min(px*.25,.014),d);
  float lobes=.82+.34*fabNoise(cell+vec2(${id}.*.61,2.4));
  float fine=(fabSoft(w*63.)-.5)*.19*(1.-smoothstep(.015,.043,px));
  float fabPat=fabSoft(w*vec2(1.34,1.91)+vec2(${id}.,0.));
  float stain=(1.-smoothstep(.56,1.02+fabPat*.46,z.y))*.75+smoothstep(.62,.91,fabSoft(w*vec2(.52,1.81)))*.13;
  vec3 stone=mix(${v(color)}*(lobes+fine+.125*fabPat),${v(damp)},stain);
  stone*=.86+.16*(1.-hollow)+.17*hollow*smoothstep(.005,.075,edge.y);
  vec3 grout=mix(stone*.49,${v('#81796a')},.68);
  vec3 face=mix(grout,stone,mask);
  float end=${height.toFixed(4)}+sin(floor(w.x*.65))*.012;
  float band=smoothstep(end-.20,end-.15,z.y)*(1.-smoothstep(end-.023,end+.008,z.y));
  vec3 cap=stone*.73+vec3(.021);
  float cover=(1.-smoothstep(end-.009,end+.042,z.y))*vertical;
  ${limestoneOnly?`
   // The original painted street windows, doorway, and roof affordance are untouched.
   float flank=smoothstep(.68,.92,abs(n.x))*(1.-smoothstep(-7.66,-7.27,z.z));
   float rear=smoothstep(.71,.94,abs(n.z))*(1.-smoothstep(-25.81,-25.59,z.z));
   cover*=max(flank,rear);
  `:''}
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(face,cap,band),cover);
  }
  `);
 };
 return mat;
}
export function finishStreetFabric({base}){
 const changed=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  const mat=o.material;
  if(/ZIP.*Zip.House.full.measured.mass/i.test(o.name)&&mat.name.startsWith('ZIP limestone')){
   o.material=body(mat,6,['quarry','#b1a28a','#666950',.76,.345,4.14],true);changed.push({lot:6,node:o.name,kind:'Zip flanks only'});return;
  }
  if(!/^W0b (clay|sage|sand|lime)(?:$| ·)/.test(mat.name))return;
  for(let p=o;p&&p!==base;p=p.parent){
   const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);
   if(!m)continue;
   const id=Number(m[1]),spec=addresses[id];
   if(spec){o.material=body(mat,id,spec,false);changed.push({lot:id,node:o.name,kind:spec[0]});}
   break;
  }
 });
 if(new Set(changed.map(m=>m.lot)).size!==Object.keys(addresses).length+1)throw Error('Unexpected address coverage in street fabric batch: '+JSON.stringify(changed)+'');
 return {changed,overlayMeshes:0,originalOpenings:true};
}
