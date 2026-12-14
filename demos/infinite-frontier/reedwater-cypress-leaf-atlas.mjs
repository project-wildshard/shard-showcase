import * as T from 'three';
import {hash} from './world.mjs';

// Procedural, source-controlled alpha mask. Each branch card carries
// alternating feathered sprigs rather than a solid triangular sheet.
export function makeCypressLeafAtlas(){
 const W=152,H=112,data=new Uint8Array(W*H*4),fronds=[];
 const rib=u=>.49+.032*Math.sin(u*5.2+.73);
 for(let j=0;j<29;j++){
  const r=hash(j,81,691403),q=hash(j,97,691407);
  const u=.07+j*.0301,v=rib(u),side=j%2?1:-1;
  const breadth=(.36+.16*r)*Math.sin(Math.PI*(.12+.84*u))*(1.-.12*u);
  const dx=.061+.093*q,dy=side*breadth,len2=dx*dx+dy*dy;
  fronds.push({u,v,dx,dy,len2,r,q});
 }
 let filled=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=(i+.5)/W,y=(j+.5)/H;
  let value=0,stem=false,tint=0;
  const spine=Math.abs(y-rib(x));
  if(spine<.011&&x>.025&&x<.986){stem=true;value=.69+.31*(1.-spine/.011);}
  for(const f of fronds){
   const ax=x-f.u,ay=y-f.v,t=(ax*f.dx+ay*f.dy)/f.len2;
   if(t<=0||t>=1)continue;
   const d=Math.hypot(ax-f.dx*t,ay-f.dy*t);
   const w=(.014+.021*f.r)*Math.sin(t*Math.PI)**.71*(1.07-.36*t);
   const curve=.008*Math.sin(t*9.5+f.q*4.2);
   const a=Math.max(.0,Math.min(1.,(w-Math.abs(d+curve))/.0073+.51));
   if(a>value){stem=false;value=a;tint=.34+.42*f.r+.26*Math.pow(1.-t,.71);}
  }
  if(value<=0)continue;
  const k=(j*W+i)*4;
  if(stem){data[k]=152;data[k+1]=145;data[k+2]=107;}
  else{data[k]=197+Math.round(32*tint);data[k+1]=207+Math.round(39*tint);data[k+2]=161+Math.round(45*tint);}
  data[k+3]=Math.round(255*value);
  if(data[k+3]>90)filled++;
 }
 const map=new T.DataTexture(data,W,H);
 map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
 map.generateMipmaps=true;map.needsUpdate=true;
 return {map,coverage:filled/(W*H),width:W,height:H};
}
