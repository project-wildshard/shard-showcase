import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const V=(p)=>new T.Vector3(...p),C=(s)=>new T.Color(s);
const noise=k=>{const a=Math.sin(k*83.193+6.237)*18426.593;return a-Math.floor(a);};
const foot=3.35,facadeX=-57.4;
const sites=[
 {lot:1,label:'TINKER ROOK',z:-13,type:'canted instrument oriel'},
 {lot:2,label:'WEAPONS',z:13,type:'covered stock gallery'},
];
const blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function painter(d,mat){
 const box=(m,u,y,v,w,h,deep,tone)=>d.box(m,w,h,deep,u,y,v,tone,mat);
 const bar=(m,a,b,w,deep,tone)=>d.bar(m,a,b,w,deep,tone,mat);
 const extrude=(m,p,a,b,tone)=>{
  const area=p.reduce((v,q,i)=>v+q[0]*p[(i+1)%p.length][1]-q[1]*p[(i+1)%p.length][0],0);
  d.add(m,prism(area>0?p:p.toReversed(),a,b),tone,mat,.026);
 };
 function plate(m,p,c){
  // Exposed boards and roof panels need both faces at player height:
  // the thin underside is visible from immediately under the jetties.
  d.add(m,surf(p.flat(),[0,1,2,0,2,3,0,2,1,0,3,2]),c,mat,.027);
 }
 function course(a,b,c,e,cols,rows,slate,seed){
  plate('tile',[a,b,c,e],slate.clone().multiplyScalar(.51));
  let count=0;
  const v=(x,y,lift)=>blend(blend(a,b,x),blend(e,c,x),y).map((v,i)=>i===1?v+lift:v);
  for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
   const u0=Math.max(0,(i+(j%2)*.48)/cols+.013/cols),u1=Math.min(1,(i+1+(j%2)*.48)/cols-.013/cols);
   if(u1-u0<.02/cols)continue;
   const t0=j/rows,t1=Math.min(.998,(j+1.24)/rows),h=.026+.017*noise(i*519+j*127+seed);
   plate('tile',[v(u0,t0,h),v(u1,t0,h),v(u1,t1,.026),v(u0,t1,.026)],
    slate.clone().multiplyScalar(.82+.27*noise(i*32+j*189+seed)));
   count++;
  }
  return count;
 }
 return {box,bar,extrude,plate,course};
}
function stockroom(p){
 const {box,bar,extrude,plate,course}=p;
 const oat=C('#61503c'),char=C('#473c30'),edge=C('#8a7254'),slate=C('#525d54'),stain=C('#615f4e');
 const lo=-2.59,hi=3.38,deck=4.39,front=1.087,wall=-.028;
 // Seven full-depth joists are seated in an independent wall ledger.
 box('oak',(lo+hi)/2,deck-.12,.056,hi-lo+.06,.245,.171,char);
 for(let j=0;j<7;j++){
  const x=lo+(hi-lo)*j/6;
  bar('oak',[x,deck-.135,wall],[x,deck-.135,front+.09],.122,.208,edge);
 }
 for(const [k,u] of [[0,lo+.20],[1,hi-.20],[2,.42]]){
  extrude('oak',[[u-.115,foot+.012],[u+.097,foot+.03],[u+.115,deck-.10],[u-.103,deck-.10]],-.023,.112,char);
  const A=[u,foot+.067,.078],B=[u,deck-.093,front-.082];
  bar('oak',A,B,.240,.176,edge.clone().multiplyScalar(.93+.13*noise(k)));
 }
 box('oak',(lo+hi)/2,deck+.05,front-.02,hi-lo+.132,.23,.18,edge);
 for(let i=0;i<20;i++){
  const x=lo+(hi-lo)*(i+.5)/20;
  box('oak',x,deck+.092,front*.49,(hi-lo)/20-.010,.086,front+.1,oat.clone().multiplyScalar(.79+.24*noise(i*60)));
 }
 for(const x of [lo,lo+1.93,lo+3.86,hi]){
  const post=deck+.15,high=6.445;
  box('oak',x,(post+high)/2,front,.144,high-post,.16,edge);
  bar('oak',[x,high,.042],[x,high,front+.10],.13,.12,oat);
 }
 // Louvered stock cupboards on two bays, plus one recessed open face.
 for(const [bay,a,b] of [[0,lo,lo+1.93],[1,lo+1.93,lo+3.86],[2,lo+3.86,hi]]){
  const x=(a+b)*.5,w=b-a-.14;
  box('oak',x,4.730,front-.008,w,.38,.145,char);
  if(bay!==1){
   for(let j=0;j<10;j++){
    const y=5.03+j*.119;
    bar('oak',[a+.095,y,front-.045],[b-.095,y,front-.045],.077,.133,
      stain.clone().lerp(edge,.20+.35*noise(bay*100+j*13)));
   }
   box('oak',x,5.567,front-.349,w,1.143,.111,char);
  }else{
   box('oak',x,5.088,front-.48,w,.23,.367,oat);
   box('oak',x,6.150,front-.48,w,.126,.376,char);
   for(let j=0;j<3;j++)box('oak',x-.49+j*.52,5.427,front-.466,.37,.41,.429,
    edge.clone().multiplyScalar(.70+.22*noise(421+j*7)));
  }
 }
 for(const u of [lo,hi])for(let j=0;j<14;j++){
  const y=4.64+j*.126;
  bar('oak',[u,y,.031],[u,y,front],.10,.077,oat.clone().multiplyScalar(.86+.23*noise(j*21)));
 }
 const A=[lo-.27,6.483,front+.182],B=[hi+.21,6.483,front+.182],
       E=[lo-.19,7.051,-.087],F=[hi+.15,7.051,-.087];
 const tiles=course(A,B,F,E,16,5,slate,93);
 bar('oak',A,B,.139,.135,edge);bar('oak',A,E,.132,.119,oat);bar('oak',B,F,.132,.119,oat);
 // A real soffit stays in shadow when seen up from the passage.
 plate('oak',[A.map((v,i)=>i===1?v-.05:v),B.map((v,i)=>i===1?v-.05:v),
   F.map((v,i)=>i===1?v-.08:v),E.map((v,i)=>i===1?v-.08:v)],char);
 return {cantileverJoists:7,roofTiles:tiles,roof:'lean-to gallery',projection:1.35};
}
function oriel(p){
 const {box,bar,extrude,plate,course}=p;
 const brass=C('#827c61'),oak=C('#5f4e39'),shadow=C('#434136'),warm=C('#887353'),glass=C('#484c40'),darkGlass=C('#333d3d'),slate=C('#555a49');
 const u=-.78,y0=4.13,top=6.42,pts=[[-1.77,-.061],[-1.43,.64],[-.86,.99],[.86,.99],[1.43,.64],[1.77,-.061]].map(([x,z])=>[u+x,z]);
 const P=([x,z],y)=>[x,y,z];
 // Three stepped stone corbels transfer the canted room into the wall.
 for(const x of [u-1.05,u,u+1.05]){
  const hue=C('#95846d');
  for(let j=0;j<5;j++){
   const v=.24+.121*j;
   box('limestone',x,3.536+j*.125,v*.45,.38+.018*j,.121,v,hue.clone().multiplyScalar(.86+.17*noise(j*61+x)));
  }
 }
 for(let i=0;i<pts.length-1;i++){
  const a=pts[i],b=pts[i+1],l=[u+(a[0]-u)*.84,a[1]*.74],r=[u+(b[0]-u)*.84,b[1]*.74];
  plate('oak',[P(l,y0-.191),P(r,y0-.191),P(b,y0+.139),P(a,y0+.139)],shadow);
  plate('oak',[P(a,y0+.117),P(b,y0+.117),P(b,4.79),P(a,4.79)],warm.clone().multiplyScalar(.85+.12*noise(i*59)));
  for(const y of [y0+.19,4.78,6.244])bar('oak',P(a,y),P(b,y),.111,.116,oak);
  const mid=blend(a,b,.5);
  if(i===0||i===4){
   plate('oak',[P(a,4.75),P(b,4.75),P(b,6.23),P(a,6.23)],oak);
  }else{
   for(const [make,l,r] of [[0,blend(a,b,.046),blend(a,b,.478)],[1,blend(a,b,.528),blend(a,b,.957)]]){
    plate('glass',[P(l,4.848),P(r,4.848),P(r,6.157),P(l,6.157)],make?glass:darkGlass);
    bar('oak',P(l,5.405),P(r,5.405),.035,.046,brass);
    const h=blend(l,r,.5);bar('oak',P(h,4.88),P(h,6.126),.030,.038,brass);
   }
  }
  bar('oak',P(a,4.256),P(a,6.289),.102,.111,oak);
  if(i>0&&i<4)bar('oak',P(mid,4.807),P(mid,6.211),.068,.072,oak);
  if(i===4)bar('oak',P(b,4.256),P(b,6.289),.102,.111,oak);
 }
 let n=0;
 const capX=pts.map(([x,z])=>[u+(x-u)*1.069,z*1.155+.011]);
 const crest=[u,7.318,-.089];
 for(let i=0;i<capX.length-1;i++){
  const a=P(capX[i],top),b=P(capX[i+1],top),e=blend(crest,a,.012),c=blend(crest,b,.012);
  n+=course(a,b,c,e,i===2?7:4,5,slate,i*16+7);
  bar('oak',a,b,.131,.114,oak);
  if(i!==0)bar('tile',a,e,.084,.094,slate);
  plate('oak',[P(pts[i],top-.017),P(pts[i+1],top-.017),b,a],shadow);
 }
 return {cantedFaces:5,glazedFaces:3,roofTiles:n,roof:'canted copper-slated hood',projection:1.21};
}
export function fitMarketWorkingLofts({scene,lots,floorY}){
 const result=[];
 for(const s of sites){
  const l=lots[s.lot-1];
  if(!l||l.label!==s.label||l.x1!==-57||Math.abs((l.z0+l.z1)*.5-s.z)>.001)throw Error('Market loft owner changed');
  const root=new T.Group();root.name=s.label+' · '+s.type;
  const d=drafter(),mat=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(facadeX+.045,0,s.z);
  const make=painter(d,mat);
  const proof=s.lot===1?oriel(make):stockroom(make);
  const batches=d.attach(root);
  const bounds=new T.Box3().setFromObject(root,true);
  if(bounds.min.y<foot-.003||bounds.max.y>7.45||bounds.max.x-facadeX>proof.projection+.12||
     bounds.min.z<l.z0||bounds.max.z>l.z1)throw Error('Market working loft breaks reserved envelope');
  const supports=[];
  for(const x of [-57.04,-56.71,-56.18,-54.91])for(const z of [s.z-2.1,s.z,s.z+2.1]){
   const y=floorY(x,z);
   if(y===null||y<-.12||y>.24)throw Error('Market footway changed');
   supports.push([x,z,y]);
  }
  scene.add(root);
  result.push({lot:s.lot,type:s.type,...proof,batches,bounds:[bounds.min.toArray(),bounds.max.toArray()],
    minFloorClearance:bounds.min.y-Math.max(...supports.map(p=>p[2])),supports,
    wallBehindRetained:true,existingRoofRetained:true,collisionChanged:false});
 }
 return result;
}
