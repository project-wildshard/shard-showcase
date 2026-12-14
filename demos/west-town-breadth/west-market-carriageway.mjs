import * as T from 'three';

export const carriagewayBounds={x:[-129,-73.6],z:[-6.4,6.4],y:[-.14,.24]};
const nativeNames=new Set(['ZIP_|_Main_Street_measured_section',
 'source_ground_plane_and_added_circulation','source_ground_plane_and_added_circulation_2']);
const broad=(s,a,b)=>T.MathUtils.smoothstep(s,a,b);

export function carriagewayMask(x,z,y=0){
 const edge=Math.abs(z);
 const lane=broad(x,-129,-124)*(1-broad(x,-77.6,-73.6))*(1-broad(edge,4.98,6.4));
 const crossing=(1-broad(Math.abs(x+95.1),2.55,6.40))*broad(z,-2.9,3.9);
 return lane*(1-crossing*.91)*(1-broad(y,.16,.24))*broad(y,-.14,-.075);
}

const glsl=`
varying vec3 wm310World;
float wm310Hash(vec2 p){
 vec3 v=fract(vec3(p.xyx)*vec3(.10991,.09613,.1117));
 v+=dot(v,v.yzx+29.63);return fract((v.x+v.z)*v.y);
}
float wm310Noise(vec2 p){
 vec2 k=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(wm310Hash(k),wm310Hash(k+vec2(1.,0.)),t.x),mix(wm310Hash(k+vec2(0.,1.)),wm310Hash(k+1.),t.x),t.y);
}
vec3 wm310Beds(vec2 p,vec2 size,float kind,float fw){
 vec2 q=p/size;
 q+=vec2(wm310Noise(p*.81+14.2)-.5,wm310Noise(p*1.14+2.97)-.5)*vec2(.37,.22);
 float row=floor(q.y);
 q.x+=.48*mod(row,2.)+.64*(wm310Hash(vec2(row,kind))-.5);
 q.x+=.44*(wm310Noise(vec2(q.x*.39,row*.74)+kind)-.5);
 vec2 cell=floor(q), r=fract(q), E=abs(r-.5);
 vec2 b=(.5-E)*size;
 float notch=.052*wm310Hash(cell+kind);
 float joint=min(min(b.x,b.y),(b.x+b.y-notch)*.68);
 joint+=(wm310Noise(p*13.63+kind)-.5)*.011*(1.-smoothstep(.021,.077,fw));
 float aa=clamp(fw*.69,.001,.073);
 return vec3(smoothstep(.009-aa,.035+aa,joint),smoothstep(.012,.061,joint),wm310Hash(cell+kind+vec2(1.11,9.35)));
}
`;
const paint=`
 float wm310Height=0.;
 {
  vec2 p=wm310World.xz;
  vec3 dx=dFdx(wm310World),dy=dFdy(wm310World),w=cross(dx,dy);
  float fw=max(length(dx),length(dy));
  float face=smoothstep(.60,.88,abs(w.y)/max(length(w),.00001));
  float lane=smoothstep(-129.,-124.,p.x)*(1.-smoothstep(-77.6,-73.6,p.x))*(1.-smoothstep(4.98,6.4,abs(p.y)));
  float crossing=(1.-smoothstep(2.55,6.40,abs(p.x+95.1)))*smoothstep(-2.9,3.9,p.y);
  float mask=face*lane*(1.-.91*crossing)*(1.-smoothstep(.16,.24,wm310World.y))*smoothstep(-.14,-.075,wm310World.y);
  if(mask>.00001){
  float m=wm310Noise(p*vec2(.18,.44)+8.7), grit=wm310Noise(p*vec2(17.1,15.4)), wornPatch=wm310Noise(p*vec2(.63,1.28)+1.4);
  float shift=.26*sin((p.x+103.)*.13)+.16*(m-.5);
  float z=p.y-shift;
  float apron=smoothstep(2.87+.16*wornPatch,3.87,abs(z));
  float rutA=1.-smoothstep(.12,.82,abs(z-.94-.27*m-.16*sin((p.x+98.)*.49)));
  float rutB=1.-smoothstep(.13,.84,abs(z+1.18+.29*wornPatch+.19*sin((p.x+103.)*.41)));
  float wear=max(rutA,rutB)*(1.-apron)*(.34+.44*m+.22*wornPatch);
  float drain=(1.-smoothstep(.042,.245,abs(abs(z)-3.63-(wornPatch-.5)*.26)))*(.48+.36*m+.16*wornPatch);
  float shoulders=smoothstep(3.65,4.83,abs(z));
  vec3 setts=wm310Beds(vec2(p.x,z),vec2(.51,.315),19.,fw);
  vec3 flags=wm310Beds(vec2(p.x,z),vec2(.94,.55),71.,fw);
  vec3 channel=wm310Beds(vec2(p.x,abs(z)),vec2(.58,.33),139.,fw);
  vec3 cell=mix(mix(setts,flags,apron),channel,drain);
  float grain=(grit-.5)*(1.-smoothstep(.024,.076,fw));
  vec3 dry=mix(vec3(.149,.163,.162),vec3(.312,.298,.250),cell.z*.63+m*.27+wornPatch*.10);
  dry=mix(dry,dry*vec3(1.29,1.14,.92),shoulders*.57);
  vec3 polished=mix(vec3(.233,.210,.174),vec3(.386,.356,.280),cell.z*.27+.56*m+.17*wornPatch);
  vec3 rock=mix(dry,polished,wear*.78)*(1.+grain*.23);
  vec3 grout=mix(vec3(.111,.101,.079),vec3(.183,.161,.125),m*.28+wornPatch*.72);
  grout=mix(grout,rock*.87,wear*.79);
  vec3 st=mix(grout,rock,cell.x);
  st*=mix(.92,1.,cell.y);
  st=mix(st,st*vec3(.59,.66,.69),drain*.77);
  diffuseColor.rgb=mix(diffuseColor.rgb,st,mask*.94);
  float rf=clamp(.889+.18*grain-.20*wear-.23*drain,.51,.97);
  roughnessFactor=mix(roughnessFactor,rf,mask);
  wm310Height=mask*(.0085*cell.y*(1.-wear*.60)-.0032*drain+.0011*grain);
  }
 }
`;
const normals=`
 {
  vec2 grad310=vec2(dFdx(wm310Height),dFdy(wm310Height));
  vec3 A=dFdx(-vViewPosition),B=dFdy(-vViewPosition);
  vec3 U=cross(B,normal),V=cross(normal,A);
  float D=dot(A,U);
  if(abs(D)>1e-8&&dot(grad310,grad310)>1e-14)
   normal=normalize(abs(D)*normal-sign(D)*(U*grad310.x+V*grad310.y));
 }
`;
function patch(prior){
 const m=prior.clone();
 m.name=prior.name+' · West Market carriageway';
 m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|west-market-carriageway-v2';
 m.onBeforeCompile=(s,r)=>{
  prior.onBeforeCompile.call(prior,s,r);
  s.vertexShader='varying vec3 wm310World;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n wm310World=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=glsl+s.fragmentShader.replace('#include <metalnessmap_fragment>',
   paint+'\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',
   '#include <normal_fragment_maps>\n'+normals);
 };
 return m;
}
export function fitWestMarketCarriageway({scene,floorY}){
 const {x,z,y}=carriagewayBounds,limit=new T.Box3(new T.Vector3(x[0],y[0],z[0]),new T.Vector3(x[1],y[1],z[1]));
 const shared=new Map(),targets=[],variants=[],b=new T.Box3();
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!b.intersectsBox(limit)||b.min.y<-.35||b.max.y>.279)return;
  const n=o.name,m=o.material.name??'';
  if(!(nativeNames.has(n)||/ground|floor|pav(e|ing)|flagstone|sett|footway|apron|\broad\b/i.test(n)||/^Rebuilt block limestone$/i.test(n))||
   /water|grass|foliage|gloss|glass|leaf/i.test(m))return;
  const prior=o.material;
  if(!shared.has(prior))shared.set(prior,patch(prior));
  o.material=shared.get(prior);
  variants.push([o,prior,o.material,o.geometry]);
  targets.push({name:n,parent:o.parent?.name,previous:prior.name});
 });
 if(targets.length<4||!targets.some(t=>t.name==='ZIP_|_Main_Street_measured_section'))throw Error('Main Street carriageway donors missing');
 const seats=[];
 for(let x0=-126.8;x0<=-76.8;x0+=.71)for(const z0 of [-5.52,-4.14,-3.18,-2.12,-1.12,-.23,.66,1.72,3.09,4.18,5.45]){
  const y0=floorY(x0,z0);
  if(y0===null||y0<-.128||y0>.243)throw Error('West Market native floor moved');
  seats.push(y0);
 }
 return {bounds:carriagewayBounds,meshCount:targets.length,materials:shared.size,targets,supportSamples:seats.length,
  heightRange:[Math.min(...seats),Math.max(...seats)],junctionBlend:true,materialOnly:true,collisionChanged:false,
  toggle(on){for(const [mesh,prior,finish,original] of variants){
   if(mesh.geometry!==original)throw Error('Carriageway comparison needs the same original geometry');
   mesh.material=on?finish:prior;
  }} };
}
