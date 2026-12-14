import * as T from 'three';
import {WATER,groundAtWalk} from './world.mjs';
import {stillreedSeat} from './stillreed-floodplain.mjs';
export const stillreedSoundingsBounds={u0:-655,v0:60,uSpan:1310,vSpan:1230};
export const decodeStillreedDepth=value=>value*24-8;
export function stillreedSoundingsTable(size=256){
 const {u0,v0,uSpan,vSpan}=stillreedSoundingsBounds,data=new Uint8Array(size*size);
 let wet=0,sustainable=0;
 for(let z=0;z<size;z++)for(let x=0;x<size;x++){
  const p=stillreedSeat(u0+(x+.5)/size*uSpan,v0+(z+.5)/size*vSpan);
  const depth=WATER-groundAtWalk(p.x,p.z),q=Math.max(0,Math.min(1,(depth+8)/24));
  data[z*size+x]=Math.round(q*255);
  wet+=+(depth>.10);sustainable+=+(depth>5);
 }
 return {data,size,wet,deep:sustainable};
}
export function makeStillreedSoundings(){
 const {data,size}=stillreedSoundingsTable(),t=new T.DataTexture(data,size,size,T.RedFormat,T.UnsignedByteType);
 t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t;
}
