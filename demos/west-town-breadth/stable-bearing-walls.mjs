import * as T from 'three';

const C=x=>new T.Color(x);
const noise=n=>{const a=Math.sin(n*11.681+.679)*46591.28;return a-Math.floor(a);};
const tint=(c,n,s=.21)=>c.clone().multiplyScalar(.96+s*(noise(n)-.5));
const section=(x,v)=>v.map(([y,z])=>[x,y,z]);

// Two genuine thickened elevations, connected by the same load-bearing
// vocabulary. Neither implementation puts a support out on the cart track.
export const bearingPlans={
 rear:{width:17.2,base:.95,cap:4.05,bearings:[[-7.79,.80],[-3.55,.89],[3.56,.74],[7.58,.79]],stone:'#998b75',core:'#827662'},
 weigh:{width:20.2,base:.055,cap:3.61,bearings:[[-9.31,.86],[-3.33,.81],[3.54,.85],[9.26,.88]],stone:'#a2967e',core:'#867962'}
};
export function buildStableBearings({d,t,w,side,prism,surf}){
 const q=bearingPlans[side];
 if(!q||Math.abs(w-q.width)>.41)throw Error('Stable bearing donor width changed: '+side+' '+w);
 const stone=C(q.stone),core=C(q.core),oak=C('#65533e'),slate=C('#58594b'),plaster=C('#9f9177');
 const solid=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.016);
 const quad=(m,A,B,E,F,c)=>d.add(m,surf([...A,...B,...E,...F,...A,...B,...E,...F],[0,1,2,0,2,3,4,6,5,4,7,6]),c,t,.016);
 const box=(m,u,y,z,w,h,l,c)=>d.box(m,w,h,l,u,y,z,c,t);
 let blocks=0,returns=0,riserCount=0;
 // Widen and rake the piers at the foot, then corbel them back under the
 // high timber plate. The footprint is contained at the façade edge.
 for(const [i,[u,b]] of q.bearings.entries()){
  const H=q.cap-q.base,n=side==='rear'?11:13;
  const pos=f=>.143+.232*(1-f)**1.42+.042*f*f;
  const hw=f=>b*.5+.079*(1-f)**2+.047*f**4;
  for(let j=0;j<n;j++){
   const g=j/n,h=(j+1)/n,y=q.base+H*g,Y=q.base+H*h;
   const a=hw(g),z=pos(g),k=hw(h),Z=pos(h),seed=199*i+j*43;
   solid('limestone',[[u-a,y],[u+a,y],[u+k,Y],[u-k,Y]],-.067,Math.min(z,Z)-.046,tint(core,seed));
   const split=u+(.21*noise(seed)-.1);
   const chunks=j%4===0?[[u-a+.014,u+a-.014]]:[[u-a+.016,split-.011],[split+.011,u+a-.016]];
   for(const [l,r] of chunks){
    const w0=(l+(u-l)*.026),w1=(r+(u-r)*.022);
    const l0=[l,y+.011,z+.011*noise(seed+11)],r0=[r,y+.014,z+.014*noise(seed+19)];
    const l1=[w0,Y-.014,Z+.017*noise(seed+61)],r1=[w1,Y-.012,Z+.01*noise(seed+67)];
    quad('limestone',l0,r0,r1,l1,tint(stone,seed+Math.round(47*l)));
    for(const [sign,v,V] of [[-1,l0,l1],[1,r0,r1]]){
     if(Math.abs(v[0]-u)<.17)continue;
     quad('limestone',v,[v[0],v[1],-.04],[V[0],V[1],-.04],V,tint(stone,seed+sign*13,.28));returns++;
    }
    blocks++;
   }
  }
  const z=pos(1);
  const c=u<0?-1:1;
  solid('limestone',[[u-b*.52,q.cap-.155],[u+b*.52,q.cap-.155],[u+b*.65,q.cap-.035],[u+b*.60,q.cap+.037],[u-b*.62,q.cap+.037],[u-b*.64,q.cap-.040]],-.12,z+.087,tint(stone,19+i*37));
  // True knee and sole plate at the weigh-room jetty; the rear piers
  // receive the existing stable weather roof, not a second false roof.
  if(side==='weigh'){
   const y=q.cap;
   d.bar('oak',[u,y-.213,.12],[u+c*.34,y+.211,.393],.158,.165,tint(oak,151+i*121),t);
  }
 }
 if(side==='weigh'){
  const Y=q.cap,W=w/2-.025,z=.398;
  box('oak',0,Y+.159,.172,2*W,.238,.456,oak);
  // Weathered projecting floor edge and a cedar soffit, fitted below
  // the existing recessed loft vents/hatch and above the sliding door.
  let x=-W;
  for(let j=0;x<W-.015;j++){
   const X=Math.min(W,x+.221+.144*noise(j*307));
   quad('oak',[x,Y+.101,-.027],[X-.009,Y+.101,-.027],[X-.006,Y+.153,z],[x,Y+.153,z],tint(oak,j*183,.38));
   riserCount++;x=X;
  }
  quad('tile',[-W,Y+.242,.049],[W,Y+.242,.049],[W,Y+.182,.430],[-W,Y+.182,.430],tint(slate,112));
  box('oak',0,Y+.167,.383,2*W,.136,.081,tint(oak,31));
 }else{
  // Behind the existing three recessed bays, use a continuous dressed
  // stone bearing band immediately under their shared sill level.
  const y=q.base+.043;
  for(const [l,r] of [[-w/2,-6.84],[-3.99,-2.54],[2.94,4.35],[6.9,w/2]]){
   if(r-l>.07)box('limestone',(l+r)/2,y,.035,r-l,.126,.19,tint(plaster,3+l));
  }
 }
 return {side,bearings:q.bearings,blocks,returns,soffitBoards:riserCount,maximumProjection:.465,
  originalAperturesRetained:true,visualOnly:true};
}
