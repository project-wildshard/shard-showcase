// Pattern maker: an original art-deco marsh grass and migrating bird repeat.
// Drafted in cloth UV space and sampled with mipmaps, not screen coordinates.
import * as T from 'three';
let cached;
export function jacquardMap(){
 if(cached)return cached;
 const W=400,H=600,data=new Uint8Array(W*H*4),mix=(a,b,k)=>a+(b-a)*k;
 const rand=(x,y)=>{let n=Math.imul(x+29,73856093)^Math.imul(y+83,19349663);return((n^(n>>>15))>>>0)/4294967296};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H,n=(y*W+x)*4,thread=1.4*Math.cos((x*.94+y*.13)*Math.PI)+rand(x,y)*3;
  const d=20*Math.sin((u+v*.19)*Math.PI)**2+v*13;
  data[n]=170+.75*d+thread;data[n+1]=184+.73*d+thread;data[n+2]=185+d+thread;data[n+3]=255;
 }
 const path=(f,width,color,alpha=1)=>{
  let from=f(0);for(let k=1;k<=62;k++){const to=f(k/62),a=[from[0]*W,from[1]*H],b=[to[0]*W,to[1]*H],dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy||1,r=width+1;
   for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1])-r));y<=Math.min(H-1,Math.ceil(Math.max(a[1],b[1])+r));y++)for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0])-r));x<=Math.min(W-1,Math.ceil(Math.max(a[0],b[0])+r));x++){
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/len)),dist=Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
    const w=Math.min(1,Math.max(0,width+.55-dist))*alpha,n=4*(y*W+x);for(let j=0;j<3;j++)data[n+j]=mix(data[n+j],color[j],w);
   }from=to;
  }
 };
 const gold=[245,226,173],sea=[145,190,191],shade=[55,113,125];
 for(const [cx,cy,s,flip] of [[.29,.12,.78,1],[.69,.28,.85,-1],[.40,.50,.78,1],[.72,.65,.74,-1],[.28,.79,.78,1]]){
  const stem=t=>[cx+flip*s*(.08*Math.sin(Math.PI*t)-.135*t),cy+.215*s*t];
  path(stem,1.25,shade,.72);
  for(let j=0;j<6;j++)for(const side of [-1,1]){
   const a=.08+.127*j,root=stem(a),len=(.066+.034*Math.sin(Math.PI*a))*s;
   for(const edge of [-1,1])path(t=>[root[0]+flip*side*len*t+edge*.008*Math.sin(Math.PI*t),root[1]+.051*s*t+.017*Math.sin(Math.PI*t)],.86,edge===1?gold:sea,.69);
  }
  // Slim swept wings. Each flight contains an upstroke and a raised distal tip.
  const end=stem(1);
  for(const j of [-1,1])path(t=>[end[0]+j*.07*s*t,end[1]+.035*s*Math.sin(2.9*t)+.010*s*t],1.28,gold,.83);
 }
 const t=new T.DataTexture(data,W,H,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;cached=t;return t;
}
