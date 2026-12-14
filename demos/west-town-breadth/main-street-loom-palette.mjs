import * as T from 'three';
const marketName='Main Street and Cross Lane tensioned market sails';
const dyes=[
 ['#385c60','#bca36b','#cbb98b','#535239'],
 ['#80584a','#d2ab65','#a86e52','#5e5340'],
 ['#4d5d63','#d7ba78','#707d7a','#435559'],
 ['#566a58','#c5ba80','#85916e','#465b4d'],
].map(q=>q.map(c=>new T.Color(c)));
const fields=`
varying vec2 streetWeaveSeat;
uniform vec3 bannerA,bannerB,bannerC,bannerD;
uniform float streetPattern;
float dHash(vec2 v){vec3 t=fract(v.xyx*vec3(.1013,.11377,.13787));t+=dot(t,t.yzx+29.38);return fract((t.x+t.y)*t.z);}
`;
const fragment=`
 vec2 q=streetWeaveSeat;
 vec3 initialLoom=diffuseColor.rgb;
 vec2 thickness=vec2(length(dFdx(q)),length(dFdy(q)));
 float crisp=1.-smoothstep(.005,.036,max(thickness.x,thickness.y));
 float blue=min(q.x,1.-q.x),hem=min(q.y,1.-q.y);
 float gauge=1.-smoothstep(.009,.024,max(thickness.x,thickness.y));
 float mainLine=smoothstep(.034,.044,hem)*(1.-smoothstep(.074,.091,hem));
 float weaveBorder=(1.-smoothstep(.004,.015,abs(hem-.111)))*.71;
 float selvage=1.-smoothstep(.012,.032,hem);
 vec2 scaled=q*vec2(13.,5.);
 float diamonds=abs(fract(scaled.x)-.5)+abs(fract(scaled.y)-.5);
 float tie=(1.-smoothstep(.052,.090,abs(diamonds-.34)))*gauge;
 float center=1.-smoothstep(.014,.076,abs(q.y-.5));
 float crossH=1.-smoothstep(.062,.14,abs(fract(q.x*10.+.5)-.50));
 float panel=sin(q.x*32.0+streetPattern*.73)*sin(q.y*19.0+streetPattern);
 float rungs=smoothstep(.48,.65,hem+.14*center)*(center*tie);
 float h=(q.x+.5*q.y)*.53;
 vec3 tone=mix(bannerA,bannerC,.11+.27*panel+.13*h);
 tone*=.87+.10*dHash(floor(q*vec2(17.0,22.0)))+.13*abs(sin(q.y*6.1));
 tone=mix(tone,bannerB,clamp(.81*mainLine+.61*weaveBorder+.25*rungs*crossH,0.,.93));
 tone=mix(tone,bannerD,selvage*.72+(1.-smoothstep(.012,.029,blue))*.38);
 float thread=sin(q.y*1540.2)*sin(q.x*1862.4)*crisp;
 tone*=.94+.115*thread;
 diffuseColor.rgb=mix(initialLoom,tone,.90);
`;
export function dyeMainStreetSails(scene){
 const root=scene.getObjectByName(marketName);
 if(!root?.isGroup)throw Error('Pinned Main Street sails are required');
 const original=root.children.filter(o=>o.isMesh&&o.geometry?.attributes?.wardWindUV&&o.geometry.attributes.position.count===777);
 if(original.length!==4)throw Error('Expected four original wind-fitted Main Street sail panels');
 const rows=original.map((mesh,i)=>{
  const old=mesh.material,g=mesh.geometry,depth=mesh.customDepthMaterial,m=old.clone(),palette=dyes[i];
  m.customProgramCacheKey=()=> old.customProgramCacheKey()+'|loom-dyed-main-street-v1|'+i;
  m.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile(s,r);
   for(const [n,c] of ['bannerA','bannerB','bannerC','bannerD'].map((k,j)=>[k,palette[j]]))s.uniforms[n]={value:c};
   s.uniforms.streetPattern={value:i};
   const key='#include <begin_vertex>',color='#include <color_fragment>';
   if(!s.vertexShader.includes('wardWindUV'))throw Error('Original sail wind binding is missing');
   s.vertexShader='varying vec2 streetWeaveSeat;\n'+s.vertexShader.replace(key,key+'\n streetWeaveSeat=wardWindUV.xy;');
   s.fragmentShader=fields+s.fragmentShader.replace(color,color+'\n{'+fragment+'}');
   const em='#include <emissivemap_fragment>';
   s.fragmentShader=s.fragmentShader.replace(em,em+`
    float weaveOpen=sin(streetWeaveSeat.y*43.1+streetWeaveSeat.x*5.6)*.5+.5;
    float selvedge=smoothstep(.028,.075,min(streetWeaveSeat.y,1.-streetWeaveSeat.y));
    totalEmissiveRadiance+=(.071*bannerC+.030*bannerB)*(.60+.40*selvedge)*(.93+.11*weaveOpen);
   `);
  };
  return {mesh,old,g,m,depth};
 });
 const toggle=on=>{for(const r of rows){
  if(r.mesh.geometry!==r.g||r.mesh.customDepthMaterial!==r.depth)throw Error('Signed edges or fitted wind shadow pass changed');
  r.mesh.material=on?r.m:r.old;
 }};
 toggle(true);
 return {toggle,receipt:{loomSails:rows.length,originalWindGeometryAndShadow:true,addedColliders:0,addedDraws:0,
  dyeFamilies:['deep reed teal','fired clay','river slate','orchard olive'],fabricPattern:'continuous dyed hems with a centered woven motif'}};
}
