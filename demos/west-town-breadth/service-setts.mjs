import * as T from 'three';

// Distinct work lanes, not a world-wide texture replacement. All color,
// surface normal and roughness changes stay on already checked floor.
const lanes=[
 {id:'north service cut',axis:0,centre:-46.49,lo:-126.65,hi:-99.22,w:1.45,tone:'#898170'},
 {id:'south rear cut',axis:0,centre:47.01,lo:-126.72,hi:-114.30,w:.73,tone:'#827764'},
 {id:'park row rear cut',axis:0,centre:48.49,lo:-111.96,hi:-99.20,w:1.18,tone:'#888171'},
 {id:'south range return',axis:0,centre:48.45,lo:-90.60,hi:-76.32,w:1.38,tone:'#8e8270'},
 {id:'south cross court',axis:1,centre:-62.00,lo:47.74,hi:58.93,w:2.29,tone:'#8a8476'},
];
const shade=`
float wsHash(vec2 p){ p=fract(p*vec2(.1087,.1291)); p+=dot(p,p.yx+29.41); return fract((p.x+p.y)*p.x); }
float wsNoise(vec2 p){
 vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);
 return mix(mix(wsHash(i),wsHash(i+vec2(1.,0.)),q.x),mix(wsHash(i+vec2(0.,1.)),wsHash(i+vec2(1.)),q.x),q.y);
}
vec3 wsClosest(vec2 p){
 vec2 i=floor(p),f=fract(p);float a=100.,b=100.,t=0.;
 for(int j=-1;j<=1;j++) for(int k=-1;k<=1;k++){
  vec2 g=vec2(float(j),float(k));
  vec2 u=vec2(wsHash(i+g+8.3),wsHash(i+g+17.9));
  vec2 d=g+.5+.52*(u-.5)-f;float z=dot(d,d);
  if(z<a){b=a;a=z;t=u.y;}else if(z<b){b=z;}
 }
 return vec3(b-a,t,a);
}`;
const float=x=>x.toFixed(4);
const colour=c=>'vec3('+new T.Color(c).toArray().map(float).join(',')+')';
export function relayServiceSetts({base,floorY}){
 const probes=lanes.map(l=>{
  const points=[];
  for(let k=0;k<=12;k++)for(const a of [-.38,0,.38]){
   const u=T.MathUtils.lerp(l.lo+.21,l.hi-.21,k/12),v=l.centre+l.w*a,x=l.axis?v:u,z=l.axis?u:v;
   const h=floorY(x,z);
   if(h===null||h<-.09||h>.27)throw Error('Unconfirmed original floor '+l.id+' '+[x,z,h]);
   points.push([x,h,z]);
  }
  return {id:l.id,scope:[l.axis,l.centre,l.lo,l.hi,l.w],points};
 });
 const plan=lanes.map((l,i)=>{
  const u=l.axis?'p.z':'p.x',v=l.axis?'p.x':'p.z';
  return `if(${u}>${float(l.lo)}&&${u}<${float(l.hi)}&&abs(${v}-(${float(l.centre)}))<${float(l.w*.5)}){
    wsQ=vec2(${u}-(${float(l.lo)}),${v}-(${float(l.centre)}));
    wsCover=smoothstep(.025,.17,${float(l.w*.5)}-abs(wsQ.y))*smoothstep(.02,.71,wsQ.x)*smoothstep(.02,.71,${float(l.hi-l.lo)}-wsQ.x);
    wsTone=${colour(l.tone)};wsSeed=${float(i*4.83+1.0)};wsWidth=${float(l.w)};}`;
 }).join('\n');
 const materials=new Map(),targets=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.y<-.78||b.max.y>.43||Math.min(b.max.x-b.min.x,b.max.z-b.min.z)<.16||Math.max(b.max.x-b.min.x,b.max.z-b.min.z)<1.35)return;
  if(!lanes.some(l=>l.axis?(b.min.x<l.centre+l.w*.5&&b.max.x>l.centre-l.w*.5&&b.min.z<l.hi&&b.max.z>l.lo):(b.min.z<l.centre+l.w*.5&&b.max.z>l.centre-l.w*.5&&b.min.x<l.hi&&b.max.x>l.lo)))return;
  const prior=o.material;
  if(!materials.has(prior)){
   const m=prior.clone();m.name=prior.name+' · hand-laid service setts';m.customProgramCacheKey=()=> 'service-setts-w44-v1-'+prior.customProgramCacheKey();
   m.onBeforeCompile=(s,r)=>{
    prior.onBeforeCompile(s,r);
    s.vertexShader='varying vec3 vServiceSetts;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vServiceSetts=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 vServiceSetts;\n'+shade+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    float wsBump=0.;float wsWeight=0.;
    {
     vec3 p=vServiceSetts,ww1=dFdx(p),ww2=dFdy(p);
     float wn=abs(normalize(cross(ww1,ww2))).y;
     float wsFPS=max(length(ww1),length(ww2)),wsCover=0.,wsSeed=0.,wsWidth=0.;
     vec2 wsQ=vec2(0.);vec3 wsTone=vec3(.24);
     ${plan}
     if(wsCover>0.){
      vec2 st=wsQ;
      st.x+=.025*sin(st.y*9.4+st.x*.71);
      st.y+=.024*sin(st.x*2.18)+.009*sin(st.x*14.7);
      vec3 vc=wsClosest(st/vec2(.40,.275)+vec2(wsSeed,0.));
      float inset=smoothstep(.061,.127+min(.13,wsFPS*.76),vc.x);
      float bevel=smoothstep(.098,.24+min(.12,wsFPS*.61),vc.x);
      float limestone=wsNoise(st*vec2(1.29,2.43)+wsSeed);
      float grain=(wsNoise(st*53.2+wsSeed)-.5)*.23*(1.-smoothstep(.019,.05,wsFPS));
      float lab=wsNoise(st*13.1+vc.y*2.);
      float damp= (1.-smoothstep(.029,.18,abs(st.y+wsWidth*.33+sin(st.x*.86)*.017)))*smoothstep(.32,.72,wsNoise(st*vec2(.49,5.4)));
      vec3 chalk=wsTone*(.73+.24*vc.y+.20*limestone+.12*lab+grain);
      vec3 edge=chalk*.82+vec3(.015,.011,.006)*(1.-damp);
      vec3 mortar=vec3(.139,.135,.108)*(.56+.35*lab);
      vec3 layer=mix(mortar,mix(edge,chalk,bevel),inset);
      layer=mix(layer,layer*vec3(.78,.82,.74),damp*.49);
      wsWeight=wsCover*smoothstep(.79,.98,wn);
      wsBump=mix(0.,bevel*.0029+inset*.002+grain*.0028,wsWeight);
      diffuseColor.rgb=mix(diffuseColor.rgb,layer,wsWeight*.94);
     }
    }
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,.83,wsWeight);`).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 wsX=dFdx(-vViewPosition),wsY=dFdy(-vViewPosition);
    vec3 wsRx=cross(wsY,normal),wsRy=cross(normal,wsX);
    float wsDet=dot(wsX,wsRx);
    vec3 wsDelta=sign(wsDet)*(dFdx(wsBump)*wsRx+dFdy(wsBump)*wsRy);
    if(abs(wsDet)>1e-7)normal=normalize(abs(wsDet)*normal-wsDelta);
    `);
   };
   materials.set(prior,m);
  }
  o.material=materials.get(prior);targets.push({node:o.name,sourceMaterial:prior.name});
 });
 if(targets.length<3)throw Error('No sufficient original service ground');
 return {lanes:probes,receivingSurfaces:targets,geometryChanged:false,collidersChanged:false};
}
