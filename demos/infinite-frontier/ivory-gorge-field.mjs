// The Ivory Gorge is a scale landmark in the western dune belt. Its dry
// floor is continuous; the stair-cut sides never alter unrelated regions.
export const IVORY={x:-151750,z:33710,extentX:1770,extentZ:2730};
const clamp=t=>Math.min(1,Math.max(0,t)), smooth=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q);};
const mix=(a,b,t)=>a+(b-a)*t;
export function ivoryGorgeCentre(v){return 115*Math.sin(v/384)+72*Math.sin(v/614+.8);}
export function ivoryGorgeSeat(v,side=0){return {x:IVORY.x+ivoryGorgeCentre(v)+side,z:IVORY.z+v};}
export function ivoryRavineProfile(side,v,noise){
 // Tributaries approach from opposite shoulders at different grades. No
 // change to the survey footpath, lower mouth or high-rim expedition.
 const d=Math.abs(side),west=side<0,u=d-110;
 const bend=(west?-.18:.34)*u+Math.sin(u/115+(west?.21:1.07))*(west?21:33);
 const centre=(west?-365:388)+bend;
 const width=(west?29:40)+smooth(220,620,d)*(west?31:47);
 const groove=1-smooth(width*.27,width,Math.abs(v-centre));
 const fade=smooth(138,311,d)*(1-smooth(612,890,d));
 const shoulder=smooth(115,182,d)*(1-smooth(390,495,d));
 const shatter=(noise(side*.023+13,v*.019-11)-.5)*2;
 return {inset:groove*fade*(west?47:58),scarp:shoulder*shatter*(4+7*Math.abs(Math.sin(v*.016)))};
}
export function ivoryGorgeProfile(x,z,y,noise){
 const u=x-IVORY.x,v=z-IVORY.z;if(Math.abs(u)>=IVORY.extentX||Math.abs(v)>=IVORY.extentZ)return y;
 const cross=u-ivoryGorgeCentre(v),d=Math.abs(cross),a=(1-smooth(1150,1710,Math.abs(u)))*(1-smooth(1810,IVORY.extentZ,Math.abs(v)));
 if(a===0)return y;
 const shelf=76+21*Math.cos(v/575)+23*noise(u*.0038+225,v*.0024-773),width=80+35*Math.cos(v*.0031-.6)+15*noise(u*.005+76,v*.004-19),
  face=smooth(width,width+265,d),t=face*8,step=(Math.floor(t)+smooth(.30,.78,t%1))/8;
 const bed=28+3.6*Math.sin(v/172)+4.8*Math.sin(v/510)+2.4*(noise(u*.008+14,v*.007+58)-.5);
 const spurs=10.5*(noise(u*.013+999,v*.008-361)-.3)*Math.sin(Math.PI*face);
 const weathered=(1-smooth(1120,1510,Math.abs(v)))*smooth(60,157,d);
 const ravine=weathered>0?ivoryRavineProfile(cross,v,noise):{inset:0,scarp:0};
 const top=bed+(102+shelf)*step+spurs+weathered*(ravine.scarp-ravine.inset);
 return mix(y,mix(top,y,smooth(width+305,width+1040,d)*.73),a);
}
export function ivoryGorgeEntry(){
 const a=ivoryGorgeSeat(-780,7),b=ivoryGorgeSeat(-760,7);
 return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.045};
}
