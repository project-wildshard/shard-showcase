import {WATER,groundAtWalk,mix,clip} from './world.mjs';
export const reedwaterRookery={x:24865,z:-16645,yaw:3.5342917352885173};
const [s,c]=[Math.sin(reedwaterRookery.yaw),Math.cos(reedwaterRookery.yaw)];
export const onRookery=(u,v)=>({x:reedwaterRookery.x+u*c+v*s,z:reedwaterRookery.z-u*s+v*c});
export const localRookery=(x,z)=>({u:(x-reedwaterRookery.x)*c-(z-reedwaterRookery.z)*s,v:(x-reedwaterRookery.x)*s+(z-reedwaterRookery.z)*c});
export const reedwaterWalk={...onRookery(0,-16.8),yaw:reedwaterRookery.yaw,pitch:.012};
export const reedwaterVista={...onRookery(1.76,106.4),yaw:reedwaterRookery.yaw-.135,pitch:.028};
export const dockGate=147.4,reedwaterGateStation={u:1.45,v:144.1};
export const reedwaterEnd=226;
const curve=t=>{const q=clip(t);return q*q*(3-2*q);};
export function walkRookeryY(v){
 const rain=.07*Math.sin(v*.073)+.028*Math.sin(v*.17+.2);
 return 9.38+rain+.57*(1-curve((v+8)/12))+(v>197?.18*curve((v-197)/13):0);
}
export function rookeryWidth(v){
 const fat=(a,b)=>Math.min(curve((v-a)/3.5),curve((b-v)/3.5));
 return 3.82+8.5*fat(67,96)+7.6*fat(177,223)+2.9*fat(139,163);
}
export function rookeryDeckAt(x,z,ground){
 const {u,v}=localRookery(x,z),on=v>=-8&&v<=reedwaterEnd&&Math.abs(u)<rookeryWidth(v);
 return on?Math.max(ground,walkRookeryY(v)):ground;
}
export function atReedwaterGate(x,z,y){
 const {u,v}=localRookery(x,z);
 return Math.abs(u-reedwaterGateStation.u)<3.7&&Math.abs(v-reedwaterGateStation.v)<3.7&&Math.abs(y-walkRookeryY(v))<.94;
}
export const rookeryCabins=[
 {u:-7.3,v:83.4,w:6.7,l:14.2,door:1,name:'Weather shed'},
 {u:7.3,v:85.6,w:6.3,l:12.6,door:-1,name:'Reed loft'},
 {u:-6.9,v:188.5,w:6.6,l:16.4,door:1,name:'Watch house'},
 {u:6.47,v:206,w:6.8,l:13.6,door:-1,name:'Dye room'},
];
export function rookeryAllowed(p,x,z,gateOpen){
 const q=localRookery(x,z),before=localRookery(p.x,p.z),{u,v}=q;
 if(Math.abs(v)>235||Math.abs(u)>15)return true;
 if(p.y<walkRookeryY(v)-.85)return true;
 const on=before.v>0&&before.v<reedwaterEnd-.6&&Math.abs(before.u)<rookeryWidth(before.v);
 if(on&&v>=0&&v<=reedwaterEnd&&Math.abs(u)>=rookeryWidth(v)-.28)return false;
 if(!gateOpen&&Math.abs(v-dockGate)<.58&&Math.abs(u)<rookeryWidth(v))return false;
 for(const h of rookeryCabins){
  const dx=Math.abs(u-h.u),dz=Math.abs(v-h.v);
  if(dx<h.w/2+.12&&dz<h.l/2+.14)return false;
 }
 return true;
}
