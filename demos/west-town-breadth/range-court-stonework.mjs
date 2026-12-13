import * as T from 'three';

const range={x:[-43.15,-28.85],z:[30,69.5],y:[-.12,.245]};
const S=T.MathUtils.smoothstep;

export function rangeCourtCoord(x,z,y){
 const axis=x+36-.30*Math.sin((z-50)*.091);
 const a=Math.abs(axis);
 const run=S(z,30,36.4)*(1-S(z,66.3,69.5));
 return {axis,blend:run*(1-S(a,5.95,6.8))*S(y,-.12,-.052)*(1-S(y,.171,.245)),
  square:S(z,34,39.5)*(1-S(z,49.4,53.1)),
  threshold:S(z,53.8,56.4)*(1-S(z,63.4,65.9))};
}
const vary=`
varying vec3 r320W;
float r320Hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1025,.1119,.0943));q+=dot(q,q.yzx+29.7);
 return fract((q.x+q.y)*q.z);
}
float r320Noise(vec2 p){
 vec2 k=floor(p),t=smoothstep(0.,1.,fract(p));
 return mix(mix(r320Hash(k),r320Hash(k+vec2(1,0)),t.x),
            mix(r320Hash(k+vec2(0,1)),r320Hash(k+1.),t.x),t.y);
}
// Return the stone body, convex wear and per-piece mineral variation.
vec3 r320Pebbles(vec2 p,vec2 dims,float jitter,float f){
 vec2 a=p/dims;
 a+=vec2(r320Noise(p*1.56+4.8),r320Noise(p*1.27+9.7))*.19-.095;
 float row=floor(a.y);
 a.x += .5*mod(row,2.)+(r320Hash(vec2(row,jitter))-.5)*.37;
 vec2 id=floor(a);
 vec2 width=dims*(.5-abs(fract(a)-.5));
 float ch=max(.018,.21*min(dims.x,dims.y))*(.55+.65*r320Hash(id+jitter+23.));
 float e=min(min(width.x,width.y),(width.x+width.y-ch)*.65);
 float d=(r320Noise(p*26.+jitter)-.5)*.005*(1.-smoothstep(.018,.043,f));
 float aa=clamp(.56*f,.002,.086);
 return vec3(smoothstep(.007-aa,.024+aa,e+d),smoothstep(.007,.075,e+d),r320Hash(id+jitter));
}
`;
const shading=`
 {
 vec2 p=r320W.xz;
 vec3 dx=dFdx(r320W),dy=dFdy(r320W),g=cross(dx,dy);
 float slope=abs(g.y)/max(.00001,length(g)),f=max(length(dx),length(dy));
 float z=p.y,x=p.x+36.-.30*sin((z-50.)*.091),a=abs(x);
 float run=smoothstep(30.,36.4,z)*(1.-smoothstep(66.3,69.5,z));
 float mask=run*(1.-smoothstep(5.95,6.8,a))*smoothstep(-.12,-.052,r320W.y)
            *(1.-smoothstep(.171,.245,r320W.y))*smoothstep(.66,.91,slope);
  float square=smoothstep(34.,39.5,z)*(1.-smoothstep(49.4,53.1,z));
  float arch=smoothstep(53.8,56.4,z)*(1.-smoothstep(63.4,65.9,z));
  float loom=r320Noise(vec2(x*.40,z*.23)+2.91),rift=r320Noise(vec2(x*1.32,z*.89)+8.43);
  float edge=3.15-.58*square+.39*arch+.14*sin(z*.79)+.11*(rift-.5);
  float drain=1.-smoothstep(.15,.34,abs(a-edge));
  float border=smoothstep(edge+.25,edge+.63,a);
  float crossing=1.-smoothstep(.27,.84,abs(z-46.33+.10*sin(x*1.3)));
  crossing=max(crossing,1.-smoothstep(.27,.75,abs(z-56.15+.09*sin(x*1.46))))*(1.-smoothstep(4.6,5.2,a));
  float traffic=(1.-smoothstep(.16,.63,abs(abs(x+.12*sin(z*.42))-1.06-.18*loom)))
               *(1.-border)*(.48+.52*rift);
  // Street setts run into a roughly dressed square and a wider lintel
  // apron at the gate. The dark drain in each edge band stays continuous.
  float angle=.34*arch+.13*square+.14*sin((z-52.)*.32)*(1.-.45*arch);
  vec2 k=vec2(x+sin(z*.13)*.73,z+angle*x);
  vec3 sett=r320Pebbles(k,vec2(.425,.265),49.,f);
  vec3 flags=r320Pebbles(vec2(x+.08*sin(z*.9),z),vec2(.90,.55),117.,f);
  vec3 drains=r320Pebbles(vec2(a-edge,z),vec2(.26,.49),17.,f);
  vec3 cell=mix(sett,flags,clamp(max(border*.93,square*.39+arch*.68+crossing*.63),0.,1.));
  float grain=(r320Noise(p*vec2(23.6,22.1))-.5)*(1.-smoothstep(.018,.065,f));
  vec3 silt=mix(vec3(.107,.094,.071),vec3(.171,.149,.119),loom*.52+.48*rift);
  vec3 iron=mix(vec3(.173,.187,.162),vec3(.336,.310,.241),cell.z*.48+.30*loom+.22*rift);
  vec3 buff=mix(vec3(.230,.210,.166),vec3(.384,.341,.266),cell.z*.55+loom*.45);
  float warm=border*.70+arch*.42+crossing*.36;
  vec3 stone=mix(iron,buff,clamp(.86*warm+.35*traffic,0.,1.))*(1.+grain*.25);
  stone=mix(stone,stone*vec3(.85,.93,.79),border*.43*(1.-smoothstep(.18,.69,rift)));
  float seam=mix(cell.x,mix(cell.x,1.,.34),traffic);
  vec3 paved=mix(silt,stone,seam);
  vec3 wet=mix(vec3(.086,.092,.077),vec3(.194,.207,.166),drains.x*.78+drains.z*.22);
  paved=mix(paved,wet,drain*.84);
  // Light shoulder dust reaches the existing paving/grass boundary.
  float grit=smoothstep(5.0,6.8,a)*(.47+.53*loom);
  vec3 dust=mix(vec3(.165,.151,.109),vec3(.283,.248,.170),rift*.50+.5*loom);
  paved=mix(paved,dust,grit*.46);
  diffuseColor.rgb=mix(diffuseColor.rgb,paved,mask*.92);
  roughnessFactor=mix(roughnessFactor,clamp(.87-.21*drain-.08*traffic+.15*grain,.53,.97),mask*.84);
 }
`;
const surfaceNames=/road|paving|setts|street|courtyard|path|saddle|apron|threshold|ground|floor|carriage|gravel|slabs|stonework|sett|worn/i;

export function layRangeCourtStonework({scene,floorY}){
 const bound=new T.Box3(new T.Vector3(range.x[0],range.y[0],range.z[0]),new T.Vector3(range.x[1],range.y[1],range.z[1]));
 const b=new T.Box3(), cache=new Map(), donors=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial||
   o.material.transparent||!surfaceNames.test([o.name,o.parent?.name,o.material.name].join(' ')))return;
  b.setFromObject(o);
  if(!bound.intersectsBox(b)||b.max.y>.43||b.min.y<-.70||b.max.x-b.min.x<.14||b.max.z-b.min.z<.21)return;
  const p=o.material;
  if(!cache.has(p)){
   const m=p.clone();m.name=p.name+' · Range court setts';
   m.customProgramCacheKey=()=>p.customProgramCacheKey()+'|w320-range-court-setts';
   m.onBeforeCompile=(s,r)=>{
    p.onBeforeCompile.call(p,s,r);
    s.vertexShader='varying vec3 r320W;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
     '#include <worldpos_vertex>\n r320W=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=vary+s.fragmentShader.replace('#include <metalnessmap_fragment>',
     shading+'\n#include <metalnessmap_fragment>');
   };
   cache.set(p,m);
  }
  o.material=cache.get(p);
  donors.push({name:o.name,group:o.parent?.name??'',source:p.name});
 });
 let samples=0,active=0;
 for(let z=33;z<=68;z+=1.75)for(const x of [-40.5,-38.8,-37,-36,-35,-33.2,-31.5]){
  const y=floorY(x,z);
  if(y===null||!Number.isFinite(y)||y<-.10||y>.21)throw Error('Range road support missing at '+[x,z,y]);
  const q=rangeCourtCoord(x,z,y);
  samples++;if(q.blend>.8)active++;
 }
 if(donors.length<4||active<85)throw Error('Range street donors absent '+JSON.stringify({donors,active}));
 return {bounds:range,donors,styledMaterials:cache.size,samples,active,materialOnly:true,geometryChanged:false};
}
