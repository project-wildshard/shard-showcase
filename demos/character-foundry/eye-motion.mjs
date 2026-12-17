import * as T from 'three';

const EYE_X=.0308,EYE_Y=.01126,EYE_Z=.05845,EX=.01382,EY=.01160,EZ=.01349;
export function blinkAt(phase){
 const smooth=T.MathUtils.smoothstep;
 const t=(phase%19+19)%19;
 const d=t-7.2;
 return smooth(d,-.29,-.04)*(1-smooth(d,.055,.43));
}
function cornea(x,y,cx,cy,ex,ey){
 const depth=1-((x-cx)/ex)**2-((y-cy)/ey)**2;
 return EYE_Z+EZ*Math.sqrt(Math.max(0,depth));
}
export function fitLids(geometry,widthScale,lengthScale,[width,height]=[1,1]){
 const ex=EX*width,ey=EY*height;
 const pos=geometry.getAttribute('position'),original=Float32Array.from(pos.array),lids=[];
 for(let i=0;i<original.length;i+=3){
  const x=original[i],y=original[i+1],z=original[i+2];
  const cx=Math.sign(x)*EYE_X*widthScale,cy=EYE_Y*lengthScale;
  const a=Math.abs(x-cx)/ex;
  if(a>1.06||z<.059||z>.081||y>cy+.019||y<cy-.015)continue;
  const edge=1-T.MathUtils.smoothstep(a,.68,1.055);
  const nasal=T.MathUtils.smoothstep(Math.abs(x),.016,.023);
  const corner=edge*nasal;
  const upper=y>=cy;
  const rim=cy+(upper?.0052:-.0044)*Math.sqrt(Math.max(.05,1-a*a));
  const fade=1-T.MathUtils.smoothstep(Math.abs(y-rim),.0018,upper?.0130:.0082);
  const restDepth=cornea(x,y,cx,cy,ex,ey),surface=1-T.MathUtils.smoothstep(Math.abs(z-restDepth),.0034,.0100);
  if(surface*fade*corner<.005)continue;
  const lastCorner=T.MathUtils.smoothstep(a,.45,.82)*(1.-T.MathUtils.smoothstep(a,.88,1.046));
  lids.push({i,cx,cy,a,upper,weight:corner*fade*surface,restDepth,lastCorner});
 }
 let prior=-1;
 return phase=>{
  const blink=blinkAt(phase);
  if(Math.abs(blink-prior)<.014)return;
  prior=blink;
  for(const {i,cx,cy,a,upper,weight,restDepth,lastCorner} of lids){
   const x=original[i],y=original[i+1],z=original[i+2],len=Math.sqrt(Math.max(.05,1-a*a));
   const seal=T.MathUtils.smoothstep(blink,.76,1.0)*lastCorner;
   const drop=((upper?-.0079:.0025)*blink+(upper?-.0016:.00043)*seal)*len*weight*height;
   const depth=T.MathUtils.clamp(cornea(x,y+drop,cx,cy,ex,ey)-restDepth,-.0025,.0025);
   pos.array[i+1]=y+drop;
   pos.array[i+2]=z+depth+.00034*blink*weight;
  }
  pos.needsUpdate=true;geometry.computeVertexNormals();
 };
}
