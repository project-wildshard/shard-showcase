// Weathered ironstone walls around a sinuous 9.4 km outer-world valley.
// The distant landform, near terrain, cliff colour and walk share one field.
export const VEIL={x:405180,z:-83340,yaw:.41};
const C=Math.cos(VEIL.yaw),S=Math.sin(VEIL.yaw);
export function veilSeat(s,v){return {x:VEIL.x+C*s+S*v,z:VEIL.z-S*s+C*v};}
export function veilLocal(x,z){const a=x-VEIL.x,b=z-VEIL.z;return {s:C*a-S*b,v:S*a+C*b};}
export const smooth=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
export const veilAxis=s=>240*Math.sin((s+320)*.00066)+126*Math.sin(s*.00128-.8);
export const veilRoad=s=>veilAxis(s)-69+29*Math.sin(s*.0027+.4);
export function veilZone(x,z){
 if(Math.abs(x-VEIL.x)>7200||Math.abs(z-VEIL.z)>6500)return 0;
 const {s,v}=veilLocal(x,z);
 return(1-smooth(4450,5650,Math.abs(s)))*(1-smooth(1530,2810,Math.abs(v-veilAxis(s))));
}
function spur(s,v,x,z,l,w,h){
 const d=((s-x)/l)**2+((v-z)/w)**2;
 return h*(1-smooth(.09,1.24,d));
}
export function shapeVeil(x,z,base,N){
 const w=veilZone(x,z);if(!w)return base;
 const p=veilLocal(x,z),s=p.s,v=p.v-veilAxis(p.s);
 const wind=N(s*.00218+73,v*.00234+29),fine=N(s*.0069+86,v*.0073);
 const floor=57+(s+2300)*.012+11*Math.cos((s+193)*.0019)+9*wind;
 const road=Math.abs(p.v-veilRoad(s)),pathFloor=59+(s+2300)*.012+11*Math.cos((s+193)*.0019);
 const cross=Math.abs(v),setback=234+128*Math.sin(s*.0022+1.64)**2+59*Math.sin(s*.0057+v*.0031);
 const D=cross-setback,shoulder=181+34*Math.sin(s*.00052+2.3)+66*wind;
 const wall=shoulder*(.25*smooth(0,178,D)+.52*smooth(140,231,D)+.20*smooth(241,310,D));
 const gully=(1-Math.abs(2*N(s*.0059+v*.0028+11,v*.00396)-1))**5.2;
 const shelves=5.8*smooth(15,270,D)*Math.sin(.038*D+.00534*s+2.4*wind)
   +8.2*smooth(80,152,D)*fine;
 const crown=spur(s,v,-910,-490,305,220,126)+spur(s,v,-320,439,350,207,151)
  +spur(s,v,412,460,401,252,173)+spur(s,v,850,-480,362,215,134)
  +spur(s,v,1650,-459,580,247,150)+spur(s,v,-1650,437,363,212,93);
 const cut=floor+wall*(1-.47*gully)+shelves+crown;
 const paved=cut+(pathFloor-cut)*(1-smooth(5.2,22,road))*smooth(-4600,-4150,s)*(1-smooth(3760,4200,s));
 return base+(paved-base)*w;
}
export const VEIL_WEST={id:'veilbreak-iron-valley',name:'Veilbreak Escarpment',...veilSeat(-1560,veilRoad(-1560)),major:true,tint:'#b37549'};
export const VEIL_GATE={id:'veilbreak-gate-of-shales',name:'Veilbreak · Gate of Shales',...veilSeat(555,veilRoad(555))};
export function veilEntry(){
 const a=VEIL_WEST,b=veilSeat(-1220,veilRoad(-1220)+25);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.043};
}

export const ARCH_S=-985,ARCH_V=veilRoad(ARCH_S)+24;
export const VEIL_STONE_WINDOW={id:'veilbreak-rain-window',name:'Veilbreak · Rain Window',...veilSeat(ARCH_S,ARCH_V)};
