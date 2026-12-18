const sm=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const g=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export const RAGLAN_WOOL=0x302d39;
export function raglanCut(x,y,z,arm,wrist,L){
 const outer=Math.abs(x),front=sm(z,-.026,.080);
 // Usable raglan area runs under the collar and across the shoulder's
 // front with a different depth to the back, then terminates at wrist.
 const edge=.102+.013*front-.022*g(y,.324,.047);
 const chestLine=.20+.017*front;
 const yoke=Math.min((outer-edge)*9,(y-chestLine)*10);
 return Math.min(Math.max(yoke,(arm-.415)*1.24),(wrist+.205*L)*10);
}
export function raglanEase(x,y,z,arm,hinge,bend,L){
 const a=Math.abs(x),h=y/L,front=sm(z,-.014,.080);
 const crown=sm(a,.092,.177)*(1-sm(a,.230,.272))*sm(h,.277,.318)*(1-sm(h,.376,.403));
 const armpit=g(h,.222,.050)*g(a,.174,.049)*sm(arm,.32,.74);
 const fold=g(hinge/L,-.028,.055)*sm(arm,.53,.92)*Math.min(1,Math.abs(bend)/.72);
 const wrinkle=fold*Math.cos(115*hinge/L+front*1.94)*(.0007+.0010*front);
 return [-Math.sign(x)*(.0052*crown-.0015*armpit),-.0192*L*crown+.002*L*armpit,wrinkle-.0023*crown*front];
}
export function bindRaglanTwill(mat,L){
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey.bind(mat);
 mat.customProgramCacheKey=()=>key()+'/bias-raglan-v1';
 mat.onBeforeCompile=function(s){
  before.call(this,s);
  s.vertexShader='attribute vec3 raglanRest;varying vec3 biasRest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbiasRest=raglanRest;');
  s.fragmentShader=`varying vec3 biasRest;\n`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   { vec3 p=biasRest/${L.toFixed(6)};
   float x=abs(p.x);
   float stripe=.173+(.262-p.y)*.44+.014*cos(15.*p.z);
   float onSeam=exp(-pow(abs(x-stripe)/.0019,2.))*smoothstep(.20,.24,p.y)*(1.-smoothstep(.338,.37,p.y));
   float stitch=smoothstep(.18,.28,fract((p.y+.28*p.z)*218.));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.116,.099),onSeam*(.14+.39*stitch)); }
  `);
 };
}
