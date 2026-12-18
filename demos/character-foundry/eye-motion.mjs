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
export function fitLids(geometry,widthScale,lengthScale,[width,height]=[1,1],paired=false){
 const ex=EX*width,ey=EY*height;
 const pos=geometry.getAttribute('position'),original=Float32Array.from(pos.array),lids=[];
 const rims=[[],[]];
 if(paired){
  const triangles=[],idx=geometry.index;
  for(let j=0;j<idx.count;j+=3){
   const a=idx.getX(j)*3,b=idx.getX(j+1)*3,c=idx.getX(j+2)*3;
   if([a,b,c].some(i=>Math.abs(original[i])<.052&&Math.abs(original[i])>.010&&original[i+1]>-.010&&original[i+1]<.032&&original[i+2]>.047))triangles.push([a,b,c]);
  }
  const depth=(x,y)=>{
   let z=-Infinity;
   for(const [a,b,c] of triangles){
    const ax=original[a],ay=original[a+1],bx=original[b]-ax,by=original[b+1]-ay,cx=original[c]-ax,cy=original[c+1]-ay;
    const Dx=x-ax,Dy=y-ay,det=bx*cy-by*cx;
    if(Math.abs(det)<1e-12)continue;
    const u=(Dx*cy-Dy*cx)/det,v=(bx*Dy-by*Dx)/det;
    if(Math.min(u,v)>=0&&u+v<=1)z=Math.max(z,original[a+2]+u*(original[b+2]-original[a+2])+v*(original[c+2]-original[a+2]));
   }
   return z;
  };
  for(const side of [-1,1])for(let j=0;j<=32;j++){
   const cx=side*EYE_X*widthScale,cy=EYE_Y*lengthScale,x=cx+ex*(-1+j/16);
   let lo=Infinity,hi=-Infinity;
   for(let k=0;k<=72;k++){
    const y=cy+ey*(-1+k/36);
    if(((x-cx)/ex)**2+((y-cy)/ey)**2>=1)continue;
    if(depth(x,y)>=cornea(x,y,cx,cy,ex,ey))continue;
    lo=Math.min(lo,y);hi=Math.max(hi,y);
   }
   rims[side<0?0:1].push(hi>lo?[lo,hi]:[cy,cy]);
  }
 }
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
   let lidY=y+drop,lidZ=z+depth+.00034*blink*weight;
   if(paired){
    // Both rims converge to the same curved line. Samples away from
    // the rim are smoothly advected; preserve muscle volume at peak.
    const seam=cy-.0013*len+.0006*(x-cx)/ex;
     const t=T.MathUtils.clamp((x-cx)/ex*16+16,0,31.9999),j=Math.floor(t),samples=rims[x<0?0:1];
    const lo=T.MathUtils.lerp(samples[j][0],samples[j+1][0],t-j),hi=T.MathUtils.lerp(samples[j][1],samples[j+1][1],t-j);
    const rimY=upper?hi:lo;
    const radial=T.MathUtils.smoothstep(Math.abs(y-rimY),0,.0115);
    const turn=blink*(1-radial)*(1-T.MathUtils.smoothstep(a,.86,1.055));
    lidY=y+(seam-rimY)*turn;
    const behind=z-cornea(x,y,cx,cy,ex,ey);
    lidZ=cornea(x,lidY,cx,cy,ex,ey)+behind+.0015*turn;
   }
   pos.array[i+1]=lidY;
   pos.array[i+2]=lidZ;
  }
  pos.needsUpdate=true;geometry.computeVertexNormals();
 };
}
