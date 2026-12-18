const {sin,cos,PI}=Math,TAU=2*PI,mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),sm=t=>{t=cl(t);return t*t*(3-2*t);};
// Two drafted wrap panels: the half that crosses the chest has an
// effective trailing return on each seam, not a stripe on a single mesh.
export function loomCross(u,v,side){
 const front=.585-.178*v+.012*sin(PI*v),back=front-.5+.038*sin(v*PI);
 const lowerU=side>0?back-.014:front-.015,upperU=side>0?front+.015:back+1+.014;
 const angle=mix(lowerU,upperU,u),s=sin(PI*u),hang=sin(PI*v);
 const roll=(.0011+.0021*sin(PI*v))*Math.exp(-(((side>0?1-u:u)/.074)**2));
 const dart=side*(.0009*cos(37*u+6*v))*(s*hang)**2;
 return [angle,roll+dart+.0005];
}
export function loomLeaf(u,v,side,L,phase,walk){
 const q=(2*u-1),top=.52+.94*u,cord=sm(v/.91);
 const step=Math.sin(6.1*phase+side*.4),lag=walk?.012*step:.004*sin(phase+side);
 const a=side*(top+.56*v+.25*q*cord)+.11*lag*cord;
 const y=(.037-(side>0?.364:.289)*v-.049*(1-q*q)*v)*L+.165*Math.abs(lag)*cord;
 const pleat=(.013*cos((u*3.1+.16*side)*TAU+1.1*v)+.0054*sin((u*5.9)*TAU-2*v))*sm(v/.46);
 const ease=.013+.023*cord+pleat+.35*lag*cord;
 return [a,y,ease];
}
