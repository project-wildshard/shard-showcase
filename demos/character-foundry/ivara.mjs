// Ivara, an adult aerial duelist. Units are metres, +Z faces the viewer.
// All landmarks operate on the shared topology; the neck edge stays pinned.
export const IVARA_BODY={label:'Ivara · aerial duelist',height:1.735,shoulder:.174,chest:.173,hip:.188,waist:.118,arm:.048,leg:.092,cut:'vermillion',legReach:1.071,depth:1.035,feminine:true};
// A lighter adult stage frame. Longer reach and a tapered thigh profile are
// drafted into the same shoulder, waist, sleeve and boot fitting pipeline.
export const IVARA_STAGE={...IVARA_BODY,label:'Ivara · terrace dancer',height:1.772,shoulder:.168,chest:.159,hip:.179,waist:.121,arm:.043,leg:.085,legReach:1.113,depth:1.006,terraceDancer:true};
export function stageLegRings(thigh,shin){
 const t=[.98,.962,.974,1.029],d=[.947,.951,.971,1.011];
 return [
  thigh.map(([y,x,z,zc,xc],i)=>[y,x*t[i],z*d[i],zc-[.000,.004,.007,.005][i],xc+[0,-.0015,.003,.004][i]]),
  shin.map(([y,x,z,zc,xc],i)=>[y,x*[.98,.98,.91,1.0][i],z*[.97,.93,.924,.996][i],zc-.003*(i===2),xc-.0015*(i===2)])
 ];
}
export const IVARA_FACE=[.080,.057,.082,.0148];
export const IVARA_STYLE=Object.freeze({label:'Ivara · Garnet',body:'Ivara',face:'Garnet',hair:'Cinder cascade',eyes:'Brown',tone:4,hue:2,facialHair:'Clean-shaven',ensemble:'moon-cantor-robe-1'});
const bell=(n,r)=>Math.exp(-(n*n)/(r*r)),clamp=x=>Math.min(1,Math.max(x,0));
export function garnetSculpt(x,y,z){
 const a=Math.abs(x),sg=Math.sign(x),front=clamp((z-.025)/.036),seam=clamp((y+.094)/.016),f=front*seam;
 // Long facial break towards a compact chin, cheek crest offset to the sides,
 // relaxed lips with mildly raised lateral corners, an upturned shorter tip.
 const pad=(cx,cy,rx,ry)=>bell(a-cx,rx)*bell(y-cy,ry);
 const arch=pad(.053,-.015,.024,.022),jaw=pad(.057,-.060,.029,.023),chin=pad(.010,-.077,.027,.016);
 const alar=pad(.014,-.024,.010,.012),tip=pad(.001,-.016,.012,.013);
 const corner=pad(.024,-.050,.010,.014),midLip=pad(0,-.050,.018,.012),lid=pad(.043,.013,.012,.011);
 const buccal=pad(.046,-.043,.021,.019),brow=pad(.041,.031,.014,.008);
 return [f*(sg*(-.0019*arch-.0026*jaw-.0035*alar-.0012*chin)+.00048*midLip),
  f*(.0023*arch+.0016*chin+.0013*tip+.0023*corner+.0006*lid+.0008*brow),
  f*(-.0017*arch-.0014*jaw+.0017*chin-.0059*tip-.0031*alar-.0017*buccal+.0013*midLip+.0007*corner)];
}
