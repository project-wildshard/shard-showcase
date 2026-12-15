// Deterministic cutout atlas: tapered twig and needle silhouettes, not
// opaque triangle leaves. Generated in memory and mipmapped once per stand.
import * as T from 'three';
export function makeOpalNeedleCutout(){
 const q=112,data=new Uint8Array(q*q*4),needles=[];
 for(let j=0;j<16;j++){
  const t=.078+j*.049,x=.5+.019*Math.sin(t*8.3),w=.34*Math.sin(Math.PI*(t*.88+.065))**.75;
  for(const k of [-1,1])for(let n=0;n<2;n++){
   const a=j*2+1.14*n,wide=w*(.57+.44*Math.sin(a*2.71)**2),tipx=x+k*wide,tipy=t+.125+.051*Math.cos(a*1.63);
   needles.push([x+k*n*.071,t-.03,tipx,tipy,.009+.0033*Math.sin(j*1.73)**2]);
  }
 }
 needles.push([.498,.063,.507,.954,.012]);
 let active=0;
 for(let j=0;j<q;j++)for(let i=0;i<q;i++){
  const x=(i+.5)/q,y=(j+.5)/q;
  let m=0,ink=0;
  for(const [ax,ay,bx,by,w] of needles){
   const u=bx-ax,v=by-ay,t=Math.max(0,Math.min(1,((x-ax)*u+(y-ay)*v)/(u*u+v*v)));
   const d=Math.hypot(x-(ax+u*t),y-(ay+v*t));
   const k=Math.max(0,Math.min(1,1.4-d/(w*(1-.67*t))));
   if(k>m){m=k;ink=t;}
  }
  const p=4*(j*q+i);
  data[p]=Math.round(219+34*ink);data[p+1]=Math.round(227+23*ink);data[p+2]=Math.round(193+41*ink);data[p+3]=Math.round(255*m);
  if(m>.34)active++;
 }
 const texture=new T.DataTexture(data,q,q);texture.colorSpace=T.SRGBColorSpace;
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
 return {texture,pixels:q*q,active};
}
