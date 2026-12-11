import * as T from 'three';
const C=x=>new T.Color(x);
const rnd=k=>{const a=Math.sin(k*86.271+.781)*31867.53;return a-Math.floor(a);};
// The two exposed faces of thin cloth need separate vertices. Sharing them
// would average opposite face normals to zero before the material lights it.
function wovenFaces(surf,positions,front){
 const n=positions.length/3;
 const back=[];
 for(let i=0;i<front.length;i+=3)back.push(n+front[i],n+front[i+2],n+front[i+1]);
 return surf([...positions,...positions],[...front,...back]);
}


export function weighOpening(q){
 if(q.door)return q;
 const r=q.width*.5, rise=.58, spring=q.top-rise+.08;
 const edge=(a,k=0)=>[q.x+(r+k)*Math.cos(a),spring+(rise+k*.81)*Math.sin(a)];
 const path=[[q.x-r,q.foot],[q.x+r,q.foot],...Array.from({length:23},(_,i)=>edge(Math.PI*i/22))];
 return {...q,spring,rise,path,edge};
}

export function buildWeighCounter({d,t,q,i,prism,surf}){
 if(q.door||!q.edge)throw Error('Weigh displays require side-bay stone opens');
 const {x,foot,width:w,spring,edge,path}=q,r=w*.5;
 const stone=C('#ab987e'),oak=C('#625345'),dark=C('#494535'),metal=C('#82764f'),chalk=C('#c1a77d');
 const box=(m,L,H,D,x,y,z,c)=>d.box(m,L,H,D,x,y,z,c,t);
 const solid=(m,p,a,b,c,k)=>d.add(m,prism(p,a,b),c,t,.022,k);
 solid('plaster',path,-1.229,-1.198,C('#84765d'),19+i);
 const quad=(m,P,col,k)=>d.add(m,surf([...P.flat(),...P.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.022,k);
 for(const j of [-1,1]){
  for(let k=0;k<6;k++){
   const y=foot+k*(spring-foot)/6,h=(spring-foot)/6-.013;
   box('limestone',.203,h,1.098,x+j*(r+.073),y+h*.5,-.455,stone.clone().multiplyScalar(.83+.23*rnd(151*i+k*73+j)));
  }
 }
 for(let k=0;k<17;k++){
  const a=(k+.045)*Math.PI/17,b=(k+.955)*Math.PI/17,v=k===8?.25:.169;
  const col=stone.clone().multiplyScalar(.81+.30*rnd(i*251+k*71));
  solid('limestone',[edge(a),edge(a,v),edge(b,v),edge(b)],-.424,.114+(k===8?.047:0),col,78+k*41+i);
  quad('limestone',[[...edge(a),-.433],[...edge(b),-.433],[...edge(b),-1.202],[...edge(a),-1.202]],col.clone().multiplyScalar(.82),290+k*37+i);
 }
 box('limestone',w+.18,.114,1.236,x,foot-.051,-.535,stone);
 box('oak',w-.10,.129,.63,x,1.112,-.403,oak);
 box('oak',w-.165,.126,.164,x,.996,-.128,dark);
 for(const o of [-.77,.78])d.bar('oak',[x+o,.636,-.451],[x+o,1.064,-.161],.084,.118,oak,t);
 // The silhouettes are big enough to read from the gate: beam balance at
 // one counter, strapped measuring bins and cloth at the other.
 if(i===0){
  box('oak',.89,.091,.43,x+.21,1.219,-.51,dark);
  d.bar('iron',[x+.21,1.265,-.53],[x+.21,1.938,-.53],.072,.075,metal,t);
  d.bar('iron',[x-.54,1.913,-.53],[x+.93,1.864,-.53],.058,.057,metal,t);
  for(const [k,u] of [x-.47,x+.87].entries()){
   const y=k?1.605:1.542;
   for(const v of [-1,1])d.bar('iron',[u,1.867,-.53],[u+v*.179,y,-.53],.021,.025,metal,t);
   d.add('iron',new T.LatheGeometry([[0,y-.039],[.12,y-.035],[.202,y],[.212,y+.047]].map(v=>new T.Vector2(...v)),24).translate(u,0,-.53),metal,t,.022,i+177);
  }
 }else{
  for(const [k,u] of [x-.65,x+.018,x+.68].entries()){
   const W=.29+k*.031,H=.28+.078*k;
   d.add('oak',new T.LatheGeometry([[0,0],[W*.81,0],[W*.92,H*.32],[W*.96,H*.72],[W,H],[W*.86,H],[W*.79,H*.80]].map(v=>new T.Vector2(...v)),20).translate(u,1.18,-.52),oak.clone().lerp(chalk,.22+.21*k),t,.025,227+k);
   for(const h of [.26,.79])d.add('iron',new T.CylinderGeometry(W*(.873+h*.13),W*(.873+h*.13),.033,20,1,true).translate(u,1.18+H*h,-.52),metal,t,.022,654+k);
  }
 }
 const u=x-r+.115,q2=x+r-.121,y=2.221,z=-1.055;
 d.bar('oak',[u,y,z],[q2,y,z],.058,.059,oak,t);
 for(let j=0;j<5;j++)box('glass',w*.139,.39,.036,x+(j-2)*w*.164,2.034,-1.134,C('#697367').multiplyScalar(.91+.17*rnd(j+i)));
 return {i,width:w,stoneArch:true,depth:1.198,counter:true,fixture:i===0?'beam balance':'measuring bins',frontMax:.162,publicDoorAdded:false};
}

export function fitWeighEave({d,t,w,surf}){
 const slate=C('#59655c'),edge=C('#7a6d55'),wood=C('#564839');
 const curve=(x,z)=>3.65-.52*z+.061*Math.sin(x*.61);
 for(let j=0;j<5;j++){
  const a=.003+j*.139,b=Math.min(.687,a+.15);
  for(let x=-w/2+.011,k=0;x<w/2-.016;k++){
   const key=89+j*419+k*43,r=Math.min(w/2-.010,x+.181+.138*rnd(key));
   const y=curve(x,a),h=curve(r,a),y1=curve(x,b)-.021,h1=curve(r,b)-.023;
   d.add('tile',surf([x,y,a,r-.009,h,a,x+.003,y1,b,r-.008,h1,b],[0,2,1,2,3,1]),slate.clone().lerp(edge,.093+.25*rnd(key+196)).multiplyScalar(.81+.34*rnd(key)),t,.027,key);
   x=r;
  }
 }
 for(let j=0;j<17;j++){
  const x=(j/16-.5)*(w-.22);
  d.bar('oak',[x,3.14,.02],[x,curve(x,.498)-.056,.51],.129,.146,wood,t);
  d.bar('oak',[x-.042,curve(x,.02)-.049,.032],[x,curve(x,.675)-.057,.681],.124,.113,wood,t);
 }
 for(let j=0;j<16;j++){
  const x=(j/16-.5)*w,r=x+w/16;
  d.bar('iron',[x,curve(x,.677)-.096,.685],[r,curve(r,.677)-.096,.684],.104,.151,slate,t);
 }
 return {width:w,tileCourses:5,brackets:17,maxProjection:.77,postsAdded:0};
}

export function dyeSampleCurtains({d,t,q,surf,i}){
 const greens=['#236156','#46776d','#81544b','#9d7855'],rod=C('#52493c');
 const [u0,u1]=[q.u-q.w*.5+.08,q.u+q.w*.5-.09];
 const h=q.h-.264;
 d.bar('iron',[u0,h,-.159],[u1,h,-.159],.039,.037,rod,t);
 const pieces=[{u:q.u-.73,w:.46,l:q.b+.25},{u:q.u-.23,w:.42,l:q.b+.06},{u:q.u+.285,w:.59,l:q.b+.31},{u:q.u+.82,w:.37,l:q.b+.56}];
 for(const [k,p] of pieces.entries()){
  if(p.u-p.w*.5<u0||p.u+p.w*.5>u1)continue;
  const verts=[],ix=[];
  for(let j=0;j<=8;j++)for(let m=0;m<=10;m++){
   const v=j/8,u=m/10,a=v*1.7+u*19.4+k*.52;
   verts.push(p.u+(u-.5)*p.w+.031*Math.sin(v*4.7+u),T.MathUtils.lerp(p.l,h-.055,v)+.037*Math.sin(u*10+k)*(1-v),-.152-.036*Math.cos(a)-.046*Math.sin(v*3.6));
  }
  for(let j=0;j<8;j++)for(let m=0;m<10;m++){
   const a=j*11+m,b=a+11;
   ix.push(a,a+1,b,a+1,b+1,b);
  }
  d.add('linen',wovenFaces(surf,verts,ix),C(greens[k]),t,.031,i*89+k);
 }
 return {hungPanels:pieces.filter(p=>p.u-p.w*.5>=u0&&p.u+p.w*.5<=u1).length,depth:.10,visualOnly:true};
}

// Shape the nearby joinery's canopy as one long canvas surface hanging from
// the existing jetty. Cast-in ribs keep it from reading like a flat strip.
export function fitJoinerySpan({d,t,w,surf}){
 const left=-w/2+.72,right=w/2-.93,oak=C('#584c39'),iron=C('#666851');
 const tones=['#455f56','#4a665c','#476158','#7b7960','#4a665c','#455f56','#4f6a60'];
 const height=(x,z)=>3.67-.33*z-.131*Math.sin(Math.PI*z)-.042*Math.cos(x*5.52)*z**.93;
 const segments=7,nx=15,nz=8;
 for(let a=0;a<segments;a++){
  const l=T.MathUtils.lerp(left,right,a/segments),r=T.MathUtils.lerp(left,right,(a+1)/segments);
  const verts=[],idx=[];
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const u=i/nx,v=j/nz,x=T.MathUtils.lerp(l,r,u),z=.135+.821*v;
   verts.push(x,height(x,z)-.037*Math.sin(Math.PI*u)*Math.sin(v*1.6),z);
   if(i&&j){
    const k=j*(nx+1)+i,p=k-nx-1;
    idx.push(p-1,k-1,p,p,k-1,k);
   }
  }
  d.add('linen',wovenFaces(surf,verts,idx),C(tones[a]),t,.026,a*409);
  const hem=(u,z)=>[u,height(u,z)-.10-.042*Math.sin(u*9.2),z];
  const q=[hem(l,.955),hem(r,.955),[r,height(r,.955)+.004,.955],[l,height(l,.955)+.004,.955]];
  d.add('linen',wovenFaces(surf,q.flat(),[0,1,2,0,2,3]),C(tones[a]).multiplyScalar(.93),t,.024,444+a*19);
 }
 for(let i=0;i<=segments;i++){
  const u=T.MathUtils.lerp(left,right,i/segments);
  d.bar('oak',[u,3.57,.13],[u,height(u,.936)-.043,.931],.091,.092,oak,t);
  d.bar('iron',[u,3.162,.06],[u,height(u,.886)-.068,.878],.061,.062,iron,t);
 }
 return {lot:4,width:right-left,bays:segments,maximumProjection:.956,minClearance:3.09,splitFabricNormals:true,visualOnly:true};
}
