// Four climate-driven roof geometries, not four paint colours.
// a spans the depth; b runs down the frontage.
export const exchangeRoofName=['laminated snow arch','saddle-cut shade sail','braided reed hip','split rift cap'];
export function exchangeRoof(kind,a,b,l,crown,j,legacy=false){
 const e=Math.abs(b),s=Math.sin(a*Math.PI);
 if(kind===1||legacy)return [crown+.72*Math.cos((a-.20)*Math.PI)-.51*e**1.85+.23*Math.sin(b*5.3+j)*s+
   Math.cos(b*13*Math.PI+.8*a)*(.032+.084*(1-a)),b*l*.602+s*.23];
 if(kind===0){
  const shape=Math.max(0,1-Math.abs(a*2-1))**.68;
  return [crown-.53+2.11*shape-.46*e**3+.095*Math.cos(b*11.0+j)*s,
   b*l*.587+.29*s*Math.sin(b*Math.PI/2)];
 }
 if(kind===2){
  const hip=(Math.sin(a*Math.PI)**.69)*(1-.51*e**4);
  return [crown-.57+1.67*hip+.31*b*s+.095*Math.sin(b*19.+j),b*l*.648-.39*s*Math.sin(b*Math.PI*.5)];
 }
 const open=Math.max(0,1-Math.abs(a-.32)*3.8)**.55;
 const notch=.39*(.5+.5*Math.sin(b*5.7+j*.88))*(.18+.82*e);
 const top=crown+.95*open-.94*a+(.22+.53*s)*Math.sin(b*2.6)+1.27*e**5-notch;
 return [top,b*l*.613+.24*Math.sin(a*3.2+b*4.76)];
}
