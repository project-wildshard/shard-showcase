import {seraAthlete} from './sera-athlete.mjs';
const sm=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const bell=(x,c,r)=>Math.exp(-(((x-c)/r)**2));
export const SERA_CROSSWIND=Object.freeze({...seraAthlete,label:'Sera · Crosswind frame',
 height:1.774,shoulder:.199,chest:.184,hip:.186,waist:.125,arm:.048,leg:.094,depth:1.019,legReach:1.130,crosswind:true});
export const CROSSWIND_STRIDE=Object.freeze({reach:.125,duty:.665,lift:.050});
export const CROSSWIND_RISE=-.018;
export function crosswindTorso(x,h,z,L){
 const a=Math.abs(x),side=Math.sign(x),front=sm(z,.023,.089);
 const width=sm(a,.063,.145),shoulder=sm(h,.256,.31)*(1-sm(h,.34,.399));
 const later=sm(a,.115,.173)*(1-sm(a,.184,.240)),clav=sm(a,.067,.144)*(1-sm(a,.169,.209));
 const under=sm(h,.065,.134)*(1-sm(h,.221,.299))*width;
 const flank=bell(h,.125,.059)*under;
 const back=1-sm(z,-.079,-.020);
 return [L*side*(.0180*shoulder*clav+.0052*flank-.0030*shoulder*later),
  L*(CROSSWIND_RISE*sm(h,.082,.307)-.0135*shoulder*later-.0028*front*shoulder*clav),
  L*(.0042*back*shoulder*clav-.0050*front*under+.0018*front*shoulder*clav)];
}
export function crosswindCalf(p,side,L) {
 const t=-p.y/L,gate=sm(t,.118,.195)*(1-sm(t,.307,.370));
 const edge=sm(Math.abs(p.x),.018,.054),rear=1-sm(p.z,-.069,-.018);
 // Taper to the existing ankle circumference; unaffected boot contact.
 p.x*=1-gate*(.115+.13*edge);
 p.z+=L*gate*(.0065*rear-.0020*sm(p.z,.018,.059));
 return p;
}
export function crosswindRings(rows,L) {
 return rows.map(([y,x,z,c,q],i)=> {
  if(!i||i===rows.length-1)return rows[i];
  const t=-y/L,k=sm(t,.113,.169)*(1-sm(t,.311,.365));
  return [y,x*(1-.148*k),z*(1-.069*k),c+.0016*k,q];
 });
}
export function crosswindSpine(phase,walk,transfer){
 const breath=walk?0:Math.sin(phase*.28);
 return walk?[.008+.007*Math.cos(2*phase),.043*Math.sin(phase-.44),.012*transfer]
   :[-.011+.004*breath,-.012+.009*breath,.006+.005*breath];
}
