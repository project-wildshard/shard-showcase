// Generate one botanical needle cluster, not a filled foliage plate.
// Repeated paired needles leave clear air between the bowed branchlets.
const fract=x=>x-Math.floor(x);
const R=(a,b)=>fract(Math.sin(31.719*a+73.539*b+11.27)*98215.317);
export function makeMorrowSpruceRGBA(){
 const size=256,pixels=new Uint8Array(size*size*4),edge2=(x,y)=>Math.hypot(x,y);
 let marks=0;
 function ink(x,y,r,light){
  for(let j=Math.floor(y-r-1);j<=y+r+1;j++)for(let i=Math.floor(x-r-1);i<=x+r+1;i++){
   if(i<0||i>=size||j<0||j>=size)continue;
   const a=Math.max(0,Math.min(1,r+.55-edge2(i-x,j-y))),k=(j*size+i)*4;
   if(a*255<=pixels[k+3])continue;
   const pale=light*.71+.29*(1-i/size);
   pixels[k]=Math.round(205+42*pale);pixels[k+1]=Math.round(219+33*pale);pixels[k+2]=Math.round(195+44*pale);
   pixels[k+3]=Math.floor(a*255);
  }
 }
 function stroke(x,y,u,v,thick,tip,lit){
  const count=Math.max(1,Math.ceil(edge2(u-x,v-y)*1.38));
  for(let i=0;i<=count;i++){
   const k=i/count,t=1-k;
   ink(t*x+k*u,t*y+k*v,tip+(thick-tip)*t,lit*(.9+.10*k));
  }
 }
 const core=t=>size*.5+6*Math.sin(t*2.86)-14*t*t+4*t;
 stroke(core(0),3,core(1),253,2.45,.55,.61);
 let prior;
 for(let j=0;j<16;j++){
  const t=.039+j*.055,cy=5+246*t,cx=core(t);
  if(prior)stroke(prior.x,prior.y,cx,cy,1.67*(1-t)+.6,.62,.64);
  prior={x:cx,y:cy};
  for(const sign of [-1,1]){
   const spin=sign<0?2.8:-3.4,
    span=(36+65*Math.sin(Math.PI*t)**.69)*(1-.66*t**1.85)*(.87+.21*R(j+1,sign)),
    drop=(16+24*t)+4*(R(j,sign)-.5);
   let px=cx,py=cy;
   for(let n=1;n<=14;n++){
    const k=n/14,x=cx+sign*span*k,y=cy+drop*k-k*k*11+spin;
    stroke(px,py,x,y,1.38*(1-k)+.42,.42,.78);
    for(const flip of [-1,1]){
     const f=1-k,amplitude=(8+11*f)*(.76+.37*R(4+n,7*j+flip+sign));
     const bx=x+sign*(6.5+8.*k)+1.4*Math.sin(n+j),by=y+flip*amplitude+.17*amplitude;
     stroke(x,y,bx,by,1.17*(.79+.21*f),.31,.58+.42*R(n+j,4+flip+sign));marks++;
    }
    px=x;py=y;
   }
  }
 }
 let opaque=0,semi=0;
 for(let k=3;k<pixels.length;k+=4){if(pixels[k]>104)opaque++;else if(pixels[k]>0)semi++;}
 return {size,pixels,opaqueFraction:opaque/(size*size),semiFraction:semi/(size*size),needles:marks};
}
