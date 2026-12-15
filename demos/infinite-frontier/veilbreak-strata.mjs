import {VEIL} from './veilbreak-field.mjs';
const k=n=>n.toFixed(9),C=Math.cos(VEIL.yaw),S=Math.sin(VEIL.yaw);
export const veilStrataRevision='ironstone-alluvial-fans-physical-relief';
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
      float stain=fBm(vec2(q.x*.024,(p.y+q.y*.25)*.0051)-18.);
      float gully=fBm(vec2(q.x*.046+2.3*slab,q.y*.024-p.y*.013)+17.5);
      float mass=fBm(q*.0084+vec2(31.4,61.3));
      float fall=1.-smoothstep(.12,.51,gully);
      float stepY=p.y+.014*q.x-.064*(q.y-channel)+8.8*slab+13.3*mass;
      float stripe=sin(stepY*.289+.54*sin(stepY*.089));
      float chalk=smoothstep(.51,.96,stripe)*(.18+.82*smoothstep(.27,.79,stain));
      float bigBed=smoothstep(.18,.80,sin(stepY*.045+1.2));
      float iron=mix(bigBed,smoothstep(.21,.87,sin(stepY*.143+1.2)),.31);
      float grout=1.-smoothstep(.04,.34,abs(sin(stepY*.44)));
      float grain=mix(lsN(q*.52+53.),.5,smoothstep(.24,1.9,pix));
      float crumbs=mix(lsN(q*2.36-37.),.53,smoothstep(.076,.46,pix));
      float bigChips=smoothstep(.62,.88,fBm(q*.79+vec2(7.,63.)))*(.53+.47*fall);
      float flatCrust=mix(fBm(q*.083+17.),mass,.20);
      float drainage=smoothstep(.15,.68,fBm(q*vec2(.044,.0178)+vec2(87.3,13.5)));
      vec3 rock=mix(vec3(.253,.095,.053),vec3(.409,.210,.111),iron*.75+dust*.25);
      rock=mix(rock,vec3(.565,.389,.220),chalk*.78);
      rock*=1.-.21*grout*(.26+.74*slab);
      rock*=.82+.27*stain+.23*gully-.16*fall;
      rock=mix(rock,vec3(.145,.108,.086),.37*fall*smoothstep(.25,.83,slope));
      vec3 silt=mix(vec3(.146,.098,.062),vec3(.458,.312,.192),flatCrust*.35+slab*.47+mass*.18);
      silt*=.82+.22*drainage+.25*grain+.16*crumbs-.24*bigChips;
      float cliff=smoothstep(.07,.57,slope)*(.82+.18*slab);
      float road=abs(q.y-(channel-69.+29.*sin(q.x*.0027+.4)));
      vec3 hue=mix(silt,rock,max(cliff,.29*smoothstep(220.,370.,offset)));
      hue=mix(hue,vec3(.390,.268,.156),(1.-smoothstep(2.8,8.5,road))*(1.-smoothstep(3650.,4180.,abs(q.x)))*.81);
      diffuseColor.rgb=mix(diffuseColor.rgb,hue*(.79+.23*grain+.14*crumbs+.08*stain),zone*.98);
      roughnessFactor=mix(roughnessFactor,.86+.08*dust+.04*mass,zone*.95);
      float footprint=1.-smoothstep(.12,1.72,pix);
      float gritHeight=((grain-.5)*.155+(crumbs-.5)*.074-bigChips*.212)*footprint*
        (.74+.26*cliff)*zone*(.81-.34*(1.-smoothstep(2.8,8.5,road)));
      vec3 ux=dFdx(-vViewPosition),uz=dFdy(-vViewPosition),r1=cross(uz,normal),r2=cross(normal,ux);
      float k=dot(ux,r1);
      if(abs(k)>.0000001)normal=normalize(abs(k)*normal-sign(k)*(dFdx(gritHeight)*r1+dFdy(gritHeight)*r2));
     }
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':'+veilStrataRevision;
}
