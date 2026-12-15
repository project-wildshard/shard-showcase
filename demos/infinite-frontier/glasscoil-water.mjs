import * as T from 'three';
import {GLASSCOIL,glassCoilSeat} from './glasscoil-caldera.mjs';
import {groundAtWalk,WATER} from './world.mjs';
const R=2820,S=151;
export const glassCoilWetStart=(()=>{
 const a=glassCoilSeat(-550,214),b=glassCoilSeat(-550,54);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.032};
})();
export function glassCoilSoundings(){
 const bytes=new Uint8Array(S*S*4);
 for(let j=0;j<S;j++)for(let i=0;i<S;i++){
  const x=GLASSCOIL.x-R+2*R*i/(S-1),z=GLASSCOIL.z-R+2*R*j/(S-1);
  const d=Math.max(-16,Math.min(16,WATER-groundAtWalk(x,z))),k=(j*S+i)*4;
  const val=Math.round((d+16)*65535/32);
  bytes[k]=val>>8;bytes[k+1]=val&255;bytes[k+3]=255;
 }
 const t=new T.DataTexture(bytes,S,S);
 t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;
 return t;
}
export const glassCoilWaterDecl=`uniform float glassWater;uniform sampler2D glassDepth;`;
export const glassCoilWaterHook=`
 if(glassWater>.005){
  vec2 g=(p-vec2(258280.,-168440.))/5640.+.5;
  if(min(min(g.x,g.y),min(1.-g.x,1.-g.y))>.001){
   vec4 dg=texture2D(glassDepth,g);
   float depth=(dg.r*65280.+dg.g*255.)*32./65535.-16.;
   float light=exp(-max(0.,depth)*.42),rim=exp(-abs(depth-.62)*.55);
   float ribbons=.5+.5*sin(p.x*.162+p.y*.223+clock*.94+.8*a);
   float speck=pow(max(0.,cos(p.x*.331-p.y*.534-clock*.52)*sin(p.x*.27+p.y*.31+clock*.56)),3.);
   vec3 deep=vec3(.018,.147,.179)+vec3(.016,.056,.059)*stream;
   vec3 shallow=mix(vec3(.063,.283,.233),vec3(.218,.463,.325),ribbons*.29+speck*.22);
   float lensA=sin(p.x*.082+p.y*.059+clock*.76+1.75*ribbons);
   float lensB=sin(p.x*.117-p.y*.091-clock*.53+1.53*stream);
   float lowUndulation=.5+.32*lensA+.18*lensB;
   float depthTint=clamp(light*.92+rim*.12,0.,.97);
   vec3 lake=mix(deep,shallow,depthTint);
   lake=mix(lake,vec3(.181,.332,.375),f*(.34+.19*lowUndulation));
   float movingLight=pow(clamp(lowUndulation,0.,1.),5.)*(.11+.24*sun);
   lake+=vec3(.49,.57,.47)*rim*speck*.12+vec3(.63,.65,.54)*sun*.27;
   lake+=movingLight*vec3(.095,.137,.150);
   lake-=vec3(.020,.039,.040)*pow(1.-lowUndulation,2.)*(1.-depthTint*.39);
   rgb=mix(rgb,lake,glassWater);
  }
 }
`;
