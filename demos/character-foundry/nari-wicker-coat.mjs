import {finish} from './garment-finish.mjs';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';

const P=Math.PI,T=2*P,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
export const WICKER_COAT='frost-shepherd-wicker-current';
export const WICKER_UNDER=0x3b3937;
const WIDTH=82,HEIGHT=55;
const wrap=x=>(x%1+1)%1;
export function wicketHem(angle){
 return .392+.205*(.5+.5*S(angle+.13))**1.4+.043*Math.max(0,-C(angle));
}
function biasSilk(){
 const m=finish(0x657a70,'silk'),base=m.onBeforeCompile;
 m.roughness=.70;m.sheen=.14;m.sheenRoughness=.79;m.specularIntensity=.25;
 m.userData.surfaceUV=true;
 m.customProgramCacheKey=()=>'Wicker Current opposed silk bias yarn';
 m.onBeforeCompile=(sh,...args)=>{
  base.call(m,sh,...args);
  sh.vertexShader='varying vec2 coatUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoatUV=uv;');
  sh.fragmentShader='varying vec2 coatUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 biasCoord=coatUV;
   float stitch=.5+.5*cos(6.283*(62.*biasCoord.x+71.*biasCoord.y));
   float twill=.5+.5*cos(6.283*(2.7*biasCoord.x-7.1*biasCoord.y));
   diffuseColor.rgb*=.92+.05*stitch+.05*twill;
   float edge=min(biasCoord.x,1.-biasCoord.x);
   float band=(1.-smoothstep(.016,.029,edge))*.86;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.58,.66,.53),band);
   float selvedge=smoothstep(.021,.024,edge)*(1.-smoothstep(.028,.033,edge));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.31,.128),selvedge*.55);
  `);
 };
 return m;
}
export function fitWickerCoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball}){
 const silk=biasSilk(),binding=finish(0x364746,'linen'),sash=finish(0x705034,'silk');
 const ochre=finish(0xb99a60,'linen'),linen=finish(WICKER_UNDER,'silk');
 const bronze=finish(0xaa8550,'bronze');
 linen.roughness=.78;
 panel(spine,linen,'Wicker / close-fitting undershirt neckline',collar,90,24);
 const tuck=(u,v)=>{
   const a=(u-.5)*T,s=S(a),c=C(a),[x,y,z]=at(u,.386,.002);
   const r=1/Math.hypot(s/(b.hip+.018),c/(.122+.027*Math.max(0,-c)));
   return [mix(x,r*s,v),y-.143*v*L,mix(z,.009+r*c,v)];
 };
 panel(spine,linen,'Wicker / tucked continuous high waist',tuck,92,28);
 const torso=(u,v,d=0)=>{
  const gap=.22*v**1.7, a=(u-.5)*(T-2*gap)+P+.24*v;
  const lane=Math.abs(S(a))**3.3;
  const high=.98-.284*lane-.063*Math.max(0,C(a))+.016*S(a);
  return at(wrap(.5+a/T),mix(.334,high,v),.0065+.003*S(P*v)+d);
 };
 panel(spine,silk,'Wicker / cut-out shoulder lanes in outer bias bodice',torso,122,45);
 braid(spine,binding,u=>torso(u,.983,.00135),.00155,148);
 braid(spine,ochre,u=>torso(u,.96,.00136),.00061,152);
 for(const u of [.009,.991]){
  braid(spine,binding,v=>torso(u,v,.0015),.0018,78);
  braid(spine,ochre,v=>torso(u<.5?.021:.979,v,.00152),.00055,78);
 }
 const belt=(u,v,d=0)=>{
  const a=T*(u-.5);
  return at(u,.322+.108*v+.025*S(a+.4),.0093+.0018*S(P*v)+d);
 };
 panel(spine,sash,'Wicker / bias sash and closure',belt,102,16);
 braid(spine,ochre,u=>belt(u,.72,.0014),.00074,112);
 braid(spine,binding,u=>belt(u,.12,.0012),.00107,112);
 for(let i=0;i<3;i++){
  const [x,y,z]=belt(.54+i*.018,.59-i*.10,.003);
  ball(spine,bronze,x,y,z,.0037,.00265,.00197);
 }
 for(const leg of legs){
  const thigh=fit(leg.thigh,.0039,.004),shin=fit(leg.shin,.0035,.0041);
  clothFrames.push(fitTrouserLeg(linen,leg,L,thigh,shin));
 }
 for(const side of [-1,1])for(const rearLeaf of [false,true]){
  const tail=(u,v)=>{
   // Four curved-cut sewn leaves begin underneath the same sash. Open up
   // the front unevenly as the panels fall, with the left leg most exposed.
   const gapFront=.055+(.59+.20*side)*v**1.35;
   const gapBack=.015+.192*v**2;
   const q=side<0?1-u:u;
   const sideGap=.284*Math.min(1,4.35*v);
   const a=side*(rearLeaf?mix(P*.5+sideGap,P-gapBack,q):mix(gapFront,P*.5-sideGap,q));
   const s=S(a),c=C(a),rear=Math.max(0,-c);
   const [x,y,z]=belt(wrap(.5+a/T),.17,.0019);
   const blend=1-(1-v)**2.4, flare=.045*v**1.7;
   const easedRear=rear*(.042+.033*S(P*v)**1.8);
   const rad=1/Math.hypot(s/(b.hip+.023+flare),c/(.154+flare+easedRear));
   const folds=(.0083*C((q*1.75+.29*v)*T)+.0036*C((q*3.5-.25*v)*T))*S(P*v*.81)**1.4;
   return [mix(x,rad*s,blend)+folds*s,y-wicketHem(a)*v*L,mix(z,.012+rad*c,blend)+folds*c];
  };
  const cloth=panel(spine,silk,`Wicker / ${side<0?'short underlap':'long bias sweep'}/${rearLeaf?'back':'front'}`,tail,WIDTH,HEIGHT);
  const rest=cloth.geometry.attributes.position.array.slice();
  const clear=inkpetalClearance(cloth,legs,L);
  clothFrames.push((phase,walk)=>{
   const a=cloth.geometry.attributes.position.array;
   a.set(rest);
   for(let j=1;j<=HEIGHT;j++)for(let i=0;i<=WIDTH;i++){
    const v=j/HEIGHT,u=i/WIDTH,index=(j*(WIDTH+1)+i)*3;
    const mobil=(walk?1:.28)*v**1.8*(.43+.57*Math.abs(2*u-1));
    a[index]+=.010*S(phase-side*.9-v*.94+u*.7)*mobil*L;
    a[index+2]+=(.012*S(phase+side*.9-v*.88-u*.95)+.003*S(2*phase+u))*mobil*L;
   }
   clear();
  });
 }
}
