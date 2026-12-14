import * as T from 'three';
import {height,WATER} from './world.mjs';
// Depth texture samples exactly the world function used by terrain, and is
// only allocated on entering the coast. A fixed 8-bit buffer is sufficient
// for surf colouring; the ocean is never used as a physics height map.
export const study={x:6740,z:5420,spanX:6680,spanZ:5480,width:418,rows:343};
export function encodeSounding(x,z) {
 return Math.round(255*Math.max(0,Math.min(1,(WATER-height(x,z)+60)/120)));
}
export function buildBlackglassSoundings(){
 const {x,z,spanX,spanZ,width,rows}=study;
 const cells=new Uint8Array(width*rows*4);
 for(let j=0;j<rows;j++)for(let i=0;i<width;i++){
  const d=encodeSounding(x+spanX*(i+.5)/width,z+spanZ*(j+.5)/rows);
  cells[4*(j*width+i)]=d;
  cells[4*(j*width+i)+3]=255;
 }
 const tex=new T.DataTexture(cells,width,rows,T.RGBAFormat);
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 return tex;
}
