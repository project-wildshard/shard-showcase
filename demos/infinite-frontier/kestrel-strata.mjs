import {GLASSCOIL} from './glasscoil-caldera.mjs';
import {KESTREL,kestrelSeat} from './kestrel-gates.mjs';
const a=GLASSCOIL.yaw+KESTREL.yaw,c=Math.cos(a),s=Math.sin(a),o=kestrelSeat(0,0);
const n=x=>x.toFixed(9);
export function coatKestrelStrata(material){
 const prior=material.onBeforeCompile.bind(material),key=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=sh=>{
  prior(sh);const stamp='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(stamp,stamp+`
   {
    vec3 p=pFrontier;
    vec2 r=p.xz-vec2(${n(o.x)},${n(o.z)});
    if(dot(r,r)<24900000.){
     vec2 u=vec2(dot(r,vec2(${n(c)},${n(-s)})),dot(r,vec2(${n(s)},${n(c)})));
     float m=136.*sin((u.x-441.)/654.)+226.*sin(u.x/1620.)+22.*sin(u.x/238.);
     float d=abs(u.y-m);
     float mask=(1.-smoothstep(2840.,3670.,abs(u.x)))*(1.-smoothstep(2230.,3300.,d));
     if(mask>.002){
      vec3 dx=dFdx(frontierDerivativePosition()),dy=dFdy(frontierDerivativePosition());
      vec3 n=normalize(cross(dx,dy)+vec3(0.,1.e-12,0.));
      float slope=1.-smoothstep(.38,.91,abs(n.y));
      float screen=max(length(dx),length(dy));
      float folds=lsN(u*.0059-78.);
      float seam=sin(p.y*.119+u.y*.045-u.x*.024+5.51*fBm(u*.016+3.));
      float lichen=fBm(u*.089+83.2);
      float bedding=mix(.34+.36*folds,.5+.5*seam,.24+.28*lichen);
      float fractured=lsN(vec2(u.x*.11+p.y*.036,u.y*.051+p.y*.041));
      float contrast=1.-smoothstep(3.9,24.8,screen);
      float marks=lsN(vec2(u.x*.52-u.y*.32,p.y*.187+u.y*.14));
      float mica=(.84+.16*bedding)*(.82+.31*fractured+.15*contrast*marks);
      vec3 slate=mix(vec3(.068,.112,.13),vec3(.225,.259,.247),smoothstep(.12,.85,bedding)) * mica;
      vec3 scrub=mix(vec3(.113,.136,.092),vec3(.246,.205,.129),lsN(u*.017+23.)*.71+fractured*.29);
      float temper=smoothstep(155.,465.,p.y)*(1.-slope*.81);
      vec3 ridge=mix(slate,vec3(.37,.395,.375),temper*.47);
      float scree=smoothstep(.50,.89,fractured)*(.31+.69*slope);
      vec3 painted=mix(scrub,ridge,smoothstep(.11,.68,slope+scree*.31));
      diffuseColor.rgb=mix(diffuseColor.rgb,painted,mask*.94);
      roughnessFactor=mix(roughnessFactor,.93-.09*fractured,mask*.9);
     }
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>key()+':kestrel-pale-counterbeds-v2';
}
