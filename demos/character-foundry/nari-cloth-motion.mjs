// Skirt pattern and motion in metres.
// The seam stays underneath the static bias yoke. A heavy inner silk
// relaxes sooner than the lighter embroidered edge but cannot launch it.
const sat=t=>Math.max(0,Math.min(1,t)),mix=(a,b,t)=>a+(b-a)*t;
export function inkpetalFall(depth,L){
 const t=sat((depth/L-.082)/.435);
 const s=t*t*(3-2*t);
 return {carry:.01+.49*s,hem:s*s,fold:s*Math.sqrt(s)};
}
export function inkpetalLag(phase,side,rear,depth,L,walk){
 const {carry,hem,fold}=inkpetalFall(depth,L);
 if(!walk||hem===0)return {carry,lag:0,lift:0,sway:0,flare:0};
 const p=phase-side*Math.PI*.5+(rear?.69:.33);
 const load=Math.sin(p-1.03),release=Math.sin(2*p-.95);
 return {carry:carry*(1-.29*hem),lag:(.113*load+.017*release)*hem,
  lift:L*(.003+Math.abs(Math.sin(p-.53))*.009)*fold,
  sway:side*L*(-.013*load+.003*release)*hem,
  flare:L*(.006*Math.cos(p-.31)+.003*Math.sin(2*p))*fold};
}
export function inkpetalGore({u,v,side,rear,L,b,anchor,d=0}){
 const cut=sat((v-.13)/.87),mixf=cut*cut*(3-2*cut);
 const taper=Math.sin(v*Math.PI*.43);
 const inside=rear?u:1-u,gaussian=(x,b,w)=>Math.exp(-(((x-b)/w)**2));
 const lowerSpread=rear?1.07:.97;
 const upper=rear?1.43:side<0?.052:.025,span=rear?1.74:1.56;
 const a=side*(upper+span*u);
 const [x,y,z]=anchor(.5+a/(2*Math.PI),.827+.038*Math.sin(a+.33),-.006);
 // Bias weave gathers into two gravity-extended folds, not a corrugated
 // tube. Turn-back at the slit begins below the sewn waist.
 const fall=rear?.641:side<0?.438:.531;
 const ray=a+side*taper*(.060+.10*(u-.5));
 const fold=(gaussian(u,.31+.03*v,.13)-.46*gaussian(u,.51+.05*v,.24)+.68*gaussian(u,.77-.04*v,.12))*taper*.014;
 const rearSweep=rear?-.018*taper:0;
 const hx=(b.hip*.81+(.034+fold)*lowerSpread)*Math.sin(ray);
 const split=rear?-.015:.037*(side<0?1:.79);
 const hz=.014+(mix(.165,.152,v)+fold)*Math.cos(ray)+rearSweep+split*inside**3*v;
 const slit=rear?.015*Math.sin(u*Math.PI):(.027+.019*inside)*Math.sin(u*Math.PI);
 const hem=(-fall+.024*Math.cos(a+.38)+slit)*L;
 return [mix(x,hx,mixf)+d*Math.sin(a),mix(y,hem,v),mix(z,hz,mixf)+d*Math.cos(a)];
}
