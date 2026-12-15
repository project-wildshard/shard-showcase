import {cloudRootProfile} from './cloudroot-vale.mjs';
import {crownCirqueHeight} from './arc-crown-cirque.mjs';
import {saddleButtresses} from './arc-saddle-buttresses.mjs';
import {cinderwayBed} from './arc-cinderway.mjs';
import {glassCoilLocal,glassCoilSeat} from './glasscoil-caldera.mjs';
const mix=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,t)=>{const p=Math.max(0,Math.min(1,(t-a)/(b-a)));return p*p*(3-2*p);};
export const ARC={start:6700,end:71100,wing:21500};
export function glassArcAxis(u){
 const t=u-9700;
 return -5680+.26*t+3480*Math.sin(t/20100)+930*Math.sin(t/5510+.2);
}
export function glassArcHeight(x,z,original,N){
 const {u,v}=glassCoilLocal(x,z);
 if(u<ARC.start||u>ARC.end)return original;
 const axis=glassArcAxis(u),d=v-axis;
 if(Math.abs(d)>ARC.wing)return original;
 // An oblique spine, not circular height bumps. Three summit groups
 // share a broad plateau and split on opposite sides of a drainage cut.
 const reach=sm(ARC.start,15200,u)*(1-sm(59400,ARC.end,u));
 const shoulder=1-sm(7600,ARC.wing,Math.abs(d));
 const main=1-sm(780,11100,Math.abs(d+.96*1700*Math.sin(u/6710)));
 const flank=1-sm(880,6600,Math.abs(d-5340-870*Math.sin(u/4290)));
 const strength=N(u*.00027+26,v*.00032-19);
 const base=51+60*N(u*.00022-83,v*.00033+62)+36*N(u*.00091-26,v*.0008+30);
 const crest1=Math.exp(-((u-25700)**2)/77000000);
 const crest2=Math.exp(-((u-41900)**2)/39800000);
 const crest3=Math.exp(-((u-56800)**2)/52000000);
 const echelon=Math.max(crest1,crest2,crest3);
 const mafic=1-Math.abs(2*N(u*.00131+80,v*.00121-81)-1);
 const gullies=Math.pow(Math.max(0,1-Math.abs(2*N(u*.00079+40,v*.00081-30)-1)),5.4);
 const summit=(103+296*echelon+118*strength+62*mafic)*main;
 const split=(51+133*echelon+34*strength)*flank*(.58+.42*Math.sin(u/5910)**2);
 const cut=59*gullies*(.41+.59*main);
 const terraced=22*(.5+.5*Math.sin(v*.0018+u*.00098+3.4*strength))*flank;
 const arc=crownCirqueHeight(u,v,mix(original,base+summit+split-cut+terraced,reach*shoulder)+saddleButtresses(u,v,N),N);
 return cinderwayBed(u,v,cloudRootProfile(u,v,arc,N));
}
export function glassArcReviewSeat(){
 const u=17200,v=glassArcAxis(u)+7400,a=glassCoilSeat(u,v),q=glassCoilSeat(u+350,v-100);
 return {...a,yaw:Math.atan2(q.x-a.x,q.z-a.z),pitch:.028};
}
