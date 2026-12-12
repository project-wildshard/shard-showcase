import {frameFlintStairProjection} from './northwest-projecting-rooms.mjs';
import * as T from 'three';
const C=x=>new T.Color(x),V=p=>new T.Vector2(...p);
const R=i=>{const x=Math.sin(i*39.89+.177)*41377.9;return x-Math.floor(x);};
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const arch=(x,r,b,s,u)=>[[x-r,b],[x+r,b],[x+r,s],...Array.from({length:20},(_,i)=>{const a=(i+1)*Math.PI/20;return [x+r*Math.cos(a),s+u*Math.sin(a)];})];
export function rebuildFlintStair({d,t,w,h,prism,surf,floorY,project=false}){
 const lime=C('#a4a798'),ash=C('#999783'),stone=C('#787d71'),oak=C('#555348'),bronze=C('#4f584d'),glaze=C('#627068'),dim=C('#343c35');
 const put=(m,q,back,face,c)=>d.add(m,prism(q,back,face),c,t,.016);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const clad=(m,l,r,b,h,z,holes,c)=>{
  const shape=new T.Shape(rect(l,b,r,h).map(V));for(const p of holes)shape.holes.push(new T.Path(p.map(V)));
  d.add(m,new T.ExtrudeGeometry(shape,{depth:.385,bevelEnabled:false}).translate(0,0,z-.385),c,t,.018);
 };
 const lower=[
  {x:0,b:.045,w:1.48,h:2.44,door:true},
  {x:-w*.29,b:1.24,w:1.13,h:1.22},{x:w*.29,b:1.42,w:1.13,h:1.22}
 ];
 const cuts=lower.map(o=>rect(o.x-o.w/2,o.b,o.x+o.w/2,o.b+o.h)),m=3.227;
 clad('plaster',-w/2,w/2,0,m,-.029,cuts,stone.clone().lerp(lime,.39));
 let flags=0;
 for(let row=0;row<12;row++)for(let x=-w*.5+.015+(row%2)*.19,j=0;x<w*.5-.072;j++){
  const a=.261,y=.019+row*a,x1=Math.min(w*.5-.014,x+.31+.469*R(j*97+row*879));if(x1-x<.075)break;
  if(!lower.some(q=>x1>q.x-q.w/2-.119&&x<q.x+q.w/2+.119&&y+a>q.b-.047&&y<q.b+q.h+.085)){
   const k=.023+.028*R(j*45+row*99);
   put('limestone',[[x+k,y+.019],[x1-k,y+.010],[x1,y+.070],[x1-.014,y+a-.023],[x+k,y+a-.015],[x,y+.084]],-.033,.043+.022*R(j*71+row*461),
    stone.clone().lerp(ash,.16+.44*R(row*151+j*27)).multiplyScalar(.88+.22*R(j*331+row)));
   flags++;
  }
  x=x1+.013;
 }
 for(const [i,q] of lower.entries()){
  const {x,b,w,h,door}=q;
  box(door?'oak':'glazedLoft',x,b+h/2,-.361,w+.037,h+.044,.056,door?dim:glaze.clone().multiplyScalar(.66));
  for(const j of [-1,1])for(let n=0;n<6;n++){
   box('limestone',x+j*(w*.5+.066),b+(n+.5)*h/6,.035,.152,h/6-.012,.221,ash.clone().lerp(stone,.21+.27*R(i*7+j+n*67)));
  }
  put('limestone',[[x-w/2-.176,b+h],[x+w/2+.176,b+h],[x+w/2+.106,b+h+.175],[x-w/2-.108,b+h+.194]],-.068,.142,ash);
  box('limestone',x,b-.034,.049,w+.235,.082,.24,ash);
  if(door){
   for(let i=0;i<13;i++)box('oak',x+(i-6)*w/13,b+h/2,-.291,w/13-.014,h-.032,.055,oak.clone().multiplyScalar(.77+.25*R(i*83)));
   for(const y of [.62,1.66])box('iron',x,b+y,-.252,w-.127,.053,.046,bronze);
  }else{
   box('oak',x,b+h*.53,-.208,w-.014,.077,.097,oak);
   box('oak',x,b+h*.51,-.207,.059,h-.024,.082,oak);
  }
 }
 const left=-w*.5,right=w*.5,cA=-w*.288,cB=w*.204,towerL=w*.008,towerR=w*.400;
 const rooms=[[4.02,5.14],[6.81,7.95],[9.32,10.47]];
 const land=[{b:3.90,s:5.35,r:.799,u:.362},{b:6.47,s:7.89,r:.884,u:.422},{b:9.24,s:10.53,r:.706,u:.348}];
 clad('plaster',left,towerL,m,h,-.102,rooms.map(([b,h])=>rect(cA-.67,b,cA+.67,h)),lime.clone().lerp(ash,.23));
 const advance=project?.39:0;
 const stairT=t.clone().multiply(new T.Matrix4().makeTranslation(0,0,advance));
 const bayPut=advance?(m,pts,a,b,c)=>d.add(m,prism(pts,a,b),c,stairT,.016):put;
 const bayBox=advance?(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,stairT):box;
 if(project){
  const rim=new T.Shape(rect(towerL,m,towerR,h).map(V));
  for(const q of land)rim.holes.push(new T.Path(arch(cB,q.r,q.b,q.s,q.u).map(V)));
  d.add('limestone',new T.ExtrudeGeometry(rim,{depth:.385,bevelEnabled:false}).translate(0,0,.139-.385),ash.clone().lerp(lime,.36),stairT,.018);
 }else clad('limestone',towerL,towerR,m,h,.139,land.map(q=>arch(cB,q.r,q.b,q.s,q.u)),ash.clone().lerp(lime,.36));
 clad('plaster',towerR,right,m,h,-.076,[],lime.clone().lerp(ash,.12));
 const seams=[m+.009,m+2.695,m+5.318,h-.213];
 for(const [i,y] of seams.entries()){
  box('limestone',(left+towerL)*.5,y,-.035,towerL-left+.04,.124,.239,ash);
  bayBox('limestone',(towerL+towerR)*.5,y,.155,towerR-towerL+.034,.145,.215,ash.clone().lerp(stone,.22));
  box('limestone',(towerR+right)*.5,y,-.010,right-towerR+.014,.124,.197,ash);
  if(i<3)for(const x of [towerL+.015,towerR-.015]){
   const q=[[x-.131,y+.09],[x+.139,y+.085],[x+.091,y+.273],[x-.103,y+.301]];
   bayPut('limestone',q,-.073,.228,stone);
  }
 }
 for(const [i,[low,top]] of rooms.entries()){
  const dy=top-low;
  box('glazedLoft',cA,low+dy*.5,-.434,1.375,dy+.029,.06,glaze.clone().multiplyScalar(.68+i*.046));
  box('oak',cA,low+dy*.51,-.318,1.32,.062,.084,oak);
  box('oak',cA,low+dy*.51,-.319,.06,dy,.094,oak);
  box('limestone',cA,low-.053,-.066,1.62,.106,.254,ash);
 }
 let panes=0;
 for(const [j,{r,b,s,u}] of land.entries()){
  const outer=arch(cB,r,b,s,u);
  bayPut('oak',outer,-.258,-.198,dim);
  for(let i=0;i<17;i++){
   const a=(i+.013)*Math.PI/17,d=(i+.962)*Math.PI/17,k=.152+(i===8?.04:0),p=(q,e)=>[cB+(r+e)*Math.cos(q),s+(u+e)*Math.sin(q)];
   bayPut('limestone',[p(a,0),p(a,k),p(d,k),p(d,0)],.063,.257,ash.clone().multiplyScalar(.86+.23*R(i*37+j*113)));
  }
  for(const q of [-1,1])for(let k=0;k<5;k++){
   const dy=(s-b)/5;
   bayBox('limestone',cB+q*(r+.071),b+(k+.5)*dy,.146,.156,dy-.015,.191,ash.clone().lerp(stone,.17+.27*R(q+k*627+j*37)));
  }
  const st=r*2/3;
  for(let i=0;i<3;i++){
   const x=cB+(i-1)*st;
   for(let q=0;q<2;q++){
    bayBox('glazedLoft',x,b+(s-b)*(.274+.443*q),-.106,st-.049,(s-b)*.411,.048,glaze.clone().lerp(ash,.09+.22*R(j*61+i*83+q)));
    panes++;
   }
   if(i)bayBox('oak',x-st/2,(b+s)*.5,-.039,.072,s-b+.046,.076,bronze);
  }
  bayBox('oak',cB,(b+s)*.5,-.034,2*r-.04,.054,.071,bronze);
  bayBox('limestone',cB,b-.056,.121,2*r+.273,.123,.294,ash);
 }
 const projection=project?frameFlintStairProjection(d,t,{left:towerL,right:towerR,low:m,high:h,depth:advance}):null;
 let contact=0;
 for(let i=0;i<26;i++){
  const l=-w*.5+.018+i*(w-.036)/26,r=l+(w-.036)/26;
  const coords=[[l+.008,.065],[r-.007,.065],[l+.008,.337],[r-.006,.361]];
  const a=coords.map(([x,z])=>new T.Vector3(x,0,z).applyMatrix4(t)),ys=a.map(q=>floorY(q.x,q.z));
  if(ys.some(y=>y===null||y<-.06||y>.225)||Math.max(...ys)-Math.min(...ys)>.038)continue;
  d.add('road',surf(a.flatMap((q,i)=>[q.x,ys[i]+.031,q.z]),[0,2,1,1,2,3]),ash.clone().lerp(stone,.25+.24*R(i*19)),null,.021);contact++;
 }
 if(contact<16)throw Error('Flint base landing does not fit the source lane '+contact);
 return {face:'south',...(projection?{stairProjection:projection}:{}),oldDoor:[0,.045,1.48,2.44],lowerOpenings:3,stairApertures:3,glassPanes:panes,flintCourses:flags,groundedContact:contact,nominalGroundLift:.031,preservedCollision:true};
}
