import {thunderGravel} from './thunderglass-ground-detail.mjs';
import {THUNDER,THUNDER_LOOKOUT} from './thunderglass-basin-field.mjs';
const n=x=>x.toFixed(7),c=n(Math.cos(THUNDER.yaw)),s=n(Math.sin(THUNDER.yaw));
const k=THUNDER_LOOKOUT.filter((_,i)=>i%5===0||i===THUNDER_LOOKOUT.length-1);
const road=k.slice(1).map((b,i)=>{
 const a=k[i],u=b[0]-a[0],v=b[1]-a[1],q=u*u+v*v;
 return `{vec2 dx=G-vec2(${n(a[0])},${n(a[1])}),ee=vec2(${n(u)},${n(v)});vec2 rr=dx-ee*clamp(dot(dx,ee)/${n(q)},0.,1.);grade=min(grade,dot(rr,rr));}`;
}).join('');
export function coatThunderglass(material){
 const old=material.onBeforeCompile.bind(material),cache=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=shader=>{
  old(shader);
  const q='#include <normal_fragment_maps>';
  shader.fragmentShader=shader.fragmentShader.replace(q,q+`
   {
    vec2 rel=pFrontier.xz-vec2(${n(THUNDER.x)},${n(THUNDER.z)});
    if(abs(rel.x)<5000.&&abs(rel.y)<4700.){
     vec2 G=vec2(dot(rel,vec2(${c},-${s})),dot(rel,vec2(${s},${c})));
     float edge=(1.-smoothstep(2270.,4050.,abs(G.x)))*(1.-smoothstep(1520.,2910.,abs(G.y)));
     if(edge>.001){
      vec3 gX=dFdx(frontierDerivativePosition()),gY=dFdy(frontierDerivativePosition());
      vec3 tn=normalize(cross(gX,gY)+vec3(0.,1.e-11,0.));
      float stoneFace=1.-smoothstep(.21,.77,abs(tn.y)),yy=pFrontier.y;
      float w=max(length(gX),length(gY)),v=fBm(G*vec2(.005,.013)+vec2(64.,53.));
      float pockets=fBm(G*vec2(.087,.041)+vec2(17.,99.));
      float grain=mix(lsN(G*1.41+41.),.52,smoothstep(.14,1.65,w));
      float cutline=yy*.163+G.x*.063-G.y*.041;
      float strata=.5+.5*sin(cutline+v*4.+1.67*sin(cutline*.487));
      float shear=1.-abs(2.*fBm(G*vec2(.022,.084)+vec2(21.,31.))-1.);
      float ore=smoothstep(.65,.89,shear)*(.49+.51*stoneFace);
      vec3 oxide=mix(vec3(.112,.145,.157),vec3(.388,.464,.452),.38+.31*v+.23*strata);
      oxide=mix(oxide,vec3(.388,.297,.216),smoothstep(.79,.988,strata)*(.16+.41*pockets));
      oxide*=1.-ore*.56;
      vec3 moss=mix(vec3(.139,.163,.120),vec3(.408,.424,.263),.48*v+.29*pockets+.23*grain);
      float exposed=smoothstep(100.,285.,yy)*(.34+.65*stoneFace);
      vec3 rock=mix(moss,oxide,.19+.78*exposed);
      rock*=.85+.27*grain;
      float white=smoothstep(240.,398.,yy-22.*pockets)*(1.-smoothstep(.61,.97,stoneFace))*(.76+.24*strata);
      rock=mix(rock,mix(vec3(.273,.340,.356),vec3(.605,.666,.635),.45+.35*grain),white*.88);
      float tread=abs(G.y-(-487.+158.*sin((G.x+600.)*.00172)+32.*sin(G.x*.0061+.64))+.23*sin(G.x*.29));
      float path=(1.-smoothstep(2.0,6.2,tread))*smoothstep(-1580.,-1280.,G.x)*(1.-smoothstep(750.,1050.,G.x));
      rock=mix(rock,vec3(.388,.35,.271)*(.82+.22*pockets+.13*grain),path*.93);
      float blueLine=mix(-487.+158.*sin((G.x+600.)*.00172)+32.*sin(G.x*.0061+.64),
        31.*sin(G.x*.00195)+64.*sin(G.x*.00066)-46.+23.*sin((G.x-1037.)*.0062),smoothstep(350.,1380.,G.x));
      float gap=abs(G.y-blueLine);
      float fault=smoothstep(550.,1060.,G.x)*(1.-smoothstep(1750.,2118.,G.x))*(1.-smoothstep(145.,232.,gap));
      float slateBand=.5+.5*sin(yy*.217+G.x*.047+(G.y-blueLine)*.23+v*3.6);
      float streak=mix(slateBand,.52,smoothstep(.38,2.10,fwidth(yy*.217+G.x*.047+(G.y-blueLine)*.23)));
      vec3 faultStone=mix(vec3(.103,.177,.195),vec3(.373,.475,.482),.21+.42*streak+.28*pockets);
      faultStone*=.84+.23*grain-.33*smoothstep(.63,.90,shear)*stoneFace;
      faultStone=mix(faultStone,vec3(.576,.552,.394),.43*smoothstep(.86,.981,streak)*(.31+.62*stoneFace));
      rock=mix(rock,faultStone,fault*smoothstep(26.,51.,gap)*(.44+.56*stoneFace));
      float route=(1.-smoothstep(2.5,7.,gap+.31*sin(G.x*.07)))*smoothstep(303.,440.,G.x)*(1.-smoothstep(1850.,2008.,G.x));
      rock=mix(rock,mix(vec3(.232,.251,.236),vec3(.438,.449,.370),.61*pockets+.36*grain),route*.91);
      if(G.x>1950.&&G.x<2444.&&G.y>-39.&&G.y<943.){
       float grade=555.;${road}
       float walk=1.-smoothstep(3.7,32.,grade);
       rock=mix(rock,mix(vec3(.256,.269,.237),vec3(.476,.480,.387),.50*pockets+.32*grain),walk*.83);
      }
      ${thunderGravel}
      diffuseColor.rgb=mix(diffuseColor.rgb,rock,edge*.98);
      roughnessFactor=mix(roughnessFactor,.90-.13*ore,edge);
     }
    }
   }`);
 };
 material.customProgramCacheKey=()=>cache()+':thunderglass-oxidized-slate-blue-fault-windcrest-fracture';
}
