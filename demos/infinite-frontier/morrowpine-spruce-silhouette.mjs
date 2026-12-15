// Three far-view spruce silhouettes share one texture and material. Swollen
// asymmetric whorls and a largely filled crown keep their canopy at a few pixels.
const fract=x=>x-Math.floor(x),cap=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,y)=>{const t=cap((y-a)/(b-a));return t*t*(3-2*t);};
const rng=(x,y,k)=>fract(Math.sin(17.419*x+41.209*y+73.51*k)*43758.5453123);
export const MORROW_TREE_VARIANTS=3;
export function makeMorrowSpruceSilhouettes(){
 const side=128,height=192,width=side*MORROW_TREE_VARIANTS,pixels=new Uint8Array(width*height*4);
 const shades=[[28,54,38],[34,60,47],[39,55,35]],skirts=[.102,.172,.135],tops=[8.4,11.4,9.3];
 for(let v=0;v<MORROW_TREE_VARIANTS;v++)for(let y=0;y<height;y++)for(let x=0;x<side;x++){
  const t=y/(height-1),u=(x+.5)/side-.5,base=skirts[v],p=cap((t-base)/(1-base));
  const trunk=-.027+.057*t*t+.018*Math.sin(2.9*t+v);
  const sideSign=u<trunk?-1:1,ru=Math.abs(u-trunk);
  const tier=(p-.018*sideSign+Math.sin(p*10+v)*.033)*tops[v],fr=fract(tier);
  const skirt=.294*(1-p)**.68*(.82+.20*Math.sin(2.3*p+v*1.32))+ .036*(1-p)**.34;
  const shoulders=skirt*(.79+.32*smooth(.05,.34,fr)-.16*smooth(.62,.98,fr));
  const lip=(.018+.016*(1-p))*(rng(Math.floor(x/2),Math.floor(y/3),v)-.5);
  const widthSide=(shoulders+lip)*(.97+.092*sideSign*Math.sin(5*p+v));
  const crown=t>base&&t<.996?1-smooth(widthSide-.008,widthSide+.009,ru):0;
  const needleGap=smooth(.62,.86,rng(x,y,v+20))*smooth(.62,1.0,ru/Math.max(.01,widthSide));
  const pole=(1-smooth(.013-.008*t,.021-.010*t,ru))*(1-smooth(.89,.98,t));
  const bark=(1-crown)*pole,canopy=crown*(1-.62*needleGap);
  const opacity=Math.max(bark,canopy);
  const shade=smooth(.15,.67,ru/Math.max(.035,widthSide))*.15+.082*smooth(.05,.52,fr)+.095*(rng(x>>1,y>>1,v+33)-.5);
  const j=4*(width*y+v*side+x),col=shades[v],barkTone=[61,51,41];
  for(let c=0;c<3;c++){
   pixels[j+c]=Math.round((bark>canopy?barkTone[c]:col[c])*(.90+shade+.19*(1-p)));
  }
  pixels[j+3]=Math.round(255*opacity);
 }
 return {width,height,side,pixels};
}
