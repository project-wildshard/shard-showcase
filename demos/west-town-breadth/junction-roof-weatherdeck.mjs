import * as T from 'three';
const FNAME='wildshard-junction-weatherdeck-r2';
const common=`
float jrwH(vec2 q){
 vec3 p=fract(q.xyx*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float jrwN(vec2 p){
 vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(jrwH(a),jrwH(a+vec2(1.,0.)),f.x),mix(jrwH(a+vec2(0.,1.)),jrwH(a+1.),f.x),f.y);
}
`;
const topSteel=`
 vec3 pV=-vViewPosition;
 vec3 pW=cameraPosition+vec3(dot(viewMatrix[0].xyz,pV),dot(viewMatrix[1].xyz,pV),dot(viewMatrix[2].xyz,pV));
 vec2 p=pW.xz-vec2(-206.,-104.);
 float R=length(p);
 float f=max(length(dFdx(p)),length(dFdy(p)));
 float theta=atan(p.y,p.x);
 float roofMask=step(17.981,pW.y);
 // Circular pressed panels and gusset seams radial to the bridge.
 float arc=theta*12./6.2831853+.5;
 float beam=(.5-abs(fract(arc)-.5))*6.2831853*R/12.;
 float hoop=abs(fract((R+.16)/2.57)-.5)*2.57;
 float seam=1.-smoothstep(.024,.050+f*.32,min(beam,hoop));
 float cmo=jrwN(p*.29),grain=jrwN(p*13.);
 float wind=jrwN(p*vec2(.19,1.1));
 float fine=1.-smoothstep(.031,.15,f);
 float stain=smoothstep(.46,.74,wind*.56+cmo*.44);
 vec3 cool=mix(vec3(.146,.199,.179),vec3(.270,.315,.273),wind);
 vec3 tarn=mix(vec3(.225,.186,.122),vec3(.359,.270,.145),cmo);
 vec3 materialTone=mix(cool,tarn,stain*.70)*(.83+grain*.29*fine);
 float guide=(1.-smoothstep(.064,.103+f*.22,abs(abs(p.y)-.89)))*smoothstep(1.65,2.2,p.x);
 float approach=smoothstep(13.2,14.75,p.x)*(1.-smoothstep(1.04,1.16,abs(p.y)));
 float strokes=smoothstep(.33,.45,fract((p.x-p.y)/.57))*.66;
 float ring=1.-smoothstep(.042,.102+f*.16,abs(R-2.12));
 float edging=1.-smoothstep(.066,.123+f*.2,abs(R-14.3));
 float flake=smoothstep(.18,.54,jrwN(p*9.1)*.64+cmo*.36);
 float brass=min(1.,(guide*.84+approach*strokes+ring*.51+edging*.39)*flake);
 float wet=smoothstep(.55,.79,jrwN(p*.53-4.87)*.64+jrwN(p*1.12)*.36);
 wet*=1.-brass*.72;
 float nearBolt=length(vec2(beam,hoop));
 float rivet=(1.-smoothstep(.029,.069+f*.2,nearBolt))*fine;
 materialTone=mix(materialTone,materialTone*.48,seam*.63);
 materialTone=mix(materialTone,vec3(.395,.345,.209),rivet*.74);
 materialTone=mix(materialTone,vec3(.468,.368,.143),brass*.91);
 diffuseColor.rgb=mix(diffuseColor.rgb,materialTone*(1.-.18*wet),roofMask);
 roughnessFactor=mix(roughnessFactor,clamp(.79-.42*wet+.08*brass-.07*rivet,.28,.91),roofMask);
`;
export function buildJunctionRoofWeatherdeck(base){
 let slot,hook=0,rails=0;
 base.traverse(o=>{
  if(!o.isMesh||!o.name.startsWith('JUNCTION_|_'))return;
  if(o.name.startsWith('JUNCTION_|_continuous_landable_roof')){if(slot)throw Error('Duplicate Junction roof deck');slot=o;}
  if(/static_hook_proxy|roof_hook_pedestal/.test(o.name))hook++;
  if(/roof_perimeter_post|roof_rail/.test(o.name))rails++;
 });
 if(!slot||hook!==2||rails<200)throw Error('Junction roof or original navigation cues not found '+JSON.stringify([!!slot,hook,rails]));
 base.updateMatrixWorld(true);
 const geo=slot.geometry,g=new T.Box3().setFromObject(slot,true);
 if(Math.abs(g.max.y-18)>.002||Math.abs(g.max.x-g.min.x-32)>.006)throw Error('Original roof grade changed');
 const old=slot.material,m=old.clone();
 m.name=old.name+' · Junction weatherdeck';
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/'+FNAME;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const n='#include <metalnessmap_fragment>';
  if(!s.fragmentShader.includes(n))throw Error('Junction roof material stage is absent');
  s.fragmentShader=common+s.fragmentShader.replace(n,'{'+topSteel+'}\n'+n);
 };
 const toggle=on=>{
  if(slot.geometry!==geo)throw Error('Original roof geometry not preserved');
  slot.material=on?m:old;
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,untouchedRoofGeometry:true,roofTop:g.max.y,diameter:+(g.max.x-g.min.x).toFixed(2),untouchedGuardCount:rails,untouchedHookMeshes:hook,addedMeshes:0}};
}
