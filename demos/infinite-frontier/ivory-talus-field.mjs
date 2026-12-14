import {IVORY,ivoryGorgeCentre} from './ivory-gorge-field.mjs';
export function ivoryTalusStyle(x,z){
 const v=z-IVORY.z,u=x-IVORY.x-ivoryGorgeCentre(v),d=Math.abs(u);
 if(Math.abs(v)>1540||d>597)return null;
 const g=u<0?-365:388,bend=(u<0?-.18:.34)*(d-110)+Math.sin((d-110)/115+(u<0?.21:1.07))*(u<0?21:33);
 const wash=Math.abs(v-g-bend);
 // Preserve the entire dry foot route, the rim route, and navigable gullies.
 return {u,d,v,wash,want:d>49&&d<149&&wash>31};
}
