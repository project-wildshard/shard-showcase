import {GLASSCOIL} from './glasscoil-caldera.mjs';
import {CLOUDROOT,cloudRootSeat} from './cloudroot-vale.mjs';
const O=cloudRootSeat(0,0),a=GLASSCOIL.yaw+CLOUDROOT.yaw,co=Math.cos(a),si=Math.sin(a);
const mark=x=>x.toFixed(9);
export const cloudrootGroundRevision='stonebrook-loam-v1';
// A terrain-space material rather than decals or props: actual stream
// banks, rubbly ledges and broad grass patches remain continuous across
// changes of chunk, render detail and floating origin.
export function coatCloudrootGround(m){
 const prior=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=sh=>{
  prior(sh);const key='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(key,key+`
   {
    vec3 p=pFrontier;
    vec2 center=p.xz-vec2(${mark(O.x)},${mark(O.z)});
    vec2 q=vec2(dot(center,vec2(${mark(co)},${mark(-si)})),dot(center,vec2(${mark(si)},${mark(co)})));
    if(abs(q.x)<5100.&&abs(q.y)<5000.){
     float stream=290.*sin(q.x/1000.+.56)+440.*sin(q.x/2380.-.35);
     float bank=abs(q.y-stream),zone=(1.-smoothstep(3330.,4750.,abs(q.x)))*(1.-smoothstep(2060.,3520.,bank));
     if(zone>.001){
      vec3 deltaX=dFdx(frontierDerivativePosition()),deltaY=dFdy(frontierDerivativePosition());
      vec3 n=normalize(cross(deltaX,deltaY)+vec3(0.,1e-12,0.));float footprint=max(length(deltaX),length(deltaY));
      float bands=fBm(q*vec2(.022,.019)+17.),wash=lsN(q*vec2(.143,.087)-27.);
      float broad=lsN(q*.0035+vec2(16.2,42.1));
      float reed=(1.-smoothstep(19.,129.,bank))*(.88-.45*wash);
      float steep=1.-smoothstep(.54,.901,abs(n.y));
      float grain=mix(lsN(q*.78+16.),.5,smoothstep(.23,1.3,footprint));
      float tiny=mix(lsN(q*3.49-92.),.5,smoothstep(.09,.45,footprint));
      float gravel=smoothstep(.58,.89,wash*.53+grain*.47)*(.5+.5*steep);
      float slopeBands=.47+.53*sin(p.y*.76+q.x*.04-q.y*.09+3.23*bands);
      vec3 grass=mix(vec3(.073,.106,.031),vec3(.216,.251,.091),smoothstep(.09,.88,bands*.73+broad*.27));
      vec3 scrub=mix(grass,vec3(.221,.164,.066),smoothstep(.46,.77,wash*.30+broad*.58+bands*.12)*.72);
      vec3 peat=mix(vec3(.062,.056,.034),vec3(.109,.133,.057),.49*grain+.44*bands);
      vec3 rock=mix(vec3(.083,.10,.087),vec3(.224,.225,.181),wash*.62+.31*slopeBands);
      vec3 color=mix(mix(scrub,peat,reed),rock,smoothstep(.04,.72,steep)*(.75+.23*wash));
      color=mix(color,rock*.91,gravel*.37);
      color*=.86+.20*grain+.14*tiny;
      diffuseColor.rgb=mix(diffuseColor.rgb,color,zone*.92);
      roughnessFactor=mix(roughnessFactor,.93-.27*reed*wash-.11*gravel,zone*.91);
     }
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':'+cloudrootGroundRevision;
}
