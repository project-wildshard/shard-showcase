import * as T from 'three';
import {frostglassSeat} from './frostglass-inlet-field.mjs';
import {height,WATER} from './world.mjs';

export const FROST_SOUNDINGS=Object.freeze({s:-487,v:-1055,w:1847,d:1555,n:160,bias:12,span:78});
const {s,v,w,d,n,bias,span}=FROST_SOUNDINGS;
const clip=t=>Math.max(0,Math.min(1,t));
export function encodeFrostDepth(depth){return Math.round(255*clip((depth+bias)/span));}
export function decodeFrostDepth(value){return value*span/255-bias;}
export function frostHeightDepth(x,z){return WATER-height(x,z);}
export function makeFrostSoundings(){
 const bytes=new Uint8Array(n*n),t=new T.DataTexture(bytes,n,n,T.RedFormat,T.UnsignedByteType);
 t.unpackAlignment=1;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;
 let row=0;
 return {texture:t,fill(count=3){
  while(row<n&&count-->0){
   for(let ix=0;ix<n;ix++){
    const spot=frostglassSeat(s+(ix+.5)*w/n,v+(row+.5)*d/n);
    bytes[row*n+ix]=encodeFrostDepth(frostHeightDepth(spot.x,spot.z));
   }
   row++;
  }
  if(row===n)t.needsUpdate=true;
  return row===n;
 },count(){return row;},dispose(){t.dispose();}};
}
export const FROST_SHORE_GLSL=`
  if(frostTideReady>.5){
   vec2 uv=(loc-vec2(${s.toFixed(1)},${v.toFixed(1)}))/vec2(${w.toFixed(1)},${d.toFixed(1)});
   if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))>.003){
    float depth=texture2D(frostTideSoundings,uv).r*${span.toFixed(1)}-${bias.toFixed(1)};
    float edge=1.-smoothstep(0.35,11.2,max(0.,depth));
    float shoal=exp(-max(0.,depth)*.106);
    float sheen=.5+.5*sin(loc.x*.23+loc.y*.15-clock*1.49+.77*sin(loc.x*.092-loc.y*.178));
    float lace=.5+.5*sin(loc.x*.77-loc.y*.57-clock*2.98+.71*sin(loc.y*.522+loc.x*.21));
    float laceAA=mix(lace,.48,smoothstep(.70,3.40,footprint));
    float perim=1.-smoothstep(.015,.047,max(abs(uv.x-.5)-.448,abs(uv.y-.5)-.448));
    float wash=edge*(.34+.66*smoothstep(.42,.77,sheen*.67+laceAA*.48));
    frostShallows=perim*shoal;
    vec3 shelfWater=mix(vec3(.037,.137,.121),vec3(.104,.258,.207),.31+.69*shoal);
    water=mix(water,shelfWater,shoal*perim*.47);
    water+=vec3(.56,.67,.62)*perim*wash*.30;
   }
  }
`;
