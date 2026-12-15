import {VEIL} from './veilbreak-field.mjs';
const k=n=>n.toFixed(9),C=Math.cos(VEIL.yaw),S=Math.sin(VEIL.yaw);
export const veilStrataRevision='ironstone-strata-dry-valley';
export function coatVeilbreak(m){
 const old=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=sh=>{
  old(sh);const key='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(key,key+`
   {
    vec3 p=pFrontier;
    vec2 local=p.xz-vec2(${k(VEIL.x)},${k(VEIL.z)});
    if(abs(local.x)<7200.&&abs(local.y)<6500.){
     vec2 q=vec2(dot(local,vec2(${k(C)},${k(-S)})),dot(local,vec2(${k(S)},${k(C)})));
     float channel=240.*sin((q.x+320.)*.00066)+126.*sin(q.x*.00128-.8);
     float offset=abs(q.y-channel),zone=(1.-smoothstep(4450.,5650.,abs(q.x)))*(1.-smoothstep(1530.,2810.,offset));
     if(zone>.002){
      vec3 ddx=dFdx(frontierDerivativePosition()),ddy=dFdy(frontierDerivativePosition());
      float pix=max(length(ddx),length(ddy)),slope=1.-abs(normalize(cross(ddx,ddy)+vec3(0.,1e-12,0.)).y);
      float dust=lsN(q*vec2(.048,.037)+9.),slab=fBm(q*vec2(.0082,.0192)-31.1);
      float stepY=p.y+.018*q.x-.051*(q.y-channel)+5.4*slab;
      float stripe=sin(stepY*.289+.54*sin(stepY*.089));
      float chalk=smoothstep(.56,.94,stripe),iron=smoothstep(.21,.87,sin(stepY*.131+1.2));
      float grout=1.-smoothstep(.04,.34,abs(sin(stepY*.44)));
      float grain=mix(lsN(q*.43+53.),.5,smoothstep(.26,1.8,pix));
      vec3 rock=mix(vec3(.253,.095,.053),vec3(.409,.210,.111),iron*.75+dust*.25);
      rock=mix(rock,vec3(.565,.389,.220),chalk*.78);
      rock*=1.-.29*grout*(.44+.56*slab);
      vec3 silt=mix(vec3(.217,.133,.083),vec3(.421,.277,.152),dust*.38+slab*.62);
      float cliff=smoothstep(.07,.57,slope)*(.82+.18*slab);
      float road=abs(q.y-(channel-69.+29.*sin(q.x*.0027+.4)));
      vec3 hue=mix(silt,rock,max(cliff,.29*smoothstep(220.,370.,offset)));
      hue=mix(hue,vec3(.390,.268,.156),(1.-smoothstep(2.8,8.5,road))*(1.-smoothstep(3650.,4180.,abs(q.x)))*.81);
      diffuseColor.rgb=mix(diffuseColor.rgb,hue*(.88+.22*grain),zone*.98);
      roughnessFactor=mix(roughnessFactor,.89+.07*dust,zone*.95);
     }
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':'+veilStrataRevision;
}
