// An original forked sweetgrass motif, wound on the independent cut-panel UVs.
// No bitmap files: ornamental warp and ground are baked in one mipmapped map.
import * as T from 'three';
let woven;
const saturate=x=>Math.max(0,Math.min(1,x));
const W=256,H=384;
export function terraceEmbroidery(){
 if(woven)return woven;
 const data=new Uint8Array(W*H*4),ground=[153,72,55],fiber=[183,95,64],copper=[217,145,87],light=[232,173,114];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const n=4*(y*W+x),v=y/(H-1),u=x/(W-1);
  const tint=2*Math.sin(Math.PI*y*.83)+1.8*Math.sin(Math.PI*(x*.98+y*.16))+4.5*Math.sin(Math.PI*u)**2-2.4*v;
  for(let k=0;k<3;k++)data[n+k]=ground[k]+tint;
  data[n+3]=255;
 }
 const stitch=(fn,width,ink,strength)=>{
  let z=fn(0);
  for(let i=1;i<=38;i++){
   const p=fn(i/38),x0=z[0]*W,y0=z[1]*H,dx=p[0]*W-x0,dy=p[1]*H-y0,r=width+1.2,d=dx*dx+dy*dy||1;
   for(let y=Math.max(0,Math.floor(Math.min(y0,y0+dy)-r));y<=Math.min(H-1,Math.ceil(Math.max(y0,y0+dy)+r));y++)
   for(let x=Math.max(0,Math.floor(Math.min(x0,x0+dx)-r));x<=Math.min(W-1,Math.ceil(Math.max(x0,x0+dx)+r));x++){
    const t=saturate(((x-x0)*dx+(y-y0)*dy)/d),dist=Math.hypot(x-x0-t*dx,y-y0-t*dy);
    const alpha=strength*saturate(width+.60-dist),n=4*(y*W+x);
    for(let k=0;k<3;k++)data[n+k]=Math.round(data[n+k]+(ink[k]-data[n+k])*alpha);
   }z=p;
  }
 };
 // Kept to the bottom quarter; no ornament through actual folds at the root.
 for(const [center,scale,direction] of [[.235,.84,-1],[.517,1,1],[.775,.71,1]]){
  const stem=t=>[center+direction*scale*(.11*t-.035*t*t),.952-.226*scale*t];
  stitch(stem,1.14,copper,.76);
  for(let j=0;j<6;j++){
   const s=.10+j*.143,from=stem(s),len=(.064+.015*Math.sin(Math.PI*s))*(1-.53*s)*scale;
   for(const side of [-1,1]){
    const end=t=>[from[0]+side*len*t,from[1]-.034*scale*t-.039*Math.sin(Math.PI*t)*t];
    stitch(t=>{const [x,y]=end(t);return [x,y+.006*Math.sin(Math.PI*t)];},1.15,fiber,.82);
    stitch(end,.61,j%2?copper:light,.73);
   }
  }
 }
 for(const y of [.975,.983])stitch(t=>[.018+.964*t,y],.80,copper,.73);
 woven=new T.DataTexture(data,W,H,T.RGBAFormat);
 woven.colorSpace=T.SRGBColorSpace;woven.generateMipmaps=true;
 woven.minFilter=T.LinearMipmapLinearFilter;woven.magFilter=T.LinearFilter;woven.needsUpdate=true;
 return woven;
}
