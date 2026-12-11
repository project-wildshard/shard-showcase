import * as T from 'three';

const c=x=>new T.Color(x),L=T.MathUtils.lerp;
const H=k=>{const v=Math.sin(k*119.729+5.55)*59183.13;return v-Math.floor(v);};
const shade=(t,k,v=.19)=>t.clone().multiplyScalar(1+(H(k)-.50)*v);

// The trimmed surface stays inside the two existing elevations. Its edge
// controls both wall clipping and all coordinates of the replacement face.
export function dyeNorthWestCorner(lot){
 const X=lot.x0+.40,Z=lot.z0+.40;
 const trim=y=>Math.min(.89,.42+.060*Math.max(0,y));
 return {
  X,Z,trim,
  signed:(x,y,z)=>x-X+z-Z-trim(y),
  point:(u,y,shift=0)=>[X+trim(y)*u-shift,y,Z+trim(y)*(1-u)-shift]
 };
}

// Mallet-faced, continuous masonry with visibly inset joints, warm cap and
// one tall timber backing on the old chamfer. The old doors don't change.
export function buildParkWorkroomCorner({d,l,shape,surf,floorY,id,paintedSample=false}){
 if(id!==28&&id!==30)throw Error('Unexpected Park corner lot');
 const dye=id===28,{X,Z,trim,point}=shape,h=l.h;
 const old=c(dye?'#93846e':'#817e6c'),cut=c(dye?'#ab9479':'#a69d82'),
  mortar=c(dye?'#827363':'#686657'),lime=c(dye?'#ab977d':'#a7a28a'),
  oak=c(dye?'#625245':'#565449');
 // Both UV paths use the same outward-facing winding. The
 // deeper side reveals reverse it where they face into the opening.
 const indices=[0,2,1,0,3,2];
 const quad=(m,a,b,q,e,col,back=false)=>d.add(m,surf([...a,...b,...q,...e],back?[0,1,2,0,2,3]:indices),col,null,.025);
 const face=(m,u,v,a,b,z,col)=>quad(m,point(u,a,z),point(v,a,z),point(v,b,z),point(u,b,z),col);
 const belt=dye?4.72:3.11;
 const recess=dye?(paintedSample?{u0:.11,u1:.91,lo:.94,hi:2.59,depth:-.163}:null):{u0:.15,u1:.84,lo:1.54,hi:2.84,depth:-.187};
 const rows=[];
 for(let y=0,i=0;y<belt-.004;i++){
  const b=Math.min(belt,y+(dye?.388:.274+.154*H(371+i*41)));
  const splits=[y,b];
  if(recess)for(const at of [recess.lo,recess.hi])if(at>y&&at<b)splits.push(at);
  splits.sort((a,b)=>a-b);
  for(let j=0;j+1<splits.length;j++){
   const a=splits[j],r=splits[j+1],opening=recess&&a>=recess.lo-.001&&r<=recess.hi+.001;
   const segments=opening?[[0,recess.u0],[recess.u1,1]]:dye?[[-.034,1.040]]:[[0,1]];
   for(const [lo,hi] of segments){
    // Perimeter is sealed exactly to the clipped walls. Stones within it
    // have shallow bevels, while the mortar keeps tight shadow lines.
    face('limestone',lo,hi,a,r,-.015,shade(mortar,i+j*43,.07));
    const split=lo+(hi-lo)*(.29+.34*H(i*97+j*23)),seam=hi-lo>.60;
    for(const [k,[u,v]] of (seam?[[lo,split],[split,hi]]:[[lo,hi]]).entries()){
     const u0=u+(dye?.009:.013),v0=v-(dye?.009:.012),a0=a+(dye?.007:.011),b0=r-(dye?.008:.012);
     if(b0-a0<.014||v0-u0<.014)continue;
     const lift=.013+.014*H(i*59+k*479+j*23),tone=shade(old,i*9+k*55+j*67);
     const corners=[[u0,a0],[v0,a0+.003*H(i+14)],[v0,b0],[u0,b0-.004*H(i+11)]];
     const outer=corners.map(([x,y])=>point(x,y,-.014));
     const f=corners.map(([x,y])=>point(L(x,(u0+v0)*.5,.057),L(y,(a0+b0)*.5,.064),lift));
     quad('limestone',...f,tone.clone().lerp(cut,.14+.15*H(i*197+k)));
     for(let k0=0;k0<4;k0++){
      const k1=(k0+1)%4;
      quad('limestone',outer[k0],outer[k1],f[k1],f[k0],tone,k0===0||k0===3);
     }
    }
   }
  }
  rows.push([y,b]);y=b;
 }
 if(recess){
  const {u0:u,u1:v,lo:a,hi:b,depth}=recess;
  const p=(s,y,z)=>point(s,y,z);
  const dark=c('#403e34'),wood=c('#6c5d48');
  face('oak',u,v,a,b,depth,dark);
  for(const q of [u,v])quad('limestone',p(q,a,0),p(q,a,depth),p(q,b,depth),p(q,b,0),old,q===v);
  quad('limestone',p(u,b,0),p(v,b,0),p(v,b,depth),p(u,b,depth),old);
  quad('limestone',p(u,a,0),p(v,a,0),p(v,a,depth),p(u,a,depth),cut,true);
  if(dye&&paintedSample){
   const tones=['#31564b','#964f3b','#53766b','#745c42'];
   for(let i=0;i<4;i++){
    const u0=L(u,v,(i+.065)/4),u1=L(u,v,(i+.93)/4);
    const bot=a+.12+.086*(i%2),top=b-.16-.042*(i%3);
    const f=depth+.06+.023*H(i*59+19);
    quad('linen',p(u0,bot,f),p(u1,bot+.057,f+.016),p(u1,top,f),p(u0,top-.029,f-.012),c(tones[i]));
   }
   d.bar('oak',p(u-.015,b-.089,depth+.115),p(v+.012,b-.089,depth+.115),.058,.094,wood);
   d.bar('oak',p(u-.015,b+.081,.027),p(v+.012,b+.081,.027),.154,.126,wood);
  }else for(let i=0;i<7;i++){
   const y=a+.116+i*(b-a-.17)/7;
   d.bar('oak',p(u+.018,y,depth+.117),p(v-.009,y,depth+.117),.064,.097,shade(wood,i*17));
  }
  d.bar('limestone',p(u-.068,a-.045,.021),p(v+.065,a-.045,.021),.111,.126,cut);
 }
 const breaks=dye?[belt,h]:[belt,5.97,9.52,11.91,h];
 for(let j=0;j+1<breaks.length;j++){
  const a=breaks[j],b=breaks[j+1];
  face('plaster',dye?-.034:0,dye?1.04:1,a,b,0,shade(lime,131+j*92,.059));
  if(j+1<breaks.length-1)d.bar('oak',point(.018,b-.05,.027),point(.982,b-.05,.027),.112,.144,shade(oak,j*42+9));
 }
 if(dye)for(const y of [4.762,8.857])d.bar('oak',point(-.042,y,.018),point(1.074,y,.018),.166,.132,oak);
 const bs=dye?[[X-.35,Z-.33],[X-.17,Z+.14],[X+.22,Z-.30]]:[[X+.14,Z-.24],[X-.41,Z-.33],[X+.12,Z+.14]];
 const samples=bs.map(([x,z])=>{const y=floorY(x,z);if(y===null)throw Error('Missing original support at Park workshop corner');return [x,y,z];});
 return {lot:id,cutAtFoot:trim(0),cutAtEave:trim(h),rows:rows.length,stagedRecess:recess,...(paintedSample?{visibleSamples:4}:{}),
  originalSupport:samples,originalOpeningsRetained:true,roofUntouched:true,visualOnly:true};
}
