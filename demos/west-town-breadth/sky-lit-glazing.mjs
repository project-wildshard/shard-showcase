import * as T from 'three';

// Fit a continuous reflected sky to the tall, formerly black panes.
// The boxes address existing storefront geometry in scene metres.
// No timber, grille, lead line, door, or window opening is replaced.
export const glazingDistricts=[
 {name:'Market arcade',min:[-65.12,2.34,-32],max:[-63.96,8.77,-21.01],strength:1.0},
 {name:'North Yard loading gallery',min:[-57.15,4.10,-58.65],max:[-55.78,6.55,-47.71],strength:.84},
 {name:'North Yard archive windows',min:[-65.0,4.49,-36.95],max:[-55.02,8.80,-35.76],strength:.95},
];
export function paneZone(x,y,z){
 return glazingDistricts.find(q=>[x,y,z].every((v,k)=>v>=q.min[k]&&v<=q.max[k]))?.name??null;
}
const n=v=>v.toFixed(4);
const vec=a=>'vec3('+a.map(n).join(',')+')';
function tint(source,mode){
 const m=source.clone();
 m.name='Fitted daylight glass '+mode;
 const prior=source.onBeforeCompile.bind(source);
 m.customProgramCacheKey=()=> 'w217-sky-lit-glazing-v1/'+mode+'/'+source.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{
  prior(s,r);
  s.vertexShader='varying vec3 w217pos;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n w217pos=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=`varying vec3 w217pos;
float w217h(vec2 p){p=fract(p*vec2(.1037,.1111));p+=dot(p,p.yx+25.54);return fract(p.x*p.y);}
float w217n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(w217h(i),w217h(i+vec2(1,0)),f.x),mix(w217h(i+vec2(0,1)),w217h(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{
 vec3 w217p=w217pos;
 float w217mask=0.;
 ${glazingDistricts.map(q=>`if(all(greaterThanEqual(w217p,${vec(q.min)}))&&all(lessThanEqual(w217p,${vec(q.max)})))w217mask=${n(q.strength)};`).join('\n')}
 if(w217mask>0.){
  vec3 e=normalize(cameraPosition-w217p),N=inverseTransformDirection(normal,viewMatrix);
  vec2 coord=vec2(abs(N.x)>abs(N.z)?w217p.z:w217p.x,w217p.y);
  float wav=w217n(coord*vec2(4.6,3.58))-.5;
  float bull=w217n(coord*vec2(3.8,5.4)+57.)-.5;
  N=normalize(N+vec3(.025*wav,.042*bull,.022*wav));
  vec3 reflected=reflect(-e,N);
  float lower=.17+.13*w217n(reflected.xz*vec2(7.7,11.0));
  float openSky=smoothstep(lower,lower+.30,reflected.y);
  float fresnel=pow(1.-clamp(dot(e,N),0.,1.),2.2);
  float ripple=w217n(coord*vec2(11.0,13.0)+13.);
  float haze=w217n(reflected.xz*vec2(3.7,6.3)+coord*.08);
  vec3 sky=mix(vec3(.071,.125,.133),vec3(.27,.371,.424),haze);
  vec3 floorBounce=mix(vec3(.028,.040,.036),vec3(.103,.088,.064),ripple);
  float strength=w217mask*(.14+.41*openSky+.19*fresnel)*(.78+.22*ripple);
  vec3 oldLead=mix(floorBounce,sky,openSky);
  totalEmissiveRadiance+=oldLead*strength*${mode==='loft'?'.94':'1.0'};
 }
}
`);
 };
 return m;
}

export function fitSkyLitGlazing(scene){
 const variants=new Map(),counts=Object.fromEntries(glazingDistricts.map(q=>[q.name,0]));
 const position=new T.Vector3(),min=new T.Vector3(),max=new T.Vector3();
 let meshes=0;
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||!o.material?.isMeshStandardMaterial||Array.isArray(o.material))return;
  const standard=o.name==='Rebuilt block glass'||o.name==='Rebuilt block glazedLoft';
  const stock=/^w0b glass\b/i.test(o.material.name);
  if(!standard&&!stock)return;
  o.geometry.computeBoundingBox();
  const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  const eligible=glazingDistricts.filter(q=>box.intersectsBox(new T.Box3(min.fromArray(q.min),max.fromArray(q.max))));
  if(!eligible.length)return;
  const a=o.geometry.attributes.position;
  let hits=0;
  for(let i=0;i<a.count;i++){
   position.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);
   const p=paneZone(position.x,position.y,position.z);
   if(p){counts[p]++;hits++;}
  }
  if(!hits)return;
  const mode=o.name==='Rebuilt block glazedLoft'?'loft':'glass',key=o.material.uuid+mode;
  if(!variants.has(key))variants.set(key,tint(o.material,mode));
  o.material=variants.get(key);meshes++;
 });
 if(Object.values(counts).some(n=>n<20))throw Error('Missing measured glazing '+JSON.stringify(counts));
 return {counts,meshes,variants:variants.size,positionsUnchanged:true,sourceCollisionUnchanged:true,nonGlazingUntouched:true};
}
