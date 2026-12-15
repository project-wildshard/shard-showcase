// Tileable cedar bark: a baked microtexture with longitudinal splits, plates,
// and few irregular knot scars. Generated once; no image download.
const frac=x=>x-Math.floor(x),sm=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
const base=[[121,91,65],[164,121,89],[78,66,52],[48,45,42]];
const TAU=Math.PI*2,wrap=(a,m)=>((a%m)+m)%m;
const seed=(x,y,k)=>frac(Math.sin(14.536*x+47.862*y+97.62*k)*43758.5453);
function blend(u,v,n,m,k){
 const x=u*n,y=v*m,a=Math.floor(x),b=Math.floor(y),sx=sm(0,1,x-a),sy=sm(0,1,y-b),
  x0=wrap(a,n),x1=wrap(a+1,n),y0=wrap(b,m),y1=wrap(b+1,m),
  c=seed(x0,y0,k)*(1-sx)+seed(x1,y0,k)*sx,d=seed(x0,y1,k)*(1-sx)+seed(x1,y1,k)*sx;
 return c*(1-sy)+d*sy;
}
export function bakeMorrowBark(size=256){
 const color=new Uint8Array(size*size*4),depth=new Uint8Array(size*size*4);
 const scars=[[.18,.48,.023,.063],[.51,.72,.021,.071],[.76,.18,.016,.048]];
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=i/size,v=j/size,course=blend(u,v,17,4,4),rise=blend(u,v,39,13,11),fiber=blend(u,v,93,35,33),grit=blend(u,v,131,117,41);
  const warped=frac(u+.049*(course-.5)+.016*(rise-.5)),ridge=frac(warped*27+blend(u,v,9,4,8)*.13);
  const fissure=(1-sm(.019,.133,Math.min(ridge,1-ridge)))*(.49+.51*fiber),
   side=sm(.13,.31,ridge)*(1-sm(.49,.91,ridge)),breaks=sm(.66,.93,rise)*sm(.37,.81,course);
  let knot=0,ring=0;
  for(const [x,y,r1,r2] of scars){
   const d=Math.hypot(Math.sin((u-x)*Math.PI)/Math.PI/r1,Math.sin((v-y)*Math.PI)/Math.PI/r2);
   knot=Math.max(knot,1-sm(.14,1.02,d));ring=Math.max(ring,(1-sm(1.2,2.53,d))*(.5+.5*Math.sin(16*d+TAU*course)));
  }
  const stain=sm(.48,.78,course+rise*.2)*.42+.27*ring,shade=1-.56*fissure-.16*breaks-.34*knot+.17*side+.15*(grit-.5);
  const k=(j*size+i)*4;
  for(let n=0;n<3;n++)color[k+n]=Math.min(255,Math.floor((base[0][n]*(1-stain)+base[2][n]*stain+side*(base[1][n]-base[0][n])*.43)*shade+base[3][n]*knot*.14));
  color[k+3]=255;
  depth[k]=depth[k+1]=depth[k+2]=Math.floor(66+103*shade+38*side-40*fissure);depth[k+3]=255;
 }
 return {size,color,depth};
}
