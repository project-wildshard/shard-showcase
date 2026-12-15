import {nacreSeat,smoothNacre} from './nacre-sound-field.mjs';
import {STAVEHAVEN} from './nacre-stavehaven-field.mjs';
export const staveLightSeat=nacreSeat(STAVEHAVEN.s-145,STAVEHAVEN.v+94);
export function staveTwilight(x,z,regionalWeight=1){
 const dx=x-staveLightSeat.x,dz=z-staveLightSeat.z;
 if(Math.abs(dx)>1880||Math.abs(dz)>1880||regionalWeight<=0)return 0;
 return regionalWeight*(1-smoothNacre(563,1830,Math.hypot(dx,dz)));
}
