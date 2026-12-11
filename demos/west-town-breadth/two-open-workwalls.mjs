import {buildMarketWeaversCorner} from './market-weavers-corner.mjs';
import * as T from 'three';

const C=c=>new T.Color(c);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const vec=paths=>paths.map(q=>new T.Vector2(...q));
const rand=i=>{const u=Math.sin(1.73+i*63.79)*43758.5453;return u-Math.floor(u);};
const arc=(p,a,extra=0)=>[p.x+(p.r+extra)*Math.cos(a),p.spring+(p.rise+extra)*Math.sin(a)];
const opening=p=>[[p.x-p.r,p.sill],[p.x+p.r,p.sill],...Array.from({length:25},(_,j)=>arc(p,j*Math.PI/24))];

export function buildTwoOpenWorkwalls({d,t,s,w,h,face,frontWall,prism,surf=null,splitAt=null}) {
 if(!((s.id===23&&face==='north')||(s.id===34&&face==='south'))||h!==9||w<13||w>13.25)throw Error('Open workwall donor moved');
 const cloth=s.id===23, split=splitAt??3.42, lime=C(cloth?'#b0a48a':'#aaa592'),
  stone=C(cloth?'#978b73':'#a29d89'),ash=C('#837964'),oak=C(cloth?'#4f4639':'#534b3d'),shadow=C('#36392e');
 const box=(m,x,y,z,w,h,l,c)=>d.box(m,w,h,l,x,y,z,c,t);
 const P=(m,poly,a,b,c,i)=>d.add(m,prism(poly,a,b),c,t,.018,i);
 const beam=(a,b,w,h,c)=>d.bar('oak',a,b,w,h,c,t);
 // Preserve the old 1.8 m centre entry shape and both jambs of the street floor.
 if(splitAt===null)frontWall(d,w,split,t,{...s,sets:[]},{doors:true,back:cloth,foundation:cloth?(_d,_t,_w,doorR)=>{
  const door=[[-doorR,.048],[-doorR,1.74],...Array.from({length:32},(_,i)=>{
   const a=Math.PI*(1-(i+1)/32);return [doorR*Math.cos(a),1.74+doorR*Math.sin(a)];
  }),[doorR,.048]];
  buildMarketWeaversCorner({d,t,w,side:face,holes:[door],prism,surf,lowerOnly:true});
 }:null});
 const holes=cloth?[rect(-4.46,4.36,4.46,6.53),rect(-1.27,7.41,1.27,8.61)]:
  [{x:-3.15,r:1.43,sill:4.30,spring:6.60,rise:.80},{x:2.66,r:1.67,sill:4.30,spring:6.54,rise:.91}].map(opening);
 const outline=new T.Shape(vec(rect(-w/2,split,w/2,h)));
 for(const q of holes)outline.holes.push(new T.Path(vec(q)));
 d.add(cloth?'plaster':'limestone',new T.ExtrudeGeometry(outline,{depth:.401,bevelEnabled:false}).translate(0,0,-.401),lime,t,.026,451);
 for(const [i,q] of holes.entries())P('plaster',q,-.695,-.662,shadow.clone().multiplyScalar(.81+.07*i),78+i);
 if(cloth){
  // The raking central head and braces frame one wide drying room instead
  // of pasting a row of little windows onto a nine-metre wall.
  const rot=Array.from({length:7},(_,i)=>(i-3)*1.31);
  for(const [i,x] of rot.entries()){
   const ci=oak.clone().multiplyScalar(.82+.32*rand(i+271));
   box('oak',x,5.45,-.06,.173,2.20,.24,ci);
   if(i===0||i===6)continue;
   for(const [j,y] of [4.62,5.25,5.86].entries())
    box('glazedLoft',x+.56,y,-.395,1.105,.53,.045,C('#768075').multiplyScalar(.61+.29*rand(i*97+j)));
  }
  for(const y of [4.37,4.93,5.54,6.21,6.53])box('oak',0,y,.031,9.14,y===6.53?.23:.136,.27,oak);
  for(const side of [-1,1]){
   const x=side*4.65;
   beam([x,4.35,.115],[x,7.01,.115],.31,.236,oak);
   beam([x,4.66,.128],[x-side*1.23,6.51,.128],.17,.177,oak);
   beam([x,3.66,.128],[x-side*.65,4.40,.24],.18,.19,oak);
   P('limestone',[[x-.22,split],[x+.22,split],[x+.18,split+.22],[x-.18,split+.22]],-.02,.234,stone,27+side);
  }
  for(let i=0;i<11;i++)box('oak',(i-5)*.203,7.99,-.19,.089,1.18,.166,oak.clone().multiplyScalar(.74+.25*rand(i+267)));
  box('oak',0,8.69,.116,2.94,.182,.38,oak);
 }else{
  // Paired recessed air inlets above the pump room; separate arch pieces
  // and a real set-back cross frame, not drawn semicircles.
  for(const [i,p] of [{x:-3.15,r:1.43,sill:4.30,spring:6.60,rise:.80},{x:2.66,r:1.67,sill:4.30,spring:6.54,rise:.91}].entries()){
   const x=p.x;
   for(let j=0;j<19;j++){
    const a=(j+.025)*Math.PI/19,b=(j+.975)*Math.PI/19,e=.176+.032*rand(j+i*87);
    P('limestone',[arc(p,a,-.01),arc(p,a,e),arc(p,b,e),arc(p,b,-.01)],-.25,.133+.022*rand(j+i*17),stone.clone().multiplyScalar(.77+.27*rand(i*421+j)),151+i*57+j);
   }
   for(const side of [-1,1])for(let j=0;j<8;j++){
    const u=x+side*(p.r+.083),alt=(p.spring-p.sill)/8,y=p.sill+j*alt;
    P('limestone',rect(u-.089,y+.011,u+.09,y+alt-.012),-.25,.151+.014*rand(j+91),stone.clone().multiplyScalar(.80+.24*rand(j*i*17+side)),700+i*23+j);
   }
   for(let j=0;j<6;j++){
    const u=x+(j-2.5)*p.r*.321,v=p.spring+p.rise*Math.sqrt(Math.max(0,1-((u-x)/p.r)**2));
    box('oak',u,(p.sill+v)/2,-.241,.108,v-p.sill,.151,oak);
   }
   for(const y of [4.65,5.23,5.88,6.44])box('oak',x,y,-.22,p.r*1.91,.101,.16,oak);
   box('limestone',x,4.245,.083,p.r*2+.36,.149,.46,stone);
  }
  for(const side of [-1,1]){
   const x=side*(w*.5-.49);
   P('limestone',[[x-.315,split],[x+.315,split],[x+.178,8.64],[x-.177,8.64]],-.025,.185,ash,313+side);
   for(let i=0;i<12;i++){
    const y=split+i*.421,u=.31-i*.011;
    P('limestone',rect(x-u,y+.01,x+u,y+.402),.177,.235+.030*rand(i+side),stone.clone().multiplyScalar(.75+.29*rand(i*11+side)),415+i+side*31);
   }
  }
  box('limestone',0,8.64,.039,w-.054,.158,.23,stone);
 }
 return {id:s.id,face,apertures:holes.length,primarySpan:cloth?8.92:6.2,realRevealDepth:.662,centreDoorPreserved:true,roofPreserved:true};
}
