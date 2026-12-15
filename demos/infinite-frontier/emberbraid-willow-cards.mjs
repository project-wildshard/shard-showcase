// Baked on demand from veins and lancet leaflets; there is no binary texture
// to recover separately from the art branch.
export function makeWillowSprayRGBA(){
 const width=96,height=160,pixels=new Uint8Array(width*height*4);
 const rand=(x,y)=>{const q=Math.sin(73.341*x+149.398*y)*41825.3453;return q-Math.floor(q);};
 const spine=t=>.51+.052*Math.sin(t*4.1-.8)-.11*t*t;
 const strokes=[],leaves=[];
 const seg=(a,b,c,d,w,g)=>strokes.push({a,b,c,d,w,g});
 for(let j=1;j<23;j++){const a=(j-1)/23,b=j/23;seg(spine(a),.067+.87*a,spine(b),.067+.87*b,.008*(1-.52*a),.42+.28*a);}
 for(let i=0;i<23;i++)for(const sign of [-1,1]){
  const t=.09+i*.0362,mask=Math.sin(Math.PI*t)**.85,seed=rand(i,sign);
  if(seed<.055)continue;
  const trunk=spine(t),rootY=.07+.87*t,reach=(.109+.22*rand(i,sign+13))*mask;
  const tipX=trunk+sign*reach,tipY=rootY+.063+.067*rand(i,sign+18);
  seg(trunk,rootY,tipX,tipY,.0045*(1.-.45*t),.42+.21*seed);
  for(let j=0;j<5;j++){
   const u=.17+j*.17,w=(.0084+.0073*rand(i*11+sign,j))*(.74+.26*mask);
   const L=(.047+.057*rand(i+3,j+sign))*mask,d=(j%2?-1:1)*(.43+.53*rand(i+23,j));
   const x=trunk+(tipX-trunk)*u, y=rootY+(tipY-rootY)*u;
   const a=Math.atan2(d+.30,.38*sign),c=Math.cos(a),s=Math.sin(a);
   leaves.push({x:x+c*L*.48,y:y+s*L*.48,c,s,l:L*.53,w,g:.58+.40*rand(i+j,sign+81)});
  }
 }
 for(let Y=0;Y<height;Y++)for(let X=0;X<width;X++){
  const x=(X+.5)/width,y=(Y+.5)/height;
  let a=0,g=.55;
  for(const k of strokes){
   if(Math.max(k.a,k.c)+.018<x||Math.min(k.a,k.c)-.018>x||Math.max(k.b,k.d)+.018<y||Math.min(k.b,k.d)-.018>y)continue;
   const dx=k.c-k.a,dy=k.d-k.b,t=Math.max(0,Math.min(1,((x-k.a)*dx+(y-k.b)*dy)/(dx*dx+dy*dy)));
   const dd=Math.hypot(x-k.a-t*dx,(y-k.b-t*dy)*1.76),aa=Math.max(0,Math.min(1,1.55-1.17*dd/k.w));
   if(aa>a){a=aa;g=k.g;}
  }
  for(const k of leaves){
   const dx=x-k.x,dy=y-k.y;
   if(Math.abs(dx)>k.l+k.w||Math.abs(dy)>k.l+k.w)continue;
   const U=(dx*k.c+dy*k.s)/k.l,V=(-dx*k.s+dy*k.c)/k.w;
   const d=Math.sqrt(U*U+V*V*(1+.68*U*U)),aa=Math.max(0,Math.min(1,(1.11-d)*3.4));
   if(aa>a){a=aa;g=k.g*(.86+.11*U+.10*Math.cos(V*6.283));}
  }
  const n=(X+Y*width)*4,shade=.84+.15*g;
  pixels[n]=Math.round(220*shade);pixels[n+1]=Math.round(228*shade);pixels[n+2]=Math.round(196*shade);pixels[n+3]=Math.round(a*255);
 }
 return {width,height,pixels};
}
