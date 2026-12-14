// Saltglass: a maze of tidal sand islands around a curving channel,
// in the distant southeastern littoral. Blend only within this catchment.
export const SALTGLASS={x:103550,z:-134670,RX:3200,RZ:3700,yaw:-.43};
const c=Math.cos(SALTGLASS.yaw),s=Math.sin(SALTGLASS.yaw);
const unit=t=>Math.max(0,Math.min(1,t));
const smooth=(a,b,t)=>{let r=unit((t-a)/(b-a));return r*r*(3-2*r);};
const mix=(a,b,t)=>a+(b-a)*t;
export function saltglassLocal(x,z){const a=x-SALTGLASS.x,b=z-SALTGLASS.z;return {u:c*a-s*b,v:s*a+c*b};}
export function saltglassSeat(u,v){return {x:SALTGLASS.x+c*u+s*v,z:SALTGLASS.z-s*u+c*v};}
const banks=[
 [-760,-1430,394,193,.23,31],[-695,-700,437,215,-.22,42],[-863,41,521,233,-.08,48],
 [-817,845,489,215,.09,36],[-490,1518,352,164,.34,30],
 [647,-1470,446,226,-.28,39],[609,-573,439,224,-.49,46],
 [833,229,548,239,.13,45],[686,1081,445,204,.2,37],
 [363,1600,287,136,-.14,21],[48,-1213,184,105,-.25,14],
 [128,663,169,106,.29,13]
];
export function saltglassIslandsHeight(x,z,y,noise){
 const {u,v}=saltglassLocal(x,z);
 if(Math.abs(u)>SALTGLASS.RX||Math.abs(v)>SALTGLASS.RZ)return y;
 const field=(1-smooth(1780,3080,Math.abs(u)))*(1-smooth(2070,3600,Math.abs(v)));
 if(field<=0)return y;
 const grain=noise(u*.009+719,v*.008-134),warp=37*(noise(u*.006-82,v*.004+97)-.5);
 const undertow=1.1+2.1*noise(u*.0026,v*.0029-200)+.66*Math.sin(u/179+v/341);
 let local=undertow;
 for(const [U,V,a,b,theta,H] of banks){
  if(Math.abs(u-U)>680||Math.abs(v-V)>690)continue;
  const xx=u-U+warp,zz=v-V,ca=Math.cos(theta),sa=Math.sin(theta);
  const along=(xx*ca-zz*sa)/b,across=(xx*sa+zz*ca)/a;
  const r=Math.hypot(along,across)+.10*(grain-.5)+.045*Math.sin(zz/37+U);
  if(r>1.41)continue;
  const wetBeach=6.6+6.1*(1-smooth(.76,1.12,r));
  const dune=H*(1-smooth(.07,.89,r))**1.7*(.66+.34*noise(40+u*.003,73-v*.003));
  local=Math.max(local,mix(undertow,wetBeach+dune,1-smooth(.91,1.32,r)));
 }
 // East and west littoral buffs trace the old shore at the collar. Their
 // original relief continues beyond the feathered field.
 return mix(y,local,field);
}
export function saltglassEntry(){
 const a=saltglassSeat(-695,-725),b=saltglassSeat(353,-620);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};
}
