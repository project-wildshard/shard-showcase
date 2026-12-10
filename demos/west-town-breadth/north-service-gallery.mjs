import * as T from 'three';

const color=s=>new T.Color(s);
const xy=p=>new T.Vector2(...p);
const P=(x,y)=>[x,y];
const R=k=>{const n=12345.67*Math.sin(.392*k+4.8);return n-Math.floor(n);};
const rect=(l,b,r,t)=>[P(l,b),P(r,b),P(r,t),P(l,t)];
const arch=(x,w,b,s,h)=>[P(x-w,b),P(x+w,b),P(x+w,s),...Array.from({length:18},(_,j)=>{const a=(j+1)*Math.PI/18;return P(x+w*Math.cos(a),s+h*Math.sin(a));})];

// Plane coordinates are frontage (x), local height (y), out from plaster (z).
// Keep the original parcel and ground-floor arch. The gallery sits above the lane.
export function carveNorthServiceGallery({d,t,w,h,s,prism,surf,frontWall}){
 const foot=3.19;
 frontWall(d,w,foot,t,{...s,sets:[]},{doors:true,back:true});
 const ash=color('#a49a82'),lime=color('#b5af98'),soot=color('#3a453f'),glass=color('#637871'),oak=color('#555d4e'),metal=color('#4c5651');
 const box=(mat,x,y,z,W,H,D,c)=>d.box(mat,W,H,D,x,y,z,c,t);
 const cell=(mat,q,z0,z1,c)=>d.add(mat,prism(q,z0,z1),c,t,.018);
 const clad=(mat,q,holes,depth,z,c)=>{
  const shape=new T.Shape(q.map(xy));
  for(const aperture of holes)shape.holes.push(new T.Path(aperture.map(xy)));
  d.add(mat,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,steps:1}).translate(0,0,z-depth),c,t,.018);
 };
 const left=-w*.339,right=w*.321,width=right-left,c=(left+right)*.5,pl=3.61,pr=5.57,z=-.12;
 const topY=h-.46;
 if(width<4.8 || topY<7.52)throw Error('North gallery outside measured elevation');
 // Two distinct planes and a genuinely open timber porch band, not applied window boxes.
 clad('plaster',rect(-w*.5,foot,w*.5,6.02),[rect(left,pl,right,pr)],.47,-.024,lime);
 clad('oak',rect(left-.106,pl-.018,right+.106,pr+.018),[rect(left+.116,pl+.071,right-.116,pr-.103)],.34,.252,oak);
 cell('oak',rect(left,pl,right,pr),-.47,-.401,soot);
 const bays=5;let panes=0;
 for(let i=0;i<bays;i++){
  const step=width/bays,u=left+(i+.5)*step;
  for(let k=0;k<2;k++){
   box('glazedLoft',u,pl+.502+k*.794,z-.061,step-.19,.685,.033,glass.clone().lerp(ash,.08+.25*R(i*29+k*17)).multiplyScalar(.81+.21*R(i*102+k)));
   panes++;
  }
  if(i)box('oak',left+i*step,(pl+pr)*.5,.077,.143,pr-pl-.048,.303,oak.clone().multiplyScalar(.79+.23*R(i+51)));
  box('oak',u,pl+.930,.040,step-.14,.077,.242,oak);
 }
 box('limestone',c,pl-.127,.127,width+.39,.217,.403,ash);
 for(const i of [0,1,3,4]){
  const u=left+(i+.5)*width/bays;
  cell('limestone',[P(u-.197,pl-.29),P(u+.197,pl-.29),P(u+.123,pl-.404),P(u+.087,pl-.606),P(u-.116,pl-.571),P(u-.165,pl-.418)],.003,.239,ash.clone().multiplyScalar(.85+.18*R(i*9)));
 }
 const E=right+.21,L=left-.23;
 d.add('tile',surf([L,pr+.39,-.057,E,pr+.38,-.057,L,pr+.081,.362,E,pr+.071,.362],[0,2,1,1,2,3]),metal,t,.020);
 box('oak',c,pr+.060,.273,width+.45,.086,.123,oak);
 // High stair lights use genuine splayed arch cuts. Broad lime bays retain breathing room.
 const sill=6.24,spring=Math.min(7.64,topY-.46),cw=Math.min(.675,width*.104);
 if(spring-sill<.8)throw Error('North gallery upper band too low');
 const upr=[c-width*.29,c,c+width*.30];
 const depth=-.155;
 clad('plaster',rect(-w*.5,6.016,w*.5,h),upr.map(u=>arch(u,cw,sill,spring,.29)),.41,depth,lime.clone().lerp(ash,.29));
 for(const [i,u] of upr.entries()){
  cell('glazedLoft',arch(u,cw,sill,spring,.29),depth-.410,depth-.375,glass.clone().multiplyScalar(.57+i*.07));
  for(const k of [-1,1]){
   const v=u+k*(cw+.063),q=[P(v-.074,sill-.016),P(v+.073,sill-.016),P(v+.062,spring+.055),P(v-.077,spring+.037)];
   cell('limestone',q,depth-.102,depth+.123,ash.clone().multiplyScalar(.93+.13*R(i*8+k)));
  }
  for(let j=0;j<11;j++){
   const a=(j+.032)*Math.PI/11,b=(j+.972)*Math.PI/11;
   const v=(q,o)=>P(u+(cw+o)*Math.cos(q),spring+(.29+o)*Math.sin(q));
   cell('limestone',[v(a,0),v(a,.127),v(b,.127),v(b,0)],depth-.061,depth+.102,ash.clone().multiplyScalar(.84+.28*R(i*79+j*81)));
  }
  box('limestone',u,sill-.061,depth+.019,2*cw+.33,.126,.318,ash);
  for(let j=0;j<6;j++){
   const yy=sill+.084+(spring-sill-.11)*j/6;
   d.add('oak',new T.BoxGeometry(2*cw-.065,.049,.084).rotateX(-.48).translate(u,yy,depth-.182),oak.clone().multiplyScalar(.86+.19*R(i*53+j*37)),t,.017);
  }
 }
 // Continuous lead ledger bridges the two planes above the old door crown.
 box('limestone',0,6.034,-.036,w-.055,.124,.279,ash);
 box('oak',0,h-.099,.012,w+.025,.177,.181,oak);
 return {centreDoor:true,retainedDoorArch:[0,.048,1.74,.90],retainedRoof:true,originalCollision:true,galleryBays:bays,glazingPanes:panes,upperArchCuts:3,louvers:18,maxProjection:.362};
}
