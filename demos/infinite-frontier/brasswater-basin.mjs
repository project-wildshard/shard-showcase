// An inset oasis sculpted into the dune field. Water is the same height
// as other Frontier bodies; an independent shade palette is local.
export const brasswater={x:-18960,z:-9450,se:Math.sin(.35),co:Math.cos(.35)};
const clip=t=>Math.max(0,Math.min(1,t));
const ease=(a,b,t)=>{const w=clip((t-a)/(b-a));return w*w*(3-2*w);};
export function brasswaterUV(x,z){
 const q=x-brasswater.x,w=z-brasswater.z,{se,co}=brasswater;
 return {u:q*co-w*se,v:q*se+w*co};
}
export function brasswaterWorld(u,v){
 const {x,z,se,co}=brasswater;
 return {x:x+u*co+v*se,z:z-u*se+v*co};
}
export function brasswaterField(x,z,native,noise){
 if(Math.abs(x-brasswater.x)>675||Math.abs(z-brasswater.z)>700)return null;
 const {u,v}=brasswaterUV(x,z),bend=37*Math.sin(v*.0071)+23*Math.sin(v*.017+1.18);
 const tongue=.86+.17*Math.sin(v*.0094+.81)+.14*Math.cos(v*.012+1.88);
 const radial=Math.hypot((u-bend)/(192*tongue),v/414);
 if(radial>=1.41)return null;
 const a=noise(u*.011+14.3,v*.010-33.3,895913),b=noise(u*.023-21.5,v*.031+73.1,895919);
 const inside=1.-ease(.74,1.41,radial),mud=1.1+8.30*ease(.22,.89,radial);
 const knoll=11.2*ease(.56,1.16,radial)*(.44+.65*a);
 const shelf=2.47*b*ease(.27,1.14,radial);
 return {y:native+(mud+knoll+shelf-native)*inside,w:inside,edge:radial};
}
export const brasswaterRadius=(x,z)=>{
 if(Math.abs(x-brasswater.x)>650||Math.abs(z-brasswater.z)>660)return 0;
 const {u,v}=brasswaterUV(x,z);
 return 1.-ease(.66,1.55,Math.hypot(u/242,v/426));
};
