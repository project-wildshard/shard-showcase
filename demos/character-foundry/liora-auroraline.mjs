import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {flexVamp} from './panel-hang.mjs';
import {sew} from './sewn-stitch.mjs';

export const AURORA='mirror-duelist-pants-auroraline',SLIPSTREAM='mirror-duelist-boots-slipstream';
const TAU=2*Math.PI,{sin,cos,PI}=Math,sm=T.MathUtils.smoothstep;
const lines=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function seatAuroraWaist([x,y,z],sourceY,L,top){
 if(!top)return [x,y,z];
 const root=sm(sourceY,-.632,-.501);
 return [x*(1-.019*root),y-.0066*root*L,.014+(z-.014)*(1-.024*root)];
}
export function tuckAuroraAnkle([x,y,z],rings,L){
 const w=sm(-y/L,.163,.228);
 if(!w)return [x,y,z];
 const [rx,rz,cz,cx]=ringAt(rings,y),qx=x-cx,qz=z-cz;
 const m=Math.hypot(qx/(rx+.0013),qz/(rz+.0015));
 const s=m>1?1-w*(1-1/m):1;
 return [cx+qx*s,y,cz+qz*s];
}
// Sample the final local trouser skin, not an oversized nominal shin.
// These rows are frozen in the shin frame, so the collar travels with
// the exact same underlying leg and does not guess at its proportions.
export function slipContact(bind,index,L,side){
 const heights=[-.372,-.347,-.319,-.293,-.266,-.247,-.231,-.213,-.194].map(y=>y*L);
 return heights.flatMap(y=>{
  let left=Infinity,right=-Infinity,back=Infinity,front=-Infinity;
  for(let i=0;i<index.length;i+=3){
   const tr=[bind[index[i]],bind[index[i+1]],bind[index[i+2]]];
   if(tr.some(q=>q.h!==side))continue;
   for(let j=0;j<3;j++){
    const p=tr[j].points[2],q=tr[(j+1)%3].points[2];
    if((p.y<=y&&q.y>y)||(q.y<=y&&p.y>y)){
     const a=(y-p.y)/(q.y-p.y),x=p.x+(q.x-p.x)*a,z=p.z+(q.z-p.z)*a;
     left=Math.min(left,x);right=Math.max(right,x);back=Math.min(back,z);front=Math.max(front,z);
    }
   }
  }
  return (right-left>.008&&front-back>.008)?[[y,.5*(right-left),.5*(front-back),.5*(front+back),.5*(right+left)]]:[];
 });
}
export function auroraTwill(top){
 const mat=finish(0x303941,'wool');
 mat.userData.aurora=true;mat.userData.auroraTop=top??null;
 return mat;
}
export function bindAuroraTwill(mesh,rest){
 anchorWeave(mesh,rest);
 const m=mesh.material,prior=m.onBeforeCompile,old=m.customProgramCacheKey.bind(m);
 m.customProgramCacheKey=()=>old()+'/auroraline-v1';
 m.onBeforeCompile=function(shader){
  prior.call(this,shader);
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
  #include <roughnessmap_fragment>
  float t=clamp((-kitRest.y-.585)/.530,0.,1.),side=abs(kitRest.x);
  float outerCenter=.151+.057*t-.017*sin(t*6.28318);
  float curveZ=.028-.049*t+.014*sin(t*3.14159);
  float outerWidth=.028+.029*sin(t*3.14159);
  float leaf=1.-pow((t-.5)/.464,2.)-pow((side-outerCenter)/outerWidth,2.)-pow((kitRest.z-curveZ)/.079,2.);
  float aaLeaf=max(.012,fwidth(leaf));float fittedOuter=smoothstep(-aaLeaf,aaLeaf,leaf);
  float seam=(1.-smoothstep(.027,.107,abs(leaf-.028)))*smoothstep(-aaLeaf,aaLeaf,leaf);
  float indigo=clamp(.026+.029*sin(t*4.2+kitRest.z*10.),0.,1.);
  float fine=mix(.42,.52+.48*cos(kitRest.y*2280.+kitRest.z*315.),1.-smoothstep(.20,.91,fwidth(kitRest.y)*362.));
  vec3 auroraGloss=vec3(.045,.126,.142)+vec3(.018,.056,.048)*indigo;
  diffuseColor.rgb=mix(diffuseColor.rgb,auroraGloss*(.89+.13*fine),.95*fittedOuter);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.165,.237,.221),seam*(.40+.45*fine));
  roughnessFactor=mix(roughnessFactor,.34+.08*fine,.88*fittedOuter);
  // Tiny matte welt at the center rear references the natural waist instead
  // of a glossy belt. No hard plates or added hip circumference.
  float hip=(kitRest.y+.491)-.053*kitRest.z;
  float edge=exp(-pow((hip-.010)/.00116,2.));
  diffuseColor.rgb*=1.+.18*edge;
  `);
 };
}
export function slipstreamLast(u,v,side,d=0){
 const a=(u-.5)*TAU,s=sin(a),c=cos(a),front=Math.max(0,c),rear=Math.max(0,-c);
 const lift=sm(v,0,1),width=(.039-.0092*front**2+.0011*rear-.0109*lift+d);
 return [s*width*(1-.24*front**2)+side*.0028*front**3*(1-lift),
  -.059+.087*v+.0165*front**5*(1-v)**4+.0020*rear*(1-lift)+.0132*sin(PI*lift)*Math.exp(-(((front-.73)/.28)**2)),
  .036-.034*lift+(.103-.060*lift+d)*c+.0063*front**6*(1-lift)];
}
export function slipstreamShaft(u,v,L,rings,side,d=0,contact=null){
 const a=(u-.5)*TAU,s=sin(a),c=cos(a),f=Math.max(0,c),r=Math.max(0,-c);
 const y=(-.424+.205*v+(.015*f-.008*r+.004*side*s)*v**5)*L;
 let [rx,rz,z,x]=ringAt(rings,y);
 if(contact?.length>1){
  const [a,b,c,e]=ringAt(contact,y),blend=sm(v,.32,.87);
  rx+=(a-rx)*blend;rz+=(b-rz)*blend;z+=(c-z)*blend;x+=(e-x)*blend;
 }
 const taper=sm(v,.43,.99),rearSew=r*(1-sm(v,.25,.67));
 const bias=.0044-.00155*taper+.00083*sin(5*a+4*v)*sin(PI*v)+d;
 return [x+(rx+bias)*s,y,z+(rz+bias-.0019*rearSew)*c];
}
export function fitSlipstream({legs,L,clothFrames},{surface,strip,ball}){
 const dark=finish(0x253f47,'hide'),oil=finish(0x3e6970,'waxed'),lining=finish(0x3e4d51,'linen');
 const tread=finish(0x242a30,'hide'),copper=finish(0x9e7459,'bronze'),thread=finish(0x818d83,'linen');
 oil.roughness=.64;
 for(const [i,l] of legs.entries()){
  const side=i?1:-1,foot=(u,v,d)=>slipstreamLast(u,v,side,d),shaft=(u,v,d)=>slipstreamShaft(u,v,L,l.shin,side,d,l.slipContact);
  const vamp=new T.Group();vamp.name='Slipstream / flexing toe';l.foot.add(vamp);
  surface(vamp,dark,foot,58,37).name='Slipstream / low narrow bias last';
  const overlay=(u,v,d=0)=>foot(.5+side*(.011+.083*v)+(.20+.09*sin(PI*v))*(u-.5),.063+.65*v,.00137+.0015*sin(PI*u)*sin(PI*v)+d);
  surface(vamp,oil,overlay,44,31).name='Slipstream / forward waxed fascia';
  for(const u of [.045,.955])strip(vamp,thread,lines(55,v=>overlay(u,v,.00056)),.00070);
  const sole=(u,v)=>{
   const [x,y,z]=foot(u,0,.00084*sin(PI*v));
   return [x,y-(.009+.0023*Math.max(0,-cos((u-.5)*TAU)))*v,z];
  };
  surface(l.foot,tread,sole,64,10);
  surface(l.foot,tread,(u,v)=>{const [x,y,z]=sole(1-u,1);return [x*v,y,.036+v*(z-.036)];},64,8);
  clothFrames.push(flexVamp(vamp,l.foot),fitAnkleGusset(l,dark,u=>foot(u,.988),u=>shaft(u,.112)));
  const wall=(u,v,d=0)=>shaft(u,.110+.890*v,d);
  surface(l.lower,dark,wall,61,46).name='Slipstream / slim continuous shaft';
  const curve=(u,v,d=0)=>{
   const own=.5+side*(.102+.088*v+.064*sin(PI*v)),width=.040+.046*sin(PI*v);
   return wall(own+(u-.5)*width,.148+.799*v,.00156+.00081*sin(PI*u)+d);
  };
  surface(l.lower,oil,curve,27,45).name='Slipstream / curved glossy outer panel';
  for(const u of [.085,.918])sew(l.lower,thread,lines(67,v=>curve(u,v,.00119)),{pitch:.0062,length:.00195,width:.00042,lift:.00043});
  const hem=(u,v,d=0)=>wall(u,.941+.058*v,.00040+.00064*sin(PI*v)+d);
  surface(l.lower,lining,hem,67,10).name='Slipstream / restrained cuff facing';
  const turn=(u,v)=>{
   const a=(u-.5)*TAU,[x,y,z]=wall(u,.999,.00045);
   return [x-.0023*v*sin(a),y-.0059*v*L,z-.0023*v*cos(a)];
  };
  surface(l.lower,dark,turn,67,11).name='Slipstream / closed interior turn';
  strip(l.lower,thread,lines(80,u=>hem(u,.56,.00035)),.00046);
  for(const v of [.26,.462]){
   const [x,y,z]=curve(.48,v,.0018);ball(l.lower,copper,x,y,z,.00162,.00215,.00210);
  }
 }
}
