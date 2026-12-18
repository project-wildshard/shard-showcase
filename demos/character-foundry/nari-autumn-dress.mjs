import {finish} from './garment-finish.mjs';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
const P=Math.PI,T=2*P,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
export const AUTUMN_DRESS='frost-shepherd-autumn-harvest';
export const AUTUMN_SILK=0x744a3a;
export function autumnPleatDepth(u,v){
 const a=T*u,fold=(.64*C(a*14+.64)+.24*C(a*28+1.7)+.12*C(a*42+2.0));
 return (.0032+.0160*S(P*.78*v)**1.04)*fold;
}
function skirtSilk(){
 const m=finish(0x824331,'silk'),base=m.onBeforeCompile;
 m.roughness=.79;m.sheen=.11;m.sheenRoughness=.82;m.specularIntensity=.22;
 m.userData.surfaceUV=true;m.customProgramCacheKey=()=>'Autumn Harvest pleated worn silk';
 m.onBeforeCompile=(sh,...args)=>{
  base.call(m,sh,...args);
  sh.vertexShader='varying vec2 slipUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nslipUV=uv;');
  sh.fragmentShader='varying vec2 slipUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float progress=slipUV.y;
    float vein=.91+.09*cos(slipUV.x*6.283*14.+.60);
    diffuseColor.rgb*=vein;
    float selvedge=smoothstep(.916,.931,progress);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.67,.54,.54),selvedge*.86);
    float hem=smoothstep(.942,.946,progress)*(1.-smoothstep(.951,.955,progress));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.243,.14),hem*.75);
    float line=smoothstep(.960,.962,progress)*(1.-smoothstep(.965,.968,progress));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.415,.252),line*.55);
  `);
 };
 return m;
}
export function fitAutumnDress({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball}){
 const top=finish(AUTUMN_SILK,'silk'),grain=finish(0x8e5c46,'linen'),binding=finish(0x593027,'silk');
 const thread=finish(0xa88765,'linen'),pants=finish(0x3d3032,'wool'),bronze=finish(0xaa8a63,'bronze');
 top.roughness=.74;top.sheen=.10;binding.roughness=.76;
 panel(spine,top,'Harvest / set-in folded necklet',collar,95,34);
 const ring=(u,v,d=0)=>{
  const f=Math.max(0,C((u-.5)*T)),t=.83+.083*f**2;
  return collar(u,t+(.996-t)*v,.00235+.00083*S(P*v)+d);
 };
 panel(spine,binding,'Harvest / stand neck ring seam',ring,91,11);
 braid(spine,thread,u=>ring(u,.622,.00061),.00061,94);
 braid(spine,grain,u=>ring(u,.91,.00066),.00051,94);
 for(const s of [-1,1]){
  const dart=(u,v,d=0)=>at(.50+s*(.068+.051*v-.014*S(P*v))+(u-.5)*(.018+.012*S(P*v)),.398+.481*v,.00315+.00078*S(P*u)*S(P*v)+d);
  braid(spine,grain,v=>dart(s<0?.32:.68,v,.0007),.00071,49);
 }
 const piping=(u,v,d=0)=>at(.49+.053*v-.018*S(P*v)+(u-.5)*(.026+.004*v),.396+.512*v,.0042+.0014*S(P*u)+d);
 panel(spine,binding,'Harvest / folded diagonal garment opening',piping,15,43);
 braid(spine,thread,v=>piping(.19,v,.00091),.00058,46);
 for(let i=0;i<5;i++){
  const [x,y,z]=piping(.61,.17+.164*i,.0017);
  ball(spine,bronze,x,y,z,.0027,.0030,.0015);
 }
 const yoke=(u,v,d=0)=>{
  const a=(u-.5)*T,s=S(a),c=C(a),[x,y,z]=at(u,.430+.011*S(a+.46)-.091*v,.0047+.00125*S(P*v)+d);
  return [x,y,z];
 };
 panel(spine,binding,'Harvest / tapered sewn waistband',yoke,95,18);
 braid(spine,thread,u=>yoke(u,.72,.0013),.00064,96);
 for(const leg of legs){
  const thigh=fit(leg.thigh,.0035,.0042),shin=fit(leg.shin,.0034,.0041);
  clothFrames.push(fitTrouserLeg(pants,leg,L,thigh,shin));
 }
 const skirt=(u,v)=>{
  // The rear opening begins below the lower thigh. Pleats are a single
  // sheet with increasing physical depth, not painted-on alternating
  // highlights or duplicated narrow hanging strips.
  const slit=Math.max(0,(v-.54)/.46),gap=.108*slit**1.64;
  const a=(u-.5)*(T-2*gap),s=S(a),c=C(a),rear=Math.max(0,-c);
  const [x,y,z]=yoke(.5+a/T,.91,.00225);
  const spread=1-(1-v)**2.2,flare=.039*v**1.75,pleats=autumnPleatDepth(u,v);
  const rearEase=.025*Math.exp(-(((v-.295)/.224)**2))*rear**1.38;
  const r=1/Math.hypot(s/(b.hip+.015+flare),c/(.151+.022*rear+flare+rearEase));
  const ease=pleats*spread+.008*S(P*v)*C(a+.40)+.0052*Math.sin(P*v)*rear;
  const hem=.581+.036*rear+.011*S(3*a+.67);
  return [mix(x,r*s,spread)+ease*s,y-hem*v*L,mix(z,.015+r*c,spread)+ease*c];
 };
 const g=panel(spine,skirtSilk(),'Harvest / continuous fourteen-pleat silk skirt',skirt,138,67);
 const rest=g.geometry.attributes.position.array.slice(),clear=inkpetalClearance(g,legs,L);
 clothFrames.push((phase,walk)=>{
  // Damped variation is only applied below the set-in waist; clearance
  // projects the actual thigh and shin envelopes after that variation.
  const a=g.geometry.attributes.position.array;
  a.set(rest);
  for(let j=1;j<=67;j++){
   const v=j/67,k=v*v,jitter=(walk?1:.36)*k;
   for(let i=0;i<=138;i++){
    const n=(j*139+i)*3,a0=(i/138-.5)*T,p=phase-.62*v;
    a[n]+=(.006*S(p+a0)+.0032*C(2*p-a0*.81))*jitter*L;
    a[n+2]+=(.008*S(p-a0)+.0028*C(2*p+a0*.33))*jitter*L;
   }
  }
  clear();
 });
}
