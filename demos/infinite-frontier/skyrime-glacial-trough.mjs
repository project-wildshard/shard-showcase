export const skyrime={x:-38350,z:-49912,s:.9385605066605955,c:-.34511472778918934};
const mix=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,t)=>{const q=Math.max(0,Math.min(1,(t-a)/(b-a)));return q*q*(3.-2.*q);};
export function skyrimeSeat(u,v){
 const {x,z,s,c}=skyrime;return {x:x+u*c+v*s,z:z-u*s+v*c};
}
export function skyrimeLocal(x,z){
 const X=x-skyrime.x,Z=z-skyrime.z,{s,c}=skyrime;return {u:X*c-Z*s,v:X*s+Z*c};
}
export function skyrimeStrength(x,z){
 if(Math.abs(x-skyrime.x)>2000||Math.abs(z-skyrime.z)>2000)return 0;
 const {u,v}=skyrimeLocal(x,z);
 return (1.-sm(920,1630,Math.hypot(u,v*.85)))*sm(-820,-210,v);
}
export function shapeSkyrime(x,z,base,N){
 if(Math.abs(x-skyrime.x)>1780||Math.abs(z-skyrime.z)>1650)return base;
 const {u,v}=skyrimeLocal(x,z);
 const edge=sm(105,338,v)*(1.-sm(1070,1640,v))*(1.-sm(535,923,Math.abs(u)));
 if(edge<.00001)return base;
 const patch=N(u*.0083+72,v*.0064-17,714831),teeth=N(u*.0317+16,v*.0246-39,714838),shelf=N(u*.0158+31,v*.0107,714842);
 const thalweg=44*Math.sin(v*.00689-2.18)+68*(patch-.51),bank=Math.abs(u-thalweg);
 const bottom=118+12.6*patch-18.6*sm(350,1380,v)+11.2*teeth;
 const wall=sm(144,446,bank),mesa=sm(230,328,bank)*(1.-sm(515,805,bank));
 const roar=184*mesa*(.39+.63*Math.pow(patch,1.07))*(.31+.69*sm(280,530,v));
 const wallGrain=(.37+.63*sm(.31,.76,shelf))*19.8;
 const floor=mix(bottom,base,wall*.92)+roar+wallGrain*mesa;
 const iceBand=sm(256,446,v)*(1.-sm(981,1330,v))*(1.-sm(95,193,bank));
 const melt=(.54+.31*shelf)*12.5*iceBand*sm(.35,.65,patch);
 const moraine=29.5*Math.exp(-((bank-178-18*teeth)**2)/3400)*sm(380,900,v);
 return mix(base,floor+melt+moraine,edge);
}
