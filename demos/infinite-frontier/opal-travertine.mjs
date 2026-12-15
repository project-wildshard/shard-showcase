import {GLASSCOIL} from './glasscoil-caldera.mjs';
import {OPAL,opalSeat,opalBasins,opalBasinReach} from './opal-terraces.mjs';
const O=opalSeat(0,0),a=OPAL.yaw+GLASSCOIL.yaw,C=Math.cos(a),S=Math.sin(a),v=n=>n.toFixed(8);
const basinGLSL=opalBasins.map(b=>{const reach=opalBasinReach(b);return `{ vec2 w=q-vec2(${v(b.s)},${v(b.t)});
 vec2 p=vec2(dot(w,vec2(${v(b.co)},${v(b.si)}))/${v(b.a)},dot(w,vec2(${v(-b.si)},${v(b.co)}))/${v(b.b)});
 float a=atan(p.y,p.x);
 float f=1.+.093*sin(3.*a+${v(b.d)})+.044*sin(7.*a+${v(2.1*b.d)})+.026*cos(11.*a-${v(b.d)});
 float dx=${v(b.a*b.co)}*f*cos(a)-(${v(b.b*b.si)})*f*sin(a);
 float cur=sin(a*3.0+${v(b.d)});
 float limit=(dx<0.? ${v(reach.lo)} : ${v(reach.hi)})-18.*cur*cur;
 float r=length(p)/(f*min(1.,limit/(abs(dx)+1.e-6)));
 float t=abs(r-1.);if(t<edge){edge=t;bank=r;bed=${v(b.y)};} }`;}).join('\n');
export const opalSurfaceRevision='pitted-chalk-and-gravel';
export function coatOpalTravertine(m){
 const prior=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=sh=>{
  prior(sh);const mark='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(mark,mark+`
   {
    vec3 a=pFrontier;
    vec2 p=a.xz-vec2(${v(O.x)},${v(O.z)});
    if(abs(p.x)<5575.&&abs(p.y)<4920.){
     vec2 q=vec2(dot(p,vec2(${v(C)},${v(-S)})),dot(p,vec2(${v(S)},${v(C)})));
     float province=(1.-smoothstep(4100.,5270.,abs(q.x)))*(1.-smoothstep(1550.,3375.,abs(q.y)));
     if(province>.001){
      float edge=100.,bank=100.,bed=120.;
      ${basinGLSL}
      vec3 dp=dFdx(frontierDerivativePosition()),dq=dFdy(frontierDerivativePosition()),n=normalize(cross(dp,dq)+vec3(0.,1.e-12,0.));
      float steep=1.-smoothstep(.46,.83,abs(n.y));float hollows=fBm(q*.0187+26.);
      float grains=lsN(q*.492+6.);
      float lime=(.52+.48*sin(a.y*.91+q.x*.084-q.y*.081+3.3*hollows));
      float chine=smoothstep(.14,.73,fract(a.y*.19+hollows*.31));
      float wet=1.-smoothstep(.55,3.0,abs(a.y-bed));
      float foam=1.-smoothstep(.035,.33,edge);
      vec3 chalk=mix(vec3(.296,.291,.218),vec3(.64,.63,.525),.42*lime+.43*hollows);
      vec3 calcite=vec3(.76,.755,.638)*(.70+.29*chine);
      vec3 wetSilt=mix(vec3(.097,.244,.222),vec3(.328,.451,.34),grains*.78);
      vec3 weedy=mix(vec3(.083,.147,.046),vec3(.266,.29,.123),hollows*.74);
      float reef=smoothstep(1220.,1840.,q.y)*smoothstep(202.,338.,a.y);
      vec3 wall=mix(vec3(.29,.36,.339),vec3(.77,.758,.63),smoothstep(.18,.78,chine*.43+.49*hollows));
      vec3 stone=mix(mix(chalk,calcite,steep*.31+foam*.39),wall,reef*.82);
      vec3 col=mix(weedy,stone,smoothstep(.37,.74,hollows+foam*.57+steep*.22));
      col=mix(col,wetSilt,wet*foam*.59);
      vec2 face=mix(q,vec2(q.x+q.y*.41,a.y*1.08),steep*.87);
      vec2 warp=vec2(lsN(face*.148+12.),lsN(face*.188-37.))-.5;
      vec2 faults=mat2(.84,.54,-.54,.84)*(face+warp*2.79);
      vec2 polygons=abs(fract(vec2(faults.x*.73,faults.y*1.39)+.16*sin(faults.yx*1.43))-.5);
      float mineral=smoothstep(.28,.477,max(polygons.x,polygons.y*.96));
      float dimples=lsN(face*4.2+q*.069);
      float darkPatch=fBm(q*.113+135.);
      float coarse=lsN(q*.30-39.);
      float bedWear=smoothstep(.49,.83,darkPatch*.52+coarse*.48);
      float detail=1.-smoothstep(.23,1.68,max(length(dp),length(dq)));
      vec3 compressedBed=mix(vec3(.172,.175,.101),vec3(.445,.415,.285),grains*.73+hollows*.27);
      col=mix(col,compressedBed,(1.-foam)*bedWear*.53);
      float amount=province*detail*(.4+.6*foam+.2*steep);
      col*=.86+.22*grains+amount*(.17*mineral-.10*dimples);
      diffuseColor.rgb=mix(diffuseColor.rgb,col,province*.94);
      roughnessFactor=mix(roughnessFactor,.91-.22*wet*foam-.069*detail*mineral,province*.89);
      float micro=amount*(.12*mineral+.073*dimples+.027*grains);
      vec3 v1=dFdx(-vViewPosition),v2=dFdy(-vViewPosition),R1=cross(v2,normal),R2=cross(normal,v1);
      float det=dot(v1,R1);
      if(abs(det)>.0000001){
       vec3 grad=sign(det)*(dFdx(micro)*R1+dFdy(micro)*R2);
       normal=normalize(abs(det)*normal-grad);
      }
     }
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':opal-sinter-physical-microrelief-v5';
}
