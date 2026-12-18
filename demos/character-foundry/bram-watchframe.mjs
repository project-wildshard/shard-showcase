const ease=(x,a,b)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const bell=(v,c,r)=>Math.exp(-(((v-c)/r)**2));
export const BRAM_WATCHFRAME=Object.freeze({label:'Bram · rangy watchman',height:1.86,shoulder:.244,chest:.219,hip:.166,waist:.136,arm:.062,leg:.097,depth:1.053,bodyStudy:'bram-watchframe',upperArmLength:.255});

// Move mass from the deltoid apex into the upper pectoral/trap slope.
// Gates approach zero at the neck tie and pelvic seam.
export function watchframeTorso(x,y,z,covered=false){
 const a=Math.abs(x),s=Math.sign(x),deltoid=bell(a,.177,.056)*bell(y,.318,.052);
 const trap=bell(a,.099,.052)*bell(y,.339-.10*a,.049);
 const waist=bell(a,.113,.049)*bell(y,.116,.050);
 const front=ease(z,.016,.066),back=1-ease(z,-.058,-.006),seam=ease(y,.022,.067)*(1-ease(y,.389,.458));
 const tuck=covered?.79:1;
 return [s*seam*(.0036*trap-.0077*waist-.0046*deltoid)*tuck,
  seam*(.0067*trap-.0101*deltoid)*tuck,
  seam*(.0044*trap*back-.0061*deltoid*front-.0030*waist*front)*tuck];
}
export function watchframeArms(x,z,segment,t){
 const n=segment===0?(1-.078*bell(t,.19,.19)+.026*bell(t,.73,.21)):(1-.052*bell(t,.46,.24));
 const m=segment===0?(1-.068*bell(t,.22,.23)):(1-.036*bell(t,.48,.20));
 return [x*n,z*m];
}
export function watchframeLegs(thigh,shin){
 const map=(rings,scale)=>rings.map(([y,a,b,z,x],i)=>[y,a*scale[i][0],b*scale[i][1],z+scale[i][2],x]);
 return [map(thigh,[[1.014,.966,.001],[.945,.985,-.001],[1.023,1.012,.001],[1.009,1.0,0]]),
  map(shin,[[.945,.980,0],[.970,.992,.001],[.941,.976,-.003],[.975,.976,0]])];
}
