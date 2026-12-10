import * as T from 'three';
const C=s=>new T.Color(s), V=p=>new T.Vector2(...p);
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const R=k=>{const f=Math.sin(k*76.912+2.65)*34753.37;return f-Math.floor(f);};
function arch(x,r,b,s,up,n=20){
 return [[x-r,b],[x+r,b],[x+r,s],...Array.from({length:n},(_,i)=>{const a=(i+1)*Math.PI/n;return [x+r*Math.cos(a),s+up*Math.sin(a)];})];
}
export function buildRangeGardenLoft({d,t,w,h,prism,surf}){
 const pl=C('#a8a18a'),ash=C('#a29276'),stone=C('#827467'),oak=C('#5e5947'),bronze=C('#525d4c'),glass=C('#677c6b'),dark=C('#37423a');
 const shape=(q,holes,mat,lo,hi,c)=>{
  const s=new T.Shape(q.map(V));for(const p of holes)s.holes.push(new T.Path(p.map(V)));
  d.add(mat,new T.ExtrudeGeometry(s,{depth:hi-lo,bevelEnabled:false}).translate(0,0,lo),c,t,.016);
 };
 const p=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.021);
 const b=(m,x,y,z,W,H,D,c)=>d.box(m,W,H,D,x,y,z,c,t);
 const doors=[[-w*.23,1.277,1.95,1.92],[w*.241,1.28,1.68,1.72]];
 const f0=3.105,top=9.26,half=w*.229,gap=.040;
 if(w<10.4||h<11.2)throw Error('Garden loft room dimensions changed');
 shape(rect(-w/2,0,w/2,f0),doors.map(([x,y,W,H])=>rect(x-W/2,y-H/2,x+W/2,y+H/2)),'limestone',-.428,-.044,stone.clone().lerp(ash,.58));
 let courses=0;
 for(let row=0;row<9;row++)for(let x=-w*.5+.018+(row%2)*.13,j=0;x<w*.5-.1;j++){
  const y=.027+row*.339,edge=Math.min(w*.5-.014,x+.379+.651*R(row*41+j*59)),H=.334;
  if(edge-x<.080)break;
  if(!doors.some(([u,c,W,J])=>edge>u-W/2-.157&&x<u+W/2+.157&&y+H>c-J/2-.04&&y<c+J/2+.10)){
   const k=.025+.033*R(j*19+row*11);
   p('limestone',[[x+k,y+.013],[edge-k,y+.009],[edge,y+.058],[edge-.013,y+H-.031],[x+k,y+H-.018],[x,y+.086]],-.076,.016+.042*R(j*47+row*91),ash.clone().lerp(stone,.20+.46*R(j*83+row*241)).multiplyScalar(.89+.20*R(j*51+row*29)));
   courses++;
  }
  x=edge+.012;
 }
 for(const [i,[x,y,W,H]] of doors.entries()){
  b('oak',x,y,-.414,W+.087,H+.042,.088,dark);
  for(let j=0;j<12;j++)b('oak',x+(j-5.5)*W/12,y,-.313,W/12-.016,H-.033,.070,oak.clone().multiplyScalar(.70+.29*R(i*53+j*79)));
  for(const side of [-1,1])for(let n=0;n<6;n++){
   b('limestone',x+side*(W/2+.092),y-H/2+(n+.5)*H/6,.024,.197,H/6-.019,.252,ash.clone().multiplyScalar(.87+.24*R(i*77+n*97+side)));
  }
  p('limestone',[[x-W/2-.195,y+H/2],[x+W/2+.195,y+H/2],[x+W/2+.131,y+H/2+.198],[x-W/2-.130,y+H/2+.189]],-.08,.166,ash);
  b('limestone',x,y-H/2-.041,.097,W+.27,.111,.38,stone);
  for(const t0 of [-.31,.342])b('iron',x,y+t0,-.267,W-.20,.044,.049,bronze);
 }
 // A tall protected greenhouse runs behind the arch instead of nine repeated shutters.
 // Solid flanks are staggered in depth. The inserted wall volume still fits the old lot.
 const B=3.44,S=7.95,U=.86,z=.139;
 const hole=arch(0,half,B,S,U);
 shape(rect(-half-.338,f0,half+.382,top),[hole],'limestone',z-.538,z,ash.clone().lerp(pl,.32));
 const zones=[{l:-w/2,r:-half-.337,z:-.104,x:-w*.359,side:-1},{l:half+.381,r:w/2,z:-.040,x:w*.382,side:1}];
 const slitW=.556;
 for(const q of zones){
  const vents=[{b:4.41,s:5.58},{b:7.00,s:8.08}];
  shape(rect(q.l,f0,q.r,top),vents.map(v=>arch(q.x,slitW,v.b,v.s,.245)),'plaster',q.z-.434,q.z,pl.clone().lerp(ash,q.side<0?.15:.36));
  for(const v of vents){
   p('oak',arch(q.x,slitW,v.b,v.s,.245),q.z-.431,q.z-.384,dark);
   for(let k=0;k<7;k++){
    const yy=v.b+.088+(v.s-v.b-.11)*k/7;
    d.add('oak',new T.BoxGeometry(slitW*2-.066,.054,.133).rotateX(-.52).translate(q.x,yy,q.z-.174),oak.clone().multiplyScalar(.80+.26*R(k*127+q.side)),t,.016);
   }
   b('limestone',q.x,v.b-.051,q.z+.032,2*slitW+.31,.109,.244,ash);
  }
 }
 for(const s of [-1,1])for(let j=0;j<12;j++){
  const y=B+(j+.5)*(S-B)/12;
  b('limestone',s*(half+.112),y,z+.022,.249+(j%3)*.025,(S-B)/12-.018,.21,ash.clone().multiplyScalar(.86+.24*R(j*131+s)));
 }
 for(let i=0;i<21;i++){
  const a=(i+.022)*Math.PI/21,e=(i+.968)*Math.PI/21,m=.211+(i===10?.054:0);
  const at=(g,q)=>[(half+q)*Math.cos(g),S+(U+q)*Math.sin(g)];
  p('limestone',[at(a,0),at(a,m),at(e,m),at(e,0)],z-.082,z+.137,ash.clone().multiplyScalar(.84+.29*R(i*67)));
 }
 p('oak',hole,z-.520,z-.470,dark);
 const step=half*2/7,cross=5.62,sill=B+.07;let panes=0;
 for(let j=0;j<7;j++){
  const x=(j-3)*step;
  const crown=S+U*Math.sqrt(1-((Math.abs(x)+step*.46)/half)**2)-.064;
  for(const [i,[a,e]] of [[sill,cross-.038],[cross+.048,7.024],[7.106,crown]].entries()){
   b('glazedLoft',x,(a+e)/2,z-.273,step-.083,e-a,.039,glass.clone().lerp(ash,.04+.18*R(i*479+j*33)).multiplyScalar(.78+.30*R(i*81+j*73)));
   panes++;
  }
  if(j){const a=x-step*.5,y=S+U*Math.sqrt(1-(a/half)**2)-.047;b('oak',a,(sill+y)*.5,z-.188,.070,y-sill,.106,bronze);}
 }
 for(const y of [sill,cross,7.066])b('oak',0,y,z-.188,half*2-.049,.075,.111,bronze);
 b('limestone',0,B-.072,z+.026,half*2+.47,.145,.323,ash);
 for(const x of [-half*.759,-half*.387,half*.391,half*.749]){
  p('limestone',[[x-.117,B-.15],[x+.132,B-.151],[x+.092,B-.485],[x-.081,B-.469]],-.024,z+.097,stone);
 }
 b('limestone',0,f0-.019,.072,w-.027,.142,.276,ash);
 b('limestone',0,top-.014,.054,w-.015,.172,.258,ash);
 const upper=[-w*.264,0,w*.264],a=.69,ub=9.68,us=10.79;
 shape(rect(-w/2,top,w/2,h),upper.map(x=>arch(x,a,ub,us,.389)),'plaster',-.486,-.053,pl);
 for(const [j,x] of upper.entries()){
  const q=arch(x,a,ub,us,.389);
  p('glazedLoft',q,-.493,-.457,glass.clone().multiplyScalar(.62+j*.071));
  b('oak',x,(ub+us+.31)*.5,-.270,.070,us+.31-ub,.105,bronze);
  b('oak',x,ub+.57,-.268,2*a-.017,.073,.086,bronze);
  b('limestone',x,ub-.048,.008,2*a+.27,.107,.211,ash);
 }
 d.add('tile',surf([-w*.49,h-.272,.032,w*.49,h-.261,.032,-w*.49,h-.441,.257,w*.49,h-.436,.257],[0,2,1,1,2,3]),bronze,t,.019);
 return {lot:41,face:'east',originalDoorRects:doors,clayRoofRetained:true,originalCollision:true,masonryCourses:courses,glazingPanes:panes,upperLunettes:3,ventBanks:4,maxProjection:.33};
}
