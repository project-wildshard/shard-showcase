const glyph={
 W:['10001','10001','10001','10101','10101','11011','10001'],
 A:['01110','10001','10001','11111','10001','10001','10001'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 I:['111','010','010','010','010','010','111'],
 N:['10001','11001','11001','10101','10011','10011','10001'],
 M:['10001','11011','10101','10101','10001','10001','10001'],
 0:['01110','10001','10011','10101','11001','10001','01110'],
 1:['00100','01100','00100','00100','00100','00100','01110'],
 2:['01110','10001','00001','00010','00100','01000','11111'],
 3:['11110','00001','00001','01110','00001','00001','11110'],
 4:['00010','00110','01010','10010','11111','00010','00010'],
 5:['11111','10000','10000','11110','00001','00001','11110'],
 6:['01110','10000','10000','11110','10001','10001','01110'],
 7:['11111','00001','00010','00100','01000','01000','01000'],
 8:['01110','10001','10001','01110','10001','10001','01110'],
 9:['01110','10001','10001','01111','00001','00001','01110'],
};
const sat=x=>Math.min(1,Math.max(0,x));
export function makeBrushedDialRGBA(){
 const size=384,pixels=new Uint8Array(size*size*4),center=(size-1)*.5;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=(x-center)/center,v=(y-center)/center,r=Math.hypot(u,v),t=Math.atan2(v,u);
  const edge0=sat((r-.79)*5.4),heat=.22*Math.sin(t*7+r*12)+.15*Math.cos(t*13-r*22);
  const brush=Math.sin(r*640+t*.65)*3.6+Math.sin(r*1417-t*1.64)*1.5+Math.sin(u*670+v*778)*1.3;
  const patina=sat(.23+.21*Math.sin(u*8.7+v*9.31)+.19*Math.sin(v*17.7-u*14.5)+heat)*(.48+.48*edge0);
  const j=(x+y*size)*4;
  pixels[j]=40+edge0*11+brush+patina*28;
  pixels[j+1]=68+edge0*14+brush+patina*42;
  pixels[j+2]=61+edge0*14+brush*.81+patina*32;
  pixels[j+3]=255;
 }
 const mark=(x,y,s,w,col)=>{
  if(x<0||y<0||x+s>=size||y+w>=size)return;
  for(let j=0;j<w;j++)for(let i=0;i<s;i++){
   const k=(x+i+size*(y+j))*4;
   pixels[k]=col[0];pixels[k+1]=col[1];pixels[k+2]=col[2];
  }
 };
 const word=(text,cx,base,scale,col)=>{
  const width=[...text].reduce((m,k)=>m+(glyph[k]?.[0].length??3)+1,0)*scale;
  let x=Math.round(cx-width*.5);
  for(const ch of text){
   const a=glyph[ch];
   if(a)for(let j=0;j<a.length;j++)for(let i=0;i<a[j].length;i++)if(a[j][i]==='1')mark(x+i*scale,Math.round(base+(6-j)*scale),scale,scale,col);
   x+=((a?.[0].length??3)+1)*scale;
  }
 };
 word('WATERLINE',center,245,3,[213,189,145]);
 word('M',center,87,3,[199,169,126]);
 for(let n=0;n<13;n++){
  const a=(n/12)*Math.PI*2;
  const x=center+Math.sin(a)*138,y=center+Math.cos(a)*138;
  if(n<12)word(String(n*8),x,y-6,2,[205,180,132]);
 }
 return {width:size,height:size,pixels};
}
