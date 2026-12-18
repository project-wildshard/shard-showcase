import * as T from 'three';
export const frac=x=>x-Math.floor(x);
export const hash=(a,b=0)=>frac(Math.sin(a*127.1+b*311.7+17.61)*43758.5453);
const lerp=(a,b,t)=>a+(b-a)*t;
const sm=t=>t*t*(3-2*t);
export function noise(x,y){
 const a=Math.floor(x),b=Math.floor(y),f=sm(frac(x)),g=sm(frac(y));
 return lerp(lerp(hash(a,b),hash(a+1,b),f),lerp(hash(a,b+1),hash(a+1,b+1),f),g);
}
export function texture(kind,n=256){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
 const ctx=canvas.getContext('2d'),out=ctx.createImageData(n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=x/n,v=y/n,r=hash(x,y),t=noise(u*8,v*8),f=noise(u*39,v*33);
  let c;
  if(kind==='floor'||kind==='oak'){
   const stripe=noise(x*.014,y*.48),ar=(1+Math.sin(y*.74+noise(x*.024,y*.12)*2.7))/2;
   const k=17*(stripe-.5)+8*(ar-.5)+8*(t-.5)+5*(r-.5);
   c=kind==='floor'?[161+k,117+k,77+k]:[182+k,144+k,100+k];
  }else if(kind==='wall'){
   const k=10*(r-.5)+8*(f-.5)+7*(t-.5);c=[228+k,222+k,209+k];
  }else if(kind==='cloth'){
   const k=5*(r-.5)+7*(f-.5)+14*(.2-.2*Math.cos(x*Math.PI*.96)-.2*Math.cos(y*Math.PI*.96));
   c=[232+k,232+k,232+k];
  }else if(kind==='paper'){
   const k=9*(r-.5)+10*(t-.5);c=[244+k,230+k,200+k];
  }else{
   const k=34*(r-.5)+24*(f-.5)+16*(t-.5);c=[117+k,119+k,107+k];
  }
  const i=(y*n+x)*4;out.data.set([...c,255],i);
 }
 ctx.putImageData(out,0,0);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;return map;
}
export function illustration(kind){
 const c=document.createElement('canvas');c.width=512;c.height=384;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,384);
 gr.addColorStop(0,kind==='poster'?'#222c49':'#eadbd0');gr.addColorStop(1,kind==='poster'?'#f5a56d':'#8eb1ac');
 g.fillStyle=gr;g.fillRect(0,0,512,384);
 if(kind==='poster'){
  g.fillStyle='#f4d6a4';g.beginPath();g.arc(338,150,56,0,Math.PI*2);g.fill();
  for(let i=0;i<4;i++){
   g.fillStyle=['#78819a','#595f78','#3c5165','#273746'][i];g.beginPath();g.moveTo(0,225+30*i);
   for(let x=0;x<=512;x+=8)g.lineTo(x,223+i*29-74*noise(x/130,i+.13)-19*noise(x/27,3*i));
   g.lineTo(512,384);g.lineTo(0,384);g.fill();
  }
  g.fillStyle='#eedfc1';g.font='600 24px sans-serif';g.fillText('山の向こう',32,65);
  g.font='16px sans-serif';g.fillText('BEYOND THE HILLS',34,91);
 }else if(kind==='notebook'){
  g.fillStyle='#f7efda';g.fillRect(0,0,512,384);
  for(let y=38;y<360;y+=26){g.strokeStyle='#a1acba';g.lineWidth=1;g.beginPath();g.moveTo(25,y);g.lineTo(482,y);g.stroke();}
  for(let i=0;i<11;i++){const y=48+i*26;g.strokeStyle=i>6?'#3f5957':'#3b3f54';g.lineWidth=1.9;g.beginPath();
   for(let k=0;k<48;k++){const x=26+k*8;const yy=y+5*Math.sin(k*3.39+i)+3*Math.sin(k*2.78-i);k?g.lineTo(x,yy):g.moveTo(x,yy);}g.stroke();}
 }else{
  g.fillStyle='#375948';g.fillRect(4,190,507,143);g.fillStyle='#f5e8d3';g.fillRect(115,116,280,150);
  g.fillStyle='#884e45';g.beginPath();g.moveTo(85,127);g.lineTo(255,68);g.lineTo(415,127);g.fill();
  g.fillStyle='#516775';for(let i=0;i<3;i++)g.fillRect(145+83*i,157,47,48);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
