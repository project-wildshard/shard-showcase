import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';
import {sew} from './sewn-stitch.mjs';
export const EVENRILL='mirror-duelist-body-evenrill';
const {PI,sin,cos}=Math,TAU=2*PI,ss=T.MathUtils.smoothstep;
const steps=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
const gauss=(x,w)=>Math.exp(-((x/w)**2));
function hermite(a,b,c,d,t){
 const p=(c-a)*.40,q=(d-b)*.40,t2=t*t,t3=t2*t;
 return (2*t3-3*t2+1)*b+(t3-2*t2+t)*p+(-2*t3+3*t2)*c+(t3-t2)*q;
}
export function evenrillRim(a,L){
 const f=Math.max(0,cos(a)),b=Math.max(0,-cos(a)),s=Math.abs(sin(a));
 return (.279+.029*gauss(s-.568,.357)-.025*f**4+.028*b**2)*L;
}
export function draftEvenrill(b,L,measure){
 const heights=[.036,.087,.142,.201,.251,.293,.334];
 const col=Array.from({length:113},(_,i)=>{
  const a=(i/112-.5)*TAU,s=sin(a),c=cos(a),front=Math.max(0,c),back=Math.max(0,-c);
  // The cutting table measures contact at sparse, deliberate stations.
  // It then hangs a continuous warp between them. Nothing samples the
  // native source normal or recovers the skin's under-bust depression.
  const observed=heights.map(y=>[0,-.08,.08,-.15,.15].reduce((r,off)=>Math.max(r,measure(a+off,y*L)-.013*Math.abs(off)),0));
  const bust=Math.max(observed[3],observed[4],observed[5]*.978);
  if(front>.46){
   const support=(front-.46)/.54;
   observed[2]=Math.max(observed[2],observed[1]+(bust-observed[1])*.78*support);
   observed[3]=Math.max(observed[3],bust-.0031);
   observed[4]=Math.max(observed[4],bust-.0039);
  }
  return observed.map((v,k)=>v+(.0038+.0031*front+.0021*back)*(k===0?1.17:1));
 });
 function radius(a,y){
  const xx=((a/TAU+.5)%1+1)%1*112,j=Math.floor(xx),s=xx-j;
  let i=heights.findIndex(h=>h>=y)-1;if(i<0)i=y<heights[0]?0:heights.length-2;
  const t=T.MathUtils.clamp((y-heights[i])/(heights[i+1]-heights[i]),0,1);
  const row=k=>T.MathUtils.lerp(col[j][Math.max(0,Math.min(heights.length-1,k))],col[j+1][Math.max(0,Math.min(heights.length-1,k))],s);
  return hermite(row(i-1),row(i),row(i+1),row(i+2),t);
 }
 return (u,v,d=0)=>{
  const a=(u-.5)*TAU,s=sin(a),c=cos(a),x=Math.abs(s),front=Math.max(0,c),rear=Math.max(0,-c);
  const hem=(.024+.005*x+.005*rear-.003*front**4)*L;
  const y=hem+(evenrillRim(a,L)-hem)*v;
  const fold=.0024*sin(11*a+v*2.36)*gauss(v-.23,.14)*x+.0017*gauss(v-.52,.29)*sin(4*a+.94);
  const belt=1/Math.hypot(s/(b.waist+.0032),c/(.094*b.depth+.0042));
  const seat=T.MathUtils.lerp(belt,radius(a,y/L),ss(v,.012,.171))+fold+d;
  return [s*seat,y,.015+c*seat];
 };
}
export function fitEvenrill({spine,b,L,pattern,upper,clothFrames},{surface,strip,ball}){
 const red=finish(0x604746,'linen'),dye=finish(0x463931,'wool'),side=finish(0x465451,'linen'),
 seam=finish(0x725952,'linen'),collar=finish(0x493c3c,'hide'),metal=finish(0xa88657,'bronze');
 const shell=draftEvenrill(b,L,pattern);
 const ranges=[[0,.148,red],[.148,.312,side],[.312,.70,red],[.70,.85,side],[.85,1,red]];
 for(const [lo,hi,mat] of ranges)surface(spine,mat,(u,v)=>shell(lo+(hi-lo)*u,v),45,43).name='Evenrill / independently drafted bias body';
 for(const angle of [.148,.312,.70,.85]){
  const curve=steps(44,v=>shell(angle,.061+.86*v,.0011));
  strip(spine,seam,curve,.00115);
 }
 const edge=(u,v)=>shell(u,.971+.029*v,.00056+.00061*sin(PI*v));
 surface(spine,collar,edge,110,9).name='Evenrill / turned smooth neckline';
 surface(spine,collar,(u,v)=>shell(u,.042*v,.00060),110,8).name='Evenrill / turned plain waist edge';
 for(const sideSign of [-1,1]){
  const cols=10,rows=31,samples=[];
  const y0=.265*L,z0=.014;
  const seed=(u,v)=>{
   const front=.5+sideSign*.102,back=.5+sideSign*.376,w=(u-.5)*.035;
   const p=shell(front+w,.982,.00022),q=shell(back-w,.982,.00022);
   const aa=Math.atan2(p[1]-y0,p[2]-z0),bb=Math.atan2(q[1]-y0,q[2]-z0),theta=T.MathUtils.lerp(aa,bb,v);
   const arc=sin(PI*v),x=T.MathUtils.lerp(p[0],q[0],v)+sideSign*.029*arc;
   const r=T.MathUtils.lerp(Math.hypot(p[1]-y0,p[2]-z0),Math.hypot(q[1]-y0,q[2]-z0),v)+.042*arc*L;
   return [x,y0+r*sin(theta),z0+r*cos(theta),theta];
  };
  const mesh=surface(spine,side,(u,v)=>seed(u,v).slice(0,3),cols,rows),out=mesh.geometry.attributes.position;
  mesh.name='Evenrill / continuous woven shoulder strap';mesh.frustumCulled=false;
  const src=upper.attributes.position,index=upper.index.array;
  let bound=false;
  function bind(){
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const u=i/cols,v=j/rows,[x,y,z,theta]=seed(u,v);let best=null,far=0;
    const dy=sin(theta),dz=cos(theta);
    for(let k=0;k<index.length;k+=3){
     const tri=[index[k],index[k+1],index[k+2]],cuts=[];
     if(Math.max(src.getY(tri[0]),src.getY(tri[1]),src.getY(tri[2]))<.273*L)continue;
     for(let e=0;e<3;e++){
      const a=tri[e],b=tri[(e+1)%3],A=src.getX(a),B=src.getX(b);
      if((A>x)===(B>x))continue;
      const t=(x-A)/(B-A),w=[0,0,0];w[e]=1-t;w[(e+1)%3]=t;
      cuts.push([T.MathUtils.lerp(src.getY(a),src.getY(b),t)-y0,T.MathUtils.lerp(src.getZ(a),src.getZ(b),t)-z0,w]);
     }
     if(cuts.length!==2)continue;
     const A=cuts[0],B=cuts[1],ey=B[0]-A[0],ez=B[1]-A[1],det=dy*ez-dz*ey;
     if(Math.abs(det)<1e-7)continue;
     const f=(A[0]*dz-A[1]*dy)/det,r=(A[0]*ez-A[1]*ey)/det;
     if(f<-.0001||f>1.0001||r<=far||r>.177*L)continue;
     far=r;best=[...tri,...A[2].map((w,j)=>T.MathUtils.lerp(w,B[2][j],f))];
    }
    const mix=ss(v,.026,.143)*(1-ss(v,.857,.974));
    samples.push([x,y,z,best,mix,dy,dz]);
   }
   bound=true;
  }
  clothFrames.push(()=>{
   if(!bound)bind();
   for(let j=0;j<=rows;j++)for(let c=0;c<=cols;c++){
    const i=j*(cols+1)+c,[x,y,z,hit,mix,dy,dz]=samples[i];
    if(!hit){out.setXYZ(i,x,y-.004*sin(PI*j/rows),z);continue;}
    const [a,b,k,p,q,r]=hit,py=src.getY(a)*p+src.getY(b)*q+src.getY(k)*r,pz=src.getZ(a)*p+src.getZ(b)*q+src.getZ(k)*r;
    // Underlap exists only at the bound ends below the bodice piping.
    // The visible shoulder run is a single face above the actual pose.
    const core=.0045*L*mix-.00055*L*(1-mix);
    out.setXYZ(i,T.MathUtils.lerp(x,src.getX(a)*p+src.getX(b)*q+src.getX(k)*r,mix),
     T.MathUtils.lerp(y,py,mix)+dy*core,T.MathUtils.lerp(z,pz,mix)+dz*core);
   }
   out.needsUpdate=true;mesh.geometry.computeVertexNormals();
  });
 }
 const facing=(u,v,h=0)=>{
  const t=.56+.123*ss(v,.02,.92)+.018*sin(PI*v),width=.021+.009*sin(PI*v);
  return shell(t+(u-.5)*width,.041+.865*v,.00135+h);
 };
 surface(spine,dye,facing,27,41).name='Evenrill / side wrap beneath bronze catches';
 sew(spine,seam,steps(41,v=>facing(.10,v,.00072)),{pitch:.0068,length:.0017,width:.00053,lift:.00042});
 for(const v of [.24,.45,.663]){
  const [x,y,z]=facing(.46,v,.00145);
  ball(spine,metal,x,y,z,.0044,.00191,.00216);
  strip(spine,metal,steps(15,u=>facing(.16+.66*u,v+.031*sin(PI*u),.00148)),.00103);
 }
}
