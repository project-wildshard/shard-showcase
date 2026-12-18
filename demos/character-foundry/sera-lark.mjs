// Lark: independent Sera sculpt sampled on the existing head's indexed cage.
// All the visible nose, malar, jaw, chin and vermilion depths come from a new
// longitudinal meridian and paired surface fields; the back, ears, aperture
// connectivity and exact skinning boundary remain compatible with Foundry.
const clamp=x=>Math.max(0,Math.min(1,x)),ga=(v,c,w)=>Math.exp(-(((v-c)/w)**2)),s=(x,a,b)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const blend=(a,b,t)=>a+(b-a)*t;
const meridian=[[-89,49],[-83,67],[-77,74],[-72,75.2],[-67,75.4],[-61,75.6],[-54,76.1],[-48,76.8],[-40,77.4],[-31,77.7],[-24,77.8],[-12,77.2],[0,74],[12,74.5],[25,77],[40,81],[57,79],[73,72],[93,53]];
const jawWidths=[[-90,.91],[-80,.812],[-66,.822],[-52,.871],[-36,.935],[-16,.96],[8,.98],[30,.99],[55,1]];
function profile(rows,y){let i=1;while(i<rows.length&&y>rows[i][0])i++;if(i===rows.length)return rows[i-1][1];if(y<=rows[0][0])return rows[0][1];const a=rows[i-1],b=rows[i],q=rows[Math.max(0,i-2)],r=rows[Math.min(i+1,rows.length-1)],span=b[0]-a[0],t=(y-a[0])/span,dt=t*(1-t);return blend(a[1],b[1],t)+dt*((1-t)*(span*(b[1]-q[1])/(b[0]-q[0])-(b[1]-a[1]))+t*((b[1]-a[1])-span*(r[1]-a[1])/(r[0]-a[0])));}
export const LARK_EYE=[1.26,1.37];
export function larkSurface(x,y){ // measurements in mm
 const a=Math.abs(x), g=(cx,cy,wx,wy)=>ga(a,cx,wx)*ga(y,cy,wy);
 const round=0.0031*x*x+0.00000042*x**4;
 let z=profile(meridian,y)-round;
 z+=3.1*g(43,-12,24,22)+2.1*g(48,-24,19,24); // tilted anterior malar pad
 z-=2.0*g(42,-43,19,17);z+=2.6*g(19,-36,17,13);
 z-=4.65*g(33,13,21,12); z+=2.02*g(34,29,20,9);
 z+=8.8*g(0,1,7.9,24)+9.0*g(0,-13.5,10.1,15)+3.7*g(0,-19,7.9,8); // bridge, lateral cartilage, tip
 z+=4.45*g(10.8,-21.7,5.7,6.2)-1.35*g(7.9,-24.4,3.0,2.3)+1.25*g(0,-24.8,3.4,4.9)-1.42*g(0,-28,13,5.3);
 z+=.48*g(4.8,-34,3.6,7.9)-.30*g(0,-34,4.2,8);
 const u=a/22, f=1-s(u,.75,1.05), seam=-48.8+2.3*u*u-.6*ga(a,7,4);
 const top=seam+3.1+1.25*ga(a,6.4,3.5)-.6*ga(a,0,3);
 z+=f*(1.28*ga(y,top,3.8)+1.92*ga(y,seam-4.3,4.9)-.69*ga(y,seam,1.75));
 z+=2.33*g(0,-73,18.8,10.8)-1.12*g(0,-62,16,5.9);return z;
}
// Cache foremost z at each source vertex's x/y. Mouth interior and nasal
// folds project behind the same (x,y) as the facial envelope. Retaining
// this signed separation prevents self-intersections when replacing depth.
export function larkOccludedDepth(positions,indices){
 const n=positions.length/3,out=new Float32Array(n), bins=new Map(), step=.005;
 const key=(x,y)=>((x+80)*256+y+90), cell=x=>Math.floor(x/step);
 for(let t=0;t<indices.length;t+=3){
  const ids=[indices[t],indices[t+1],indices[t+2]],xx=ids.map(i=>positions[3*i]),yy=ids.map(i=>positions[3*i+1]),zz=ids.map(i=>positions[3*i+2]);
  if(Math.max(...zz)<.02)continue;
  const [ax,bx,cx]=xx,[ay,by,cy]=yy,det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
  if(Math.abs(det)<1e-12)continue;
  const tri=[by-cy,cx-bx,cy-ay,ax-cx,cx,cy,1/det,...zz];
  for(let j=cell(Math.min(...yy));j<=cell(Math.max(...yy));j++)for(let i=cell(Math.min(...xx));i<=cell(Math.max(...xx));i++){
   const k=key(i,j); if(!bins.has(k))bins.set(k,[]);bins.get(k).push(tri);
  }
 }
 for(let i=0;i<n;i++){
  const [x,y,z]=positions.subarray(3*i,3*i+3);if(z<.017)continue;
  let hi=z;for(const [u,v,r,s,cx,cy,d,a,b,c] of (bins.get(key(cell(x),cell(y)))||[])){
   const A=(u*(x-cx)+v*(y-cy))*d,B=(r*(x-cx)+s*(y-cy))*d,C=1-A-B;
   if(Math.min(A,B,C)>=-1e-5)hi=Math.max(hi,A*a+B*b+C*c);
  }out[i]=Math.min(0,z-hi);
 }return out;
}
export function larkPoint(px,py,pz,occlusion=0){
 const x=px*1000,y=py*1000,z=pz*1000,a=Math.abs(x),side=Math.sign(x);
 const gate=s(y,-91,-76)*(1-s(y,57,84))*s(z,9,44);
 if(!gate)return [px,py,pz];
 const ex=30.8,ey=11.26,d=a-ex,h=y-ey;
 const socket=Math.exp(-((d/23)**2)-((h/17.5)**2));
 const eyeWarp=(1-s(Math.abs(d),14.2,30))*(1-s(Math.abs(h),9,23));
 const noseLip=ga(a,0,26)*ga(y,-47,13);
 let xx=x*(1+(profile(jawWidths,y)-1)*(1-socket));
 xx+=side*d*(LARK_EYE[0]-1)*eyeWarp;
 xx-=x*.13*noseLip;
 let yy=y+(LARK_EYE[1]-1)*h*eyeWarp+.086*d*eyeWarp-.55*ga(d,4,10)*ga(h,6,4.5)*eyeWarp;
 yy+=1.9*ga(a,21,7)*ga(y,-49,8)+1.2*ga(a,0,35)*ga(y,-76,11);
 const surface=larkSurface(xx,yy),gateDepth=1-s(a,57,74);
 const noseRetain=.40*ga(a,0,17)*ga(y,-19,14);
 const chinRetain=.28*ga(a,0,24)*ga(y,-72,11);
 const partial=gateDepth*(1-noseRetain-chinRetain);
 let zz=blend(z,surface+occlusion*1000,partial);
 // Retain the orbital lid's depth relationship to the eyeball, while
 // re-cutting its tilt, width and aperture height in x/y.
 zz=blend(zz,z,socket*.99); 
 return [blend(x,xx,gate)/1000,blend(y,yy,gate)/1000,blend(z,zz,gate)/1000];
}
