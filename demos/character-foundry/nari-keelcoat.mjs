import {finish} from './garment-finish.mjs';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';

const P=Math.PI,T=2*P,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
const wrap=u=>(u%1+1)%1;
const COL=82,ROW=64;
export const KEEL_COAT='frost-shepherd-keel-rider';
export const KEEL_LINEN=0x3e4653;
export function keelDrop(u,rear){
 return rear?.665-.045*C(P*u)+.023*S(T*u+.40):.480+.087*S(P*u)+.041*C(P*u);
}
function reedStripe(){
 const m=finish(0x526479,'silk'),base=m.onBeforeCompile;
 m.userData.surfaceUV=true;m.roughness=.755;m.sheen=.13;m.sheenRoughness=.81;m.specularIntensity=.23;
 m.customProgramCacheKey=()=>'Keel Rider cut woven navy-and-oat stripe';
 m.onBeforeCompile=(sh,...args)=>{
  base.call(m,sh,...args);
  sh.vertexShader='varying vec2 keelUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nkeelUV=uv;');
  sh.fragmentShader='varying vec2 keelUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float xy=keelUV.x+(.105+.05*sin(3.14159*keelUV.y))*keelUV.y;
   float reed=fract(xy*4.0 + .13);float fr=max(.003,4.0*fwidth(xy));
   float stripe=(1.-smoothstep(.099-fr,.099+fr,abs(reed-.49)));
   float threadMask=(1.-smoothstep(.012-fr,.012+fr,abs(reed-.257)));
   float hq=1.-smoothstep(.21,.70,fwidth(xy*163.));
   float yarn=.93+.067*cos((xy*163.0+1.4*keelUV.y)*6.283)*hq;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(2.95,2.12,1.47),stripe*.72)*yarn;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.107,.041),threadMask*.61);
   float edge=min(keelUV.x,1.-keelUV.x);
   float selvage=1.-smoothstep(.016,.028,edge);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.60,selvage*.85);
   float welt=smoothstep(.936,.948,keelUV.y)*(1.-smoothstep(.957,.967,keelUV.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.324,.180,.079),.63*welt);
  `);
 };
 return m;
}
export function fitKeelCoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball}){
 const oat=finish(0xb5a27b,'linen'), slate=finish(KEEL_LINEN,'linen'),wine=finish(0x714030,'silk');
 const ash=finish(0x373d46,'wool'), braidMat=finish(0xa07c51,'linen'), brass=finish(0x8c7255,'bronze');
 const stripe=reedStripe();
 panel(spine,slate,'Keel Rider / light stand and neck inset',collar,82,24);
 braid(spine,oat,u=>collar(u,.86,.0015),.00056,83);
 const facing=(u,v,d=0)=>{
  const mid=.457+.131*v-.028*S(P*v),width=.056+.041*S(P*v);
  return at(mid+(u-.5)*width,.399+.566*v,.0045+.0014*S(P*u)+d);
 };
 panel(spine,stripe,'Keel Rider / diagonal upper bias facing',facing,35,57);
 braid(spine,oat,v=>facing(.166,v,.0012),.00064,56);
 for(let i=0;i<3;i++){
  const [x,y,z]=facing(.76,.22+i*.235,.0024);
  ball(spine,brass,x,y,z,.0026,.0032,.0017);
 }
 const sash=(u,v,d=0)=>{
  const a=(u-.5)*T;
  return at(u,.311+.115*v+.042*S(a+.57),.0071+.0024*S(P*v)+d);
 };
 panel(spine,wine,'Keel Rider / fitted russet riding sash',sash,94,17);
 braid(spine,braidMat,u=>sash(u,.76,.0011),.00070,94);
 const fallback=(u,v)=>{
  const a=(u-.5)*T,side=S(a),c=C(a),rear=Math.max(0,-c),[x,y,z]=sash(u,.16,.0013);
  const r=1/Math.hypot(side/(b.hip+.012),c/(.116+.024*rear));
  return [mix(x,r*side,v),y-.135*v*L,mix(z,.012+r*c,v)];
 };
 panel(spine,slate,'Keel Rider / continuous under-sash',fallback,91,29);
 for(const leg of legs)clothFrames.push(fitTrouserLeg(ash,leg,L,fit(leg.thigh,.0037,.0043),fit(leg.shin,.0036,.0042)));
 for(const sign of [-1,1])for(const rear of [false,true]){
  const leaf=(u,v)=>{
   const q=sign<0?1-u:u,cut=.38*Math.min(1,4.6*v),frontGap=.037+(.48+.08*sign)*v**1.3;
   const backGap=.02+.141*v**2;
   const a=sign*(rear?mix(P/2+cut,P-backGap,q):mix(frontGap,P/2-cut,q));
   const x=S(a),z=C(a),aft=Math.max(0,-z),[sx,sy,sz]=sash(wrap(.5+a/T),.14,.0019);
   const reach=.050*v**1.6,r=1/Math.hypot(x/(b.hip+.019+reach),z/(.161+reach+aft*(.044+.025*S(P*v))));
   const blend=1-(1-v)**2.05,grain=(.009*C((q*2.3-.41*v)*T)+.0038*C((q*4.8-.64*v)*T))*S(P*v*.88)**1.32;
   const scallop=.014*S(3*P*q+.50)*v**2, length=keelDrop(q,rear)+.019*sign+scallop;
   return [mix(sx,(r+grain)*x,blend)+.005*blend*x,sy-length*v*L,mix(sz,.015+(r+grain)*z,blend)+.004*blend*z];
  };
  const g=panel(spine,stripe,rear?'Keel Rider / weighted curved back shin leaf':'Keel Rider / cutaway front shin leaf',leaf,COL,ROW);
  const a=g.geometry.attributes.position,rest=a.array.slice(),clear=inkpetalClearance(g,legs,L);
  clothFrames.push((phase,walk)=>{
   a.array.set(rest);
   for(let j=1;j<=ROW;j++)for(let i=0;i<=COL;i++){
    const v=j/ROW,q=i/COL,k=(j*(COL+1)+i)*3;
    const swing=(walk?1:.28)*v**1.68*(.60+.40*Math.abs(q-.5)*2);
    const cyc=phase-.46-v*1.22+sign*.68+rear*.31;
    a.array[k]+=swing*(.010*S(cyc+.8*q)+.004*C(2*cyc+.9*q))*L;
    a.array[k+2]+=swing*(.013*S(cyc-.95*q)+.003*S(2*cyc-.25))*L;
   }
   clear();
  });
 }
}
