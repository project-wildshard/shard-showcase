import * as T from 'three';

const color=h=>new T.Color(h);
const p=(x,y)=>new T.Vector2(x,y);
const rng=n=>{const a=Math.sin(n*31.71+63.2)*27815.63;return a-Math.floor(a);};
function patch(d,prism,t,x0,x1,y0,y1,b,f,m,c,bevel=.033){
 const b0=Math.min(bevel,(x1-x0)*.15,(y1-y0)*.15);
 d.add(m,prism([[x0+b0,y0],[x1-b0,y0],[x1,y0+b0],[x1,y1-b0],[x1-b0,y1],[x0+b0,y1],[x0,y1-b0],[x0,y0+b0]],b,f),c,t,.021);
}
function hangingBay({d,t,w,h,prism}){
 // The original wall is cut open; pavilion glazing returns into the
 // recess. The roof and the open ground-level counter bays stay put.
 const plaster=color('#afa08a'),oak=color('#514338'),almond=color('#b5a281'),slate=color('#595b50');
 const bottom=4.04,top=6.51,span=w*.676,x=span/2,corner=.36,f=.285,jamb=-.072;
 const box=(m,xx,yy,zz,a,b,c,k)=>d.box(m,a,b,c,xx,yy,zz,k,t);
 for(const [a,b] of [[-w/2,-x],[x,w/2]])box('plaster',(a+b)/2,(top+bottom)/2,-.195,b-a,top-bottom,.38,plaster);
 box('plaster',0,(h+top)/2,-.195,w,h-top,.38,plaster);
 // A shallow canted bay: the old face is the back, not an overlaid window.
 const faces=[[-x,jamb,-x+corner,f],[-x+corner,f,x-corner,f],[x-corner,f,x,jamb]];
 box('oak',0,(bottom+top)/2,-.43,span,top-bottom,.11,oak.clone().multiplyScalar(.67));
 const plan=[[-x,jamb],[-x+corner,f],[x-corner,f],[x,jamb],[x,-.40],[-x,-.40]];
 const ring=(key,y0,y1,k)=>{
  const m=new T.Matrix4().makeRotationX(Math.PI*.5);m.premultiply(t);
  d.add(key,prism(plan.map(([u,z])=>[u,z]).reverse(),-y1,-y0),k,m,.025);
 };
 ring('oak',bottom,bottom+.19,oak);
 ring('oak',top-.27,top-.155,oak.clone().lerp(almond,.23));
 ring('tile',top-.154,top-.049,slate);
 for(const [i,[u,z,v,q]] of faces.entries()){
  const len=Math.hypot(v-u,q-z),cam=new T.Matrix4().makeRotationY(-Math.atan2(q-z,v-u)).setPosition((u+v)/2,0,(z+q)/2);cam.premultiply(t);
  const surf=(m,x,y,z,a,b,c,k)=>d.box(m,a,b,c,x,y,z,k,cam);
  const inner=len*.5-.065,n=i===1?5:1;
  surf('oak',0,bottom+.42,0,len,.49,.078,oak);
  surf('oak',0,top-.36,0,len,.159,.103,oak);
  for(let j=0;j<n;j++){
   const step=2*inner/n,left=-inner+step*j,right=left+step;
   surf('glass',(left+right)/2,(bottom+top)/2+.09,-.062,step-.028,1.30,.012,color('#4c5b51').lerp(color('#9b8270'),i===1?.15:.36));
   surf('oak',left,bottom+1.38,.021,.081,1.52,.118,oak);
   for(let k=0;k<4;k++)
    surf('oak',left+step*.5,bottom+.21+k*.112,.03,step-.013,.024,.037,almond.clone().multiplyScalar(.59+.16*rng(j*71+k+i*13)));
   surf('oak',(left+right)/2,bottom+1.58,.004,step,.048,.097,oak);
  }
  surf('oak',inner,bottom+1.38,.021,.081,1.52,.118,oak);
 }
 for(const a of [-.40,-.16,.16,.40]){
  const cx=span*a;
  d.add('limestone',prism([[cx-.1,bottom-.58],[cx+.1,bottom-.58],[cx+.185,bottom+.032],[cx-.185,bottom+.032]],-.029,.218),almond.clone().multiplyScalar(.81+.12*rng(a*91)),t);
 }
 return {lot:32,face:'east',design:'canted glazed pottery chamber',upperOpenings:7,lowerArcades:2,maximumProjection:.36,roofRetained:true};
}
function marketStorey({d,t,w,h,prism,arc,surround}){
 const wall=color('#a59a8a'),stone=color('#a6967f'),dark=color('#524c41'),oak=color('#544538');
 const bays=[-w*.326,0,w*.326].map((cx,j)=>({cx,sill:4.17,head:5.74+(j===1?.28:0),r:.69+(j===1?.22:0)}));
 const clerestory=[-w*.326,0,w*.326].map(cx=>({cx,sill:7.5,head:7.9,r:.39}));
 const floor=3.94,holes=[...bays,...clerestory];
 const shape=new T.Shape([p(-w/2,floor),p(w/2,floor),p(w/2,h),p(-w/2,h)]);
 for(const b of holes)shape.holes.push(new T.Path(arc(b.cx,b.sill,b.head,b.r).map(([x,y])=>p(x,y))));
 d.add('limestone',new T.ExtrudeGeometry(shape,{depth:.44,bevelEnabled:false}).translate(0,0,-.47),wall,t,.018);
 for(const [i,b] of holes.entries()){
  const {cx:u,sill:y,head,r}=b;
  surround(d,u,y,head,r,t,stone.clone().lerp(color('#c2af96'),.48),i*131+35);
  d.add('oak',prism(arc(u,y,head,r),-.54,-.45),dark.clone().multiplyScalar(i>=3?.72:.97),t,.014);
  if(i<3){
   const step=(2*r-.075)/15;
   for(let j=0;j<15;j++){
    const inset=u-r+.045+(j+.5)*step;
    d.box('oak',step-.006,head-y-.049,.072,inset,(head+y)/2,-.252,oak.clone().multiplyScalar(.76+.23*rng(i*11+j)),t);
   }
   for(const dy of [.28,1.13])d.box('iron',2*r-.095,.035,.044,u,y+dy,-.199,color('#514c45'),t);
   d.box('limestone',2*r+.47,.128,.41,u,y-.052,.033,stone,t);
  }else{
   for(const f of [-.48,0,.48])d.box('oak',.039,head-y+.22,.055,u+r*f,y+.32,-.28,oak,t);
  }
 }
 // Stonework in the clear spandrels, not across opening voids.
 let blocks=0;
 for(let row=0;row<13;row++){
  const y0=floor+.012+row*.36,y1=y0+.344;
  let x=-w/2+.015,j=0;
  while(x<w/2-.075){
   const seed=row*37+j++*13,x1=Math.min(w/2-.014,x+.31+.42*rng(seed));
   const gap=holes.some(b=>y0<b.head+b.r+.26&&y1>b.sill-.11&&x<b.cx+b.r+.207&&x1>b.cx-b.r-.207);
   if(!gap&&x1-x>.06){
    patch(d,prism,t,x,x1,y0,y1,-.028,.009+.058*rng(seed+47),'limestone',stone.clone().lerp(wall,.25+.61*rng(seed+19)).multiplyScalar(.84+.23*rng(seed+3)));
    blocks++;
   }
   x=x1+.012;
  }
 }
 return {lot:35,face:'west',design:'arched market storey and separate clerestory',upperOpenings:6,lowerArcades:4,blocks,maximumProjection:.26,roofRetained:true};
}
export function civicTradeElevation(args){
 if(args.s.id===32)return hangingBay(args);
 if(args.s.id===35)return marketStorey(args);
 throw new Error('No civic trade elevation for lot '+args.s.id);
}
