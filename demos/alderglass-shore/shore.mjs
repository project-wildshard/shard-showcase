import {waterline} from '../alderglass-framed/kit.mjs';

const target=[
 ['Cut bank, wet clay bottom and two beach shelves',false],
 ['Visible shale and iron spoil below high water',true],
];

const field=`
varying vec3 vShorePos;
float shoreHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1013,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float shoreNoise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(shoreHash(i),shoreHash(i+vec2(1.,0.)),f.x),
 mix(shoreHash(i+vec2(0.,1.)),shoreHash(i+1.),f.x),f.y);
}
vec3 shoreNormal(vec3 surface, vec3 n,float h){
 vec3 dx=dFdx(surface),dy=dFdy(surface);
 vec3 a=cross(dy,n), b=cross(n,dx);
 float d=dot(dx,a);
 return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));
}
`;

export function refinishShore(floor,enabled){
 return target.map(([name,rock])=>{
  const mesh=floor.getObjectByName(name);
  if(!mesh||!mesh.geometry||!mesh.material)throw Error('Missing audited basin surface: '+name);
  const g=mesh.geometry;
  if(!enabled)return [name,g.attributes.position.count,g.index?.count??0];
  const mat=mesh.material.clone();
  mat.customProgramCacheKey=()=>rock?'alderglass-split-shale-v1':'alderglass-rain-silt-v1';
  mat.onBeforeCompile=s=>{
   s.uniforms.shoreWaterline={value:waterline};
   s.vertexShader='varying vec3 vShorePos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvShorePos=position;');
   s.fragmentShader=field+'\nuniform float shoreWaterline;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 pShore=vShorePos;
    vec2 sho=vec2(pShore.x*.876 + pShore.z*.482, pShore.z*.876-pShore.x*.482);
    float wide=shoreNoise(sho*1.93+vec2(8.1,1.3));
    float groundDetail=shoreNoise(sho*8.7+3.);
    float grain=shoreNoise(sho*46.+vec2(pShore.y*24.,-pShore.y*18.));
    float moist=1.-smoothstep(shoreWaterline+.027,shoreWaterline+.30,pShore.y+(wide-.5)*.077);
    float fade=1.-smoothstep(.006,.030,max(length(dFdx(pShore)),length(dFdy(pShore))));
    float relief;
    ${rock?`
     // Common dip at the bed scale; the fine mineral vein splits around each face.
     float seam=(pShore.y+.105*sho.x-.053*sho.y+.019*(wide-.5))*12.+groundDetail*.37;
     float split=1.-smoothstep(.035,.21,abs(fract(seam)-.5));
     float fine=.5+.5*cos(6.283*(seam*2.08+.19*grain));
     float oxide=smoothstep(.54,.80,shoreNoise(vec2(sho.x*2.55,sho.y*3.55+pShore.y*10.))) * (.43+.57*wide);
     vec3 slate=mix(vec3(.051,.062,.064),vec3(.172,.188,.178),.62*wide+.38*groundDetail);
     slate=mix(slate,vec3(.255,.101,.047),oxide*.84);
     slate*=.89+.26*groundDetail+.19*fade*(grain-.5)+.19*fine*fade;
     slate=mix(slate,vec3(.255,.233,.190),split*(.11+.22*groundDetail));
     diffuseColor.rgb=mix(slate,diffuseColor.rgb,.13)*mix(1.,.59,moist);
     relief=(split*.004+fine*.0017+grain*.0024)*fade+wide*.014;
    `:`
     float area=smoothstep(0.,.52,min(7.4-abs(pShore.x),8.2-abs(pShore.z)));
     float raised=smoothstep(-.53,-.045,pShore.y);
     float layer=(pShore.y*.94+.027*sho.x-.057*sho.y)*17.+1.28*wide+.38*groundDetail;
     vec3 sNormal=normalize(cross(dFdx(pShore),dFdy(pShore)));
     float bankSlope=smoothstep(.08,.46,1.-abs(sNormal.y));
     float erosion=1.-smoothstep(.09,.33,abs(fract(layer)-.51));
     float sand=smoothstep(.55,.74,shoreNoise(sho*17.+11.));
     float refinishWeight=area*(.40+.40*raised);
     vec3 clay=mix(vec3(.093,.058,.036),vec3(.197,.132,.075),wide);
     clay=mix(clay,vec3(.128,.133,.076),smoothstep(.41,.73,groundDetail)*.64);
     clay=mix(clay,vec3(.056,.059,.040),moist*.67);
     clay*=.91+.17*groundDetail+.26*fade*(grain-.5)+.17*sand;
     clay*=1.-.20*erosion*(.13+.87*bankSlope)*raised;
     diffuseColor.rgb=mix(diffuseColor.rgb,clay,refinishWeight*.86);
     relief=area*((erosion*.004*raised*bankSlope+grain*.0023+sand*.0047)*fade+wide*.020);
    `}`);
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=mix(${rock?'.79':'.91'},${rock?'.36':'.51'},moist)*(.94+.06*groundDetail);
   `);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    normal=shoreNormal(-vViewPosition,normal,relief);
   `);
  };
  mesh.material=mat;
  return [name,g.attributes.position.count,g.index?.count??0];
 });
}
