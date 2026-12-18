// Cross-sections of the actual fitted torso, not radii guessed from a
// generic cylinder. Cut garment panels around these body measurements.
const TAU=2*Math.PI,ORIGIN=.015;
const mix=(a,b,t)=>a+(b-a)*t;
export function buildTorsoPattern(points,indices,L,fallback){
 const angles=64,rows=25,minimum=.047*L,maximum=.334*L;
 const rings=[];
 for(let j=0;j<rows;j++){
  const y=mix(minimum,maximum,j/(rows-1)),segments=[];
  for(let k=0;k<indices.length;k+=3){
   const vs=[points[indices[k]],points[indices[k+1]],points[indices[k+2]]];
   if(vs.some(v=>!v))continue;
   const cut=[];
   for(let i=0;i<3;i++){
    const a=vs[i],b=vs[(i+1)%3];
    if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y)){
     const t=(y-a[1])/(b[1]-a[1]);cut.push([mix(a[0],b[0],t),mix(a[2],b[2],t)-ORIGIN]);
    }
   }
   if(cut.length===2)segments.push(cut);
  }
  rings.push(Array.from({length:angles},(_,k)=>{
   const t=k/angles*TAU,x=Math.sin(t),z=Math.cos(t);let r=0;
   for(const [[ax,az],[bx,bz]] of segments){
    const ex=bx-ax,ez=bz-az,den=x*ez-z*ex;
    if(Math.abs(den)<1e-8)continue;
    const ds=(ax*z-az*x)/den,d=(ax*ez-az*ex)/den;
    if(ds>=-.0001&&ds<=1.0001&&d>r)r=d;
   }
   if(r>0)return r;
   const [rx,rz]=fallback(t,y);
   return 1/Math.hypot(x/rx,z/rz);
  }));
 }
 const regular=rings.map(row=>row.map((n,i)=>.56*n+.22*row[(i+angles-1)%angles]+.22*row[(i+1)%angles]));
 return (theta,y)=>{
  const v=Math.max(0,Math.min(rows-1,(y-minimum)/(maximum-minimum)*(rows-1))),j=Math.min(rows-2,Math.floor(v));
  const u=(((theta/TAU)%1)+1)%1*angles,i=Math.floor(u),k=(i+1)%angles;
  return mix(mix(regular[j][i],regular[j][k],u-i),mix(regular[j+1][i],regular[j+1][k],u-i),v-j);
 };
}
// A raised seam, one large fold under belt tension, and elbow/sleeve
// microfolds are independent from the body allowance.
export function wrappedJacket(t,v,L,profile,grade=0,tension){
 const c=Math.cos(t),s=Math.sin(t),fore=Math.max(0,c),rear=Math.max(0,-c),y=(-.084+.393*v+.034*s*s*v**4-.032*fore**3*v**5)*L;
 const nominal=profile(t,y);
 // A woven garment spans shallow hollows between adjacent contact
 // points. Keep its allowance local, rather than shrink-wrapping
 // every contour or increasing the entire torso circumference.
 const gap=profile(t-.158,y)*.24+profile(t+.158,y)*.24+
  profile(t,y-.019*L)*.26+profile(t,y+.019*L)*.26-nominal;
 const bridge=Math.min(.0085,Math.max(0,gap))*(.66+.22*grade);
 const sideDart=.003*Math.cos(2*t)*Math.sin(Math.PI*v)**2;
 const beltFold=.006*Math.exp(-((v-(.307+.035*Math.sin(t)))**2)/.0032);
 const seamTension=.004*Math.exp(-((v-(.577+.09*s))**2)/.0047)*Math.sin(4*t+v)*(tension?.(t,v)??1);
 const looseHem=.017*(1-v)**3*(.63+.37*s*s);
 const ease=.013+.006*grade+bridge+.006*rear*v**3+sideDart+beltFold+looseHem+seamTension;
 return [(nominal+ease)*s,y,.015+(nominal+ease)*c];
}
