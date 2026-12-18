import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
export const SADDLEWRAP='storm-lancer-saddlewrap';
export const SADDLEWRAP_HIDE=0x53372d;
const {sin,cos,atan2,PI}=Math,TAU=2*PI;
const sm=(x,a,b)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
export function saddlewrapMask(x,y,z,side,L,width,palm){
 const p=y/L, t=z/width,d=x*side/width;
 // Choose each digit's longitudinal chart within the palm rest frame.
 const lane=t>.014?0:t>-.016?1:t>-.038?2:3;
 const angular=atan2(d+.026,t-[.026,.001,-.027,-.046][lane]);
 const correction=sin(angular)*.004+cos(angular)*.002;
 const cap=[-.111,-.118,-.109,-.086][lane];
 const distal=p-cap+correction;
 const wrist=.032-p+.004*cos(d*41+t*26);
 // The wrap body is continuous. Between bands the leather thins to
 // its inward backing, so cut edges cannot punch holes near joints.
 return Math.min(distal,wrist,(palm-.38)*.102);

}
export function saddleWrapRelief(x,y,z,side,L,width){
 const q=z/width,a=x*side/width,lane=q>.014?0:q>-.016?1:q>-.037?2:3;
 const az=atan2(a+.026,q-[.026,.001,-.027,-.046][lane]);
 const yMm=y/L+sin(az)*.004-cos(az)*.0018;
 const blend=sm(-yMm,.042,.061),phase=TAU*((yMm+.007*cos(q*54))*45.+.12*az);
 return blend*(.00055+.00125*Math.max(0,cos(phase))**2);
}
export function wrapCuff(rows,side,L,u,v,d=0,upperOverlap=0){
 const a=(u-.5)*TAU,front=cos(a),s=sin(a);
 // A canted seam wraps more than 360 degrees and doubles back into
 // the palm, with only a few mm of surface height at the bound edge.
 const y=(-.228+(.044+upperOverlap)*v+.0055*s*side+.0022*front+.002*sin(v*PI)*s)*L;
 const [rx,rz,z,x]=ringAt(rows,y),p=.0024+.0007*sin(PI*v)+d;
 return [x+(rx+p)*s,y,z+(rz+p)*front];
}
export function fitSaddlewrapCuff({arms,L,coppergate=false},{surface,strip}){
 const flesh=finish(SADDLEWRAP_HIDE,'hide'),returnMat=finish(0x6b4935,'hide'),wax=finish(0xab8e70,'linen');
 flesh.roughness=.87;returnMat.roughness=.79;
 for(const {fore,forearm,s}of arms){
  const f=(u,v,d)=>wrapCuff(forearm,s,L,u,v,d,coppergate?.024:0);
  surface(fore,flesh,(u,v)=>f(u,v,0),56,24).name='Saddlewrap / thin tanned wrist';
  surface(fore,returnMat,(u,v)=>f(u,.25+.23*v+.13*sin((u-.22)*TAU),.0008),54,10).name='Saddlewrap / returning leather band';
  for(const v of [.105,.455,.92])strip(fore,wax,Array.from({length:48},(_,i)=>f(i/47,v,.00065)),.00038);
 }
}
export function saddlewrapMaterial(m,L){
 const original=m.onBeforeCompile,key=m.customProgramCacheKey.bind(m);
 m.customProgramCacheKey=()=>key()+'/saddlewrap';
 m.onBeforeCompile=function(s){
  original.call(this,s);
  s.vertexShader='attribute vec3 saddleRest;varying vec3 saddleCut;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsaddleCut=saddleRest;');
  s.fragmentShader='varying vec3 saddleCut;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec3 sw=saddleCut/${L.toFixed(6)};
    float grain=sin(326.*(sw.y+.21*sw.z)+.45*sin(sw.x*272.));
    float turn=fract((-sw.y+.085*sw.z+.0065*cos(sw.z*55.))*48.);
    float groove=1.-smoothstep(.08,.15,abs(turn-.5));
    diffuseColor.rgb*=.96+.08*grain-.26*groove;
   }`);
 };
}
