// Glass Choir's cut is drafted against measured upper-body sections.
// The same line determines the velvet underlay and the turned collar.
const TAU=2*Math.PI,C=.015;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const step=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t;
const frac=x=>x-Math.floor(x);

export function choirNeckline(u,L){
 const c=Math.cos((u-.5)*TAU),front=Math.max(0,c),back=Math.max(0,-c);
 const foot=(.391+.0064*back-.042*front**7)*L;
 const rise=(.014+.006*back)*L*(1-step(front,.47,.87));
 return {foot,rise};
}

export function choirNeckOwnership(x,y,z,L,rw,foreY){
 const u=.5+Math.atan2(x,z-C)/TAU,{foot,rise}=choirNeckline(u,L);
 // A pearl of velvet under the rolled edge avoids a skin sliver as the
 // arm swings. Preserve the open throat and keep glove ownership first.
 const top=foot+.78*rise-.0033*L;
 const neckline=Math.min(top-y,y-.233*L);
 const oldSleeve=(rw[1]+rw[2]-.54)*.127;
 // The wrist opening is a cross-cut perpendicular to the real forearm
 // axis. The shoulder still uses the approved ownership contour.
 const takeup=foreY===undefined?0:step(rw[2]+rw[3],.64,.89);
 const armCut=foreY===undefined?oldSleeve:Math.min((1-rw[0]-.54)*.127,foreY+.209*L);
 return Math.max(neckline,lerp(oldSleeve,armCut,takeup));
}

export function draftChoirNeck(points,indices,head,headIndices,headY,headZ,L){
 const SIZE=84,LEVELS=28,floor=.280*L,ceil=.444*L;
 const layers=Array.from({length:LEVELS},()=>[]);
 const stitch=(p,ix,dy=0,dz=0)=>{
  for(let k=0;k<ix.length;k+=3){
   const a=p[ix[k]],b=p[ix[k+1]],c=p[ix[k+2]];
   if(!a||!b||!c)continue;
   const lo=Math.min(a[1],b[1],c[1])+dy,hi=Math.max(a[1],b[1],c[1])+dy;
   if(hi<floor||lo>ceil||lo===hi)continue;
   const j0=Math.max(0,Math.ceil((lo-floor)/(ceil-floor)*(LEVELS-1)));
   const j1=Math.min(LEVELS-1,Math.floor((hi-floor)/(ceil-floor)*(LEVELS-1)+1e-8));
   for(let j=j0;j<=j1;j++){
    const y=lerp(floor,ceil,j/(LEVELS-1))-dy-(j===LEVELS-1?1e-7:0),ends=[];
    for(const [v,w] of [[a,b],[b,c],[c,a]]){
     if((v[1]<=y)===(w[1]<=y))continue;
     const t=(y-v[1])/(w[1]-v[1]);ends.push([lerp(v[0],w[0],t),lerp(v[2],w[2],t)+dz-C]);
    }
    if(ends.length===2)layers[j].push(ends);
   }
  }
 };
 stitch(points,indices);
 if(head&&headIndices){
  const verts=Array.from({length:head.length/3},(_,i)=>[head[3*i],head[3*i+1],head[3*i+2]]);
  stitch(verts,headIndices,headY,headZ);
 }
 const rings=layers.map(segments=>Array.from({length:SIZE},(_,i)=>{
  const t=i/SIZE*TAU,s=Math.sin(t),c=Math.cos(t);
  let outer=0;
  for(const [[ax,az],[bx,bz]] of segments){
   const dx=bx-ax,dz=bz-az,d=s*dz-c*dx;
   if(Math.abs(d)<1e-8)continue;
   const along=(c*ax-s*az)/d;if(along< -1e-7||along>1+1e-7)continue;
   outer=Math.max(outer,(ax*dz-az*dx)/d);
  }
  return outer;
 }));
 const soft=rings.map(row=>row.map((r,k)=>Math.max(r,.64*r+.18*row[(k+1)%SIZE]+.18*row[(k+SIZE-1)%SIZE])));
 return (u,y)=>{
  const x=frac(u-.5)*SIZE,i=x|0,k=(i+1)%SIZE;
  const t=clamp((y-floor)/(ceil-floor),0,1)*(LEVELS-1),j=Math.min(LEVELS-2,t|0);
  return lerp(lerp(soft[j][i],soft[j][k],x-i),lerp(soft[j+1][i],soft[j+1][k],x-i),t-j);
 };
}

export function collarClearance(u,y,r,profile,gate,ease=.0023){
 if(!profile||gate<=0)return r;
 const observed=profile(u,y);
 // Local ease, not universal shoulder padding. Existing clean silhouette
 // is untouched, and the body-side seam returns exactly to its own edge.
 return r+gate*Math.max(0,observed+ease-r);
}
