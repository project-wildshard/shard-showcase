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
// Finer soundings in the working harbor only. The offshore atlas and its
// existing row budget stay as they are; this narrow chart follows tidal flats.
export const FROST_HARBOR_SOUNDINGS=Object.freeze({s:264,v:-827,w:514,d:252,cols:176,rows:112,bias:4,span:37});
const h=FROST_HARBOR_SOUNDINGS;
export function makeFrostHarborSoundings(){
 const {s,v,w,d,cols,rows,bias,span}=h;
 const samples=new Uint8Array(cols*rows),tex=new T.DataTexture(samples,cols,rows,T.RedFormat,T.UnsignedByteType);
 tex.unpackAlignment=1;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;
 let iy=0;
 return {texture:tex,count:()=>iy,fill(maxRows=3){
  while(iy<rows&&maxRows-->0){
   const z=v+(iy+.5)*d/rows;
   for(let ix=0;ix<cols;ix++){
    const p=frostglassSeat(s+(ix+.5)*w/cols,z);
    samples[iy*cols+ix]=Math.round(255*clip((frostHeightDepth(p.x,p.z)+bias)/span));
   }
   iy++;
  }
  if(iy===rows)tex.needsUpdate=true;
  return iy===rows;
 },dispose(){tex.dispose();}};
}
export const FROST_SHORE_GLSL=`
  if(frostTideReady>.5){
   vec2 uv=(loc-vec2(${s.toFixed(1)},${v.toFixed(1)}))/vec2(${w.toFixed(1)},${d.toFixed(1)});
   if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))>.003){
    float depth=texture2D(frostTideSoundings,uv).r*${span.toFixed(1)}-${bias.toFixed(1)};
    float harborWeight=0.;
    if(frostHarborReady>.5){
     vec2 uvh=(loc-vec2(${h.s.toFixed(1)},${h.v.toFixed(1)}))/vec2(${h.w.toFixed(1)},${h.d.toFixed(1)});
     harborWeight=smoothstep(.014,.104,min(min(uvh.x,uvh.y),min(1.-uvh.x,1.-uvh.y)));
     if(harborWeight>.001){
      float hd=texture2D(frostHarborDepth,uvh).r*${h.span.toFixed(1)}-${h.bias.toFixed(1)};
      depth=mix(depth,hd,harborWeight);
     }
    }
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
    // Both strands travel shoreward by depth, rather than across land
    // using world UV waves. Keep the intermittent froth near the waterline.
    if(harborWeight>.001){
     float wind=.48+.52*sin(loc.x*.111+loc.y*.043+1.12*sin(loc.x*.035));
     float now=fract(clock*.48+wind*.63);
     float lip=1.-smoothstep(.19,.48+fwidth(depth)*1.3,abs(depth-(2.32-now*1.91)));
     float d2=depth-(.85+(1.-now)*.47);
     float atShore=1.-smoothstep(.09,.38+fwidth(depth)*1.45,abs(d2));
     float gap=smoothstep(.29,.75,laceAA*.61+sheen*.46);
     float roll=sin(now*3.14159265);
     float foam=(.16*lip*gap*roll+.09*atShore*gap)*smoothstep(.00,.18,depth);
     water+=harborWeight*perim*foam*vec3(.60,.77,.70);
    }
   }
  }
`;
