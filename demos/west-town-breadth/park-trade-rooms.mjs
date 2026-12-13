import {fitExchangeRecordsWindows,recordsCuts} from './exchange-records-water-apron.mjs';
import * as T from 'three';
const C=x=>new T.Color(x),V=p=>new T.Vector2(...p),L=T.MathUtils.lerp;
const rnd=k=>{const r=Math.sin(k*63.843+1.06)*43142.92;return r-Math.floor(r);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const shape=(u,r,b,s,h,n=28)=>[[u-r,b],[u+r,b],...Array.from({length:n+1},(_,i)=>{
 const a=i*Math.PI/n;return [u+r*Math.cos(a),s+h*Math.sin(a)];
})];
const profile=(u,r,s,h,n,a)=>[u+(r+n)*Math.cos(a),s+(h+n*.73)*Math.sin(a)];
function ink(d,t,prism,surf,n){
 const unit=c=>c.clone().multiplyScalar(.82+.29*rnd(n++));
 const p=(m,g,a,b,c)=>d.add(m,prism(g,a,b),unit(c),t,.015,n++);
 const b=(m,x,y,z,w,h,k,c)=>p(m,rect(x-w/2,y-h/2,x+w/2,y+h/2),z-k/2,z+k/2,c);
 const geom=(m,g,c)=>d.add(m,g,unit(c),t,.020,n++);
 const q=(m,a,b,c,e,tone)=>geom(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3]),tone);
 return {p,b,q,geom,skip:k=>{n+=k;}};
}
const dyed={start:2.76,end:5.47,base:.92,crown:2.66};
export const dyeParcelWindow=rect(dyed.start,dyed.base,dyed.end,dyed.crown);

// A cut window, recessed cloth rails and side panels. Finished eye-level
// frontage extends past the tiny diagonal inset without widening it.
export function buildDyeParcelWindow({d,t,prism,surf}){
 const {p,b,q,geom}=ink(d,t,prism,surf,28907);
 const {start:a,end:e,base:y,crown:h}=dyed,c=(a+e)*.5,w=e-a;
 const wood=C('#594335'),stone=C('#9c896d'),ash=C('#736956'),dark=C('#353a33');
 p('oak',dyeParcelWindow,-.462,-.435,dark);
 for(const s of [-1,1]){
  const x=s<0?a:e;
  b('oak',x,(y+h)*.5,-.097,.15,h-y+.086,.43,wood);
  for(let j=0;j<4;j++)b('limestone',x+s*.129,y+.23+j*.414,-.012,.190,.366,.213,stone);
 }
 b('limestone',c,y-.073,-.02,w+.35,.178,.60,ash);
 b('oak',c,h+.043,.047,w+.36,.216,.30,wood.clone().lerp(stone,.23));
 b('oak',c,h-.17,-.289,w-.20,.059,.064,wood);
 const cloths=['#a36a4f','#638676','#ac9a6d','#847870'];
 for(let j=0;j<4;j++){
  const x=a+(j+.55)*w*.232,m=.41+.08*rnd(j*71+4),v=[];
  const hi=h-.109,lo=y+.29+.22*rnd(j*321+53);
  for(let k=0;k<=14;k++){
   const u=k/14-.50;
   v.push([x+m*u,lo+.032*Math.cos(8*u+j),-.251+.057*Math.cos(k*.88+j)],
    [x+m*u*.955,hi,-.277+.040*Math.cos(k*.88+j+.55)]);
  }
  for(let k=0;k<14;k++)q('linen',v[k*2],v[k*2+2],v[k*2+3],v[k*2+1],C(cloths[j]));
 }
 // Low brush jars sit on the sill, with the street outside still clear.
 for(let i=0;i<3;i++){
  const r=.079+.032*rnd(i*327),h=.158+i*.033;
  geom('tile',new T.LatheGeometry([[r*.69,0],[r,.026],[r*1.06,h*.52],[r*.71,h-.02],[r*.78,h],[r*.61,h]].map(V),18)
   .translate(a+.26+i*.235,y+.017,.092-.028*i),C(['#ab8970','#7e7358','#586558'][i]));
 }
 return {type:'recessed dye sample window',openingWidth:w,wallDepth:.46,maxProjection:.28,collisionChanged:false};
}

// One broad low Exchange arch replaces the small blind central arch.
// Different spring and backing planes make the Exchange read as a public
// weighing room; no outward posts and no new gameplay interaction.
export function buildExchangeWeighRoom({d,t,w,h,s,prism,surf,exchangeRecords=false}){
 if(s.id!==33||Math.abs(w-10.2)>.01||h!==7.5)throw Error('Unexpected Exchange envelope');
 const {p,b,q,geom,skip}=ink(d,t,prism,surf,33007);
 const stone=C('#9b9479'),foot=C('#77775e'),wood=C('#584d3e'),bronze=C('#8f7351'),iron=C('#454943');
 const A={u:.04,r:2.58,b:.285,s:2.53,h:1.18},
  windows=[-w*.305,0,w*.305].map(u=>({u,r:.46,b:4.16,s:5.11,h:.46}));
 const outline=new T.Shape(rect(-w/2,0,w/2,h).map(V));
 for(const a of [A,...(exchangeRecords?[]:windows)])outline.holes.push(new T.Path(shape(a.u,a.r,a.b,a.s,a.h).map(V)));
 if(exchangeRecords)for(const p of recordsCuts)outline.holes.push(new T.Path(p.map(V)));
 geom('plaster',new T.ExtrudeGeometry(outline,{depth:.41,bevelEnabled:false}).translate(0,0,-.424),C(s.wall));
 for(const [i,a] of [A,...(exchangeRecords?[]:windows)].entries()){
  if(i)p('glass',shape(a.u,a.r,a.b,a.s,a.h),-.456,-.421,C('#303a34'));
  else {
   // Overscan the backing behind the soffit so oblique or upward
   // gameplay cameras never see daylight through the seat.
   p('oak',rect(a.u-a.r-.18,a.b-.015,a.u+a.r+.18,a.s+a.h+.28),-1.48,-1.43,C('#51473a'));
   for(let j=0;j<16;j++){
    const x=a.u+a.r*(j-7.5)/8;
    b('oak',x,1.98,-1.41,.294,3.42,.039,C('#665743'));
   }
  }
  for(let j=0,k=i?12:23;j<k;j++){
   const l=(j+.045)*Math.PI/k,r=(j+.955)*Math.PI/k,th=(i?.18:.28)+(j===Math.floor(k/2)?.065:.044*rnd(i*97+j*173));
   const edge=(a0,n)=>profile(a.u,a.r,a.s,a.h,n,a0);
   p('limestone',[edge(l,0),edge(l,th),edge(r,th),edge(r,0)],-.17,i?.102:.18,stone);
   if(!i){
    const left=edge(j*Math.PI/k,0),right=edge((j+1)*Math.PI/k,0);
    q('limestone',[...right,-.401],[...right,-1.435],[...left,-1.435],[...left,-.401],stone.clone().lerp(foot,.46));
   }
  }
  for(const side of [-1,1])for(let j=0,k=i?4:8;j<k;j++){
   const lo=L(a.b,a.s,j/k)+.008,hi=L(a.b,a.s,(j+1)/k)-.009,x=a.u+side*a.r;
   p('limestone',rect(side===1?x:x-(i?.18:.29),lo,side===1?x+(i?.18:.29):x,hi),i?-.14:-.983,i?.108:.185,stone);
  }
  if(i){
   b('limestone',a.u,a.b-.067,-.008,a.r*2+.36,.156,.43,foot);
   b('oak',a.u,a.b+.64,-.28,.060,1.22,.08,wood);
  }
 }
 if(exchangeRecords)skip(3*(1+12+8+2)*2);
 for(let j=0;j<5;j++){
  const y=.02+j*.205;
  for(const [lo,hi] of y>=A.b-.18?[[-w/2+.025,A.u-A.r-.28],[A.u+A.r+.28,w/2-.025]]:[[-w/2+.025,w/2-.025]]){
   for(let x=lo,k=0;x<hi-.10;k++){
    const z=Math.min(hi,x+.44+.43*rnd(j*33+k*83+lo));
    if(z-x>.117)p('limestone',[[x+.03,y+.009],[z-.022,y+.013],[z,y+.066],[z-.039,y+.18],[x+.031,y+.19],[x,y+.083]],-.05,.054+.038*rnd(x*983),foot);
    x=z+.015;
   }
  }
 }
 p('limestone',[[-2.75,.145],[2.83,.146],[2.74,.281],[-2.67,.281]],-1.46,.21,stone);
 b('oak',.06,1.14,-.882,4.18,.151,.67,wood);
 for(const x of [-1.74,1.79]){
  b('oak',x,.711,-.896,.224,.76,.28,wood);
  d.bar('oak',[x,.47,-.98],[x*.81,1.066,-.77],.107,.11,wood,t);
 }
 function axial(x,y,z,rail){
  geom('iron',new T.CylinderGeometry(.045,.070,rail,14).translate(x,y+rail/2,z),bronze);
 }
 axial(.39,1.218,-.766,.779);
 const Y=1.96,Z=-.766;
 d.bar('iron',[-.42,Y+.092,Z],[1.2,Y-.059,Z],.068,.05,bronze,t);
 for(const [x,y] of [[-.4,Y+.089],[1.19,Y-.06]]){
  for(let j=0;j<3;j++){
   const a=j*Math.PI*2/3;
   d.bar('iron',[x,y,Z],[x+.248*Math.cos(a),y-.466,Z+.248*Math.sin(a)],.019,.019,iron,t);
  }
  geom('iron',new T.LatheGeometry([[.024,-.027],[.132,-.02],[.274,.013],[.299,.048],[.255,.035],[.108,.005]].map(V),24).translate(x,y-.466,Z),bronze);
 }
 b('limestone',0,h-.139,.013,w-.023,.176,.272,stone);
 const records=exchangeRecords?fitExchangeRecordsWindows({d,t,prism,surf,w,h}):null;
 return {lot:33,face:'west',...(records?{records}:{}),archWidth:A.r*2,openDepth:1.43,upperLights:windows.length,noPassage:true,collisionChanged:false,maxProjection:.22};
}
