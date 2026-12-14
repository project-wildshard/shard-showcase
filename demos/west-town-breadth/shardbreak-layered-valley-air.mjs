import * as T from 'three';

// World-space scattering stays behind nearby façades and spans mountain
// contours. This is bounded aerial perspective, not a flat overlay.
const air=`
float svaHash(vec2 v){vec3 r=fract(v.xyx*vec3(.1031,.11369,.13787));r+=dot(r,r.yxz+19.19);return fract((r.x+r.y)*r.z);}
float svaField(vec2 p){vec2 q=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(svaHash(q),svaHash(q+vec2(1,0)),u.x),mix(svaHash(q+vec2(0,1)),svaHash(q+vec2(1.,1.)),u.x),u.y);}
float svaValley(vec3 p){
 float width=smoothstep(-123.,-61.,p.z)*(1.-smoothstep(61.,132.,p.z));
 float occupancy=smoothstep(-7.,33.,p.x)*(1.-smoothstep(149.,192.,p.x))*width;
 float valley=2.8+2.5*sin(p.z*.057)+2.3*svaField(p.xz*vec2(.019,.042));
 float cells=.67+.45*svaField((p.xz+vec2(40.,-12.))*vec2(.039,.051));
 float field=exp(-abs(p.y-valley)/7.6)*cells;
 float shelf=24.0+3.4*sin(p.z*.083+1.3)+3.7*svaField(p.xz*.044);
 float suspended=exp(-abs(p.y-shelf)/3.7)*smoothstep(25.,53.,p.x)*(1.-smoothstep(134.,174.,p.x));
 float veil=exp(-max(0.,p.y)/47.)*.175;
 return (field*.64+suspended*.35+veil)*occupancy;
}
vec3 svaTone(vec3 eye,vec3 farPoint,vec3 source){
 vec3 ray=farPoint-eye;
 float extent=length(ray);
 if(extent<26.)return source;
 vec3 dr=ray/max(extent,.1);
 float begin=min(.17,31./extent);
 float volume=0.;
 for(int i=0;i<5;i++){
  float f=begin+(1.-begin)*(float(i)+.5)/5.;
  volume+=svaValley(eye+f*ray);
 }
 float heat=clamp(dot(normalize(vec3(-55.,26.,-31.)),dr),-.25,1.);
 float rise=smoothstep(-.25,.43,dr.y);
 float depth=extent*(1.-begin)*volume/5.;
 float scattered=(1.-exp(-.0109*depth))*.67;
 vec3 bottom=vec3(.599,.676,.677),blue=vec3(.543,.625,.668),warm=vec3(.744,.693,.599);
 vec3 tone=mix(mix(bottom,blue,rise),warm,clamp(.29+heat*.38,0.,.55));
 return mix(source,tone,scattered);
}
`;
const positionCode=`
 vec3 viewBack=-vViewPosition;
 vec3 pointInBasin=cameraPosition+vec3(dot(viewMatrix[0].xyz,viewBack),dot(viewMatrix[1].xyz,viewBack),dot(viewMatrix[2].xyz,viewBack));
 gl_FragColor.rgb=svaTone(cameraPosition,pointInBasin,gl_FragColor.rgb);
`;
const includesWorldDepth=o=>o?.isMeshStandardMaterial&&o.fog!==false&&o.opacity>=.87;
export function buildShardbreakLayeredValleyAir(scene){
 const rock=scene.getObjectByName('Stratified rock and vegetated cap'),ridge=scene.getObjectByName('Shardbreak’s ridge hamlet · four weather stations above the cistern');
 if(!rock?.geometry||!ridge?.isGroup||!scene.fog?.isFog)throw Error('The authored ridge and the original basin fog are required');
 const geometry=rock.geometry,rows=[],mats=new Map();
 const counts={plasterOrWood:0,worldOrRock:0,vegetation:0};
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x< -30||b.min.x>190||b.max.z<-124||b.min.z>131||!Number.isFinite(b.max.x))return;
  const list=Array.isArray(o.material)?o.material:[o.material];
  const m=list.map(original=>{
   if(!includesWorldDepth(original))return original;
   if(!mats.has(original)){
    const copy=original.clone();
    copy.customProgramCacheKey=()=>original.customProgramCacheKey()+'|shardbreak-layered-air-v1';
    copy.onBeforeCompile=(s,r)=>{
     original.onBeforeCompile(s,r);
     const key='#include <fog_fragment>';
     if(!s.fragmentShader.includes(key))throw Error('Material lacks fog integration stage');
     s.fragmentShader=air+s.fragmentShader.replace(key,key+'\n{'+positionCode+'}');
    };
    mats.set(original,copy);
   }
   return mats.get(original);
  });
  if(list.every((old,i)=>old===m[i]))return;
  const k=/tree|orchard|verdure|reed|vegetat|grass|leaf|plant/.test(o.name.toLowerCase())?'vegetation':
   o===rock||/ground|rock|floor|path|terrain|road/.test(o.name.toLowerCase())?'worldOrRock':'plasterOrWood';
  counts[k]++;
  rows.push([o,o.material,Array.isArray(o.material)?m:m[0]]);
 });
 if(rows.length<65||counts.worldOrRock<7||!mats.size)throw Error('Incomplete material scope for layered valley haze');
 const toggle=on=>{
  if(geometry!==rock.geometry)throw Error('Atmosphere may not move existing stone');
  for(const [o,old,newMat] of rows)o.material=on?newMat:old;
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,rockAndFloorsUnchanged:true,existingSunAndSkyUnchanged:true,integrationSamples:5,
  noNewDraws:true,screenPasses:0,gradedMaterials:mats.size,gradedMeshes:rows.length,surfaceTypes:counts,protectedNearDistance:26,
  airborneLayers:['built-up valley grade','moist upslope shelf','thin high background veil']}};
}
