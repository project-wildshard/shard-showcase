import * as T from 'three';
import {WATER,height} from './world.mjs';
export const pondSurvey={x:-19610,z:-10100,side:1300,samples:231};
export function buildBrasswaterSoundings(){
 const {x,z,side,samples}=pondSurvey,data=new Uint8Array(samples*samples*4);
 for(let j=0;j<samples;j++)for(let i=0;i<samples;i++){
  const y=height(x+side*(i+.5)/samples,z+side*(j+.5)/samples);
  const k=4*(j*samples+i);
  data[k]=Math.round(Math.max(0,Math.min(1,.50+(WATER-y)/28))*255);
  data[k+3]=255;
 }
 const tex=new T.DataTexture(data,samples,samples,T.RGBAFormat);
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 return tex;
}
