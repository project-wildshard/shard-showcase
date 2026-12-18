// An original waterline motif. Drawn in the garment's own UVs so the
// cranes and contour lines follow the folds in the moving silk panel.
import * as T from 'three';
let texture;
const clamp=x=>Math.max(0,Math.min(1,x));
export function lunarJacquard(){
 if(texture)return texture;
 const W=320,H=512,img=new Uint8Array(W*H*4);
 const TAU=Math.PI*2;
 const palette={ground:[56,105,99],stitch:[163,181,147],gold:[220,187,118]};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H,i=(W*y+x)*4;
  const warp=2.8*Math.cos(Math.PI*(x+y*.23))+1.65*Math.cos(Math.PI*y);
  const tide=.55+.45*Math.cos(TAU*(v*3+.15*Math.cos(TAU*u)));
  for(let k=0;k<3;k++)img[i+k]=palette.ground[k]+12*tide+warp;
  img[i+3]=255;
 }
 function stroke(curve,width,ink,opacity=1){
  let [ox,oy]=curve(0);
  for(let j=1;j<=90;j++){
   const [x,y]=curve(j/90),a=ox*W,b=oy*H,dx=(x-ox)*W,dy=(y-oy)*H,d2=dx*dx+dy*dy||1,w=width+1.1;
   for(let v=Math.max(0,Math.floor(Math.min(b,b+dy)-w));v<=Math.min(H-1,Math.ceil(Math.max(b,b+dy)+w));v++)for(let u=Math.max(0,Math.floor(Math.min(a,a+dx)-w));u<=Math.min(W-1,Math.ceil(Math.max(a,a+dx)+w));u++){
    const t=clamp(((u-a)*dx+(v-b)*dy)/d2);
    const shade=clamp(width+.45-Math.hypot(u-a-dx*t,v-b-dy*t))*opacity,n=4*(W*v+u);
    for(let k=0;k<3;k++)img[n+k]=Math.round(img[n+k]+(ink[k]-img[n+k])*shade);
   }
   ox=x;oy=y;
  }
 }
 for(const y of [.05,.087,.923,.958])stroke(u=>[.038+.924*u,y],1.25,palette.gold,.83);
 for(const [cx,cy,tilt] of [[.36,.232,-1],[.64,.498,1],[.39,.741,-1]]){
  const phi=t=>[cx+.251*Math.cos(t*TAU),cy+.087*Math.sin(t*TAU)];
  stroke(phi,1.03,palette.gold,.71);
  for(const side of [-1,1]){
   stroke(t=>[cx+side*.198*t,cy+.010+.049*Math.sin(t*Math.PI*.77)+.018*t],1.25,palette.stitch,.93);
   stroke(t=>[cx+side*.169*t,cy+.009-.022*Math.sin(t*Math.PI)+.046*t],.94,palette.gold,.82);
   for(let j=1;j<=4;j++)stroke(t=>[cx+side*(.039*j+.009*t),cy+.011+.036*Math.sin(j/5*Math.PI)-.029*t],.67,palette.stitch,.79);
  }
  stroke(t=>[cx+tilt*(.067*t-.031*Math.sin(Math.PI*t)),cy+.011+.046*t],.95,palette.gold,.87);
  for(let j=0;j<3;j++){
   stroke(t=>[cx-.209+.418*t,cy-.038-.011*j+.008*Math.sin(TAU*t+.38*j)],.71,palette.stitch,.65);
  }
 }
 texture=new T.DataTexture(img,W,H,T.RGBAFormat);
 texture.colorSpace=T.SRGBColorSpace;
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
 return texture;
}
