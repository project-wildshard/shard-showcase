const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const g=(t,c,w)=>Math.exp(-(((t-c)/w)**2));

// Sculpt cross-sections perpendicular to the upper arm/forearm bones.
// Angle-dependent muscle masses replace uniform tubes without moving
// the elbow, wrist or other attachment points.
export function armForm(x,z,segment,t,side,mass=1,covered=false){
 const strength=(covered?.36:1)*mass;
 const mask=smooth(t,.025,.14)*(1-smooth(t,.70,.94));
 const theta=Math.atan2(z,x*side),front=Math.max(0,Math.sin(theta)),outer=Math.max(0,Math.cos(theta)),back=Math.max(0,-Math.sin(theta));
 if(mask<=0)return [x,z];
 const flex=segment===0?
  .11*g(t,.35,.21)*front**2+.073*g(t,.30,.25)*back**2-.046*g(t,.69,.15)*outer:
  .116*g(t,.27,.20)*outer**2+.088*g(t,.36,.19)*back**2-.058*g(t,.69,.18)*front**2;
 const ridge=segment===0?.0017*g(t,.43,.20)*back:.0022*g(t,.32,.22)*outer;
 const amount=1+mask*strength*flex;
 return [x*amount+side*ridge*mask*strength*.63,z*amount-ridge*mask*strength*.58];
}
