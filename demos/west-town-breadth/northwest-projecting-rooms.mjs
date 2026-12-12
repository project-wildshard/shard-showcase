import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

// Project the occupied storeys, not just decorative frames. Preserve the
// original lower apertures and roof ring, and tie both ends back into the
// building envelope with full cheeks, a soffit and a sloping weather cap.
export function northwestUpperPlan(id,w,h){
 if(id!==10&&id!==11)throw Error('Unknown northwest room lot');
 const timber=id===10,low=timber?3.25:3.38,high=h-(timber?.71:.76);
 return {id,timber,low,high,depth:timber?.48:.28,w,h};
}
const R=s=>{const a=Math.sin(s*86.76+.14)*53713.382;return a-Math.floor(a);};
const col=(x,s=0)=>new T.Color(x).multiplyScalar(.92+.14*R(s));
export function crownNorthwestRoom(d,t,p){
 const {id,timber,depth,low,high,w,h}=p;
 const fill=timber?'#76614a':'#817f70',shade=timber?'#4e4134':'#676b61',cap=timber?'#665a48':'#616a62';
 const m=timber?'oak':'limestone';
 const box=(material,x,y,z,a,b,c,color)=>d.box(material,a,b,c,x,y,z,color,t);
 const quad=(material,a,b,c,e,color,seed)=>d.add(material,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6],[0,0,w,0,w,1,0,1,0,0,w,0,w,1,0,1]),col(color,seed),t,.021);
 const L=-w*.5,Rt=w*.5;
 for(const [i,x] of [L,Rt].entries()){
  for(let j=0,n=timber?19:25;j<n;j++){
   const a=low+(high-low)*j/n,b=low+(high-low)*(j+1)/n;
   quad(m,[x,a,-.049],[x,a,depth],[x,b,depth],[x,b,-.049],fill,id+i*29+j*17);
  }
 }
 quad(m,[L,low,-.05],[Rt,low,-.05],[Rt,low,depth],[L,low,depth],shade,29);
 const capStart=high+(timber?.36:.26);
 for(let j=0,n=timber?25:23;j<n;j++){
  const a=L+w*j/n,b=L+w*(j+1)/n;
  quad('tile',[a,capStart,-.035],[b,capStart,-.035],[b,high+.051,depth+.076],[a,high+.051,depth+.076],cap,131+j*55);
  if(j%2===0)d.bar(m,[a,capStart,-.035],[a,high+.051,depth+.076],.024,.029,col(cap,j),t);
 }
 box(m,0,high+.002,depth+.038,w+.047,.102,.123,col(fill,43));
 box(m,0,low+.046,depth-.019,w+.044,.138,.166,col(shade,56));
 const posts=timber?[-.42,-.223,0,.225,.421]:[-.448,-.287,-.076,.142,.418];
 for(const [i,u] of posts.entries()){
  const x=u*w,b=low-(timber?.26:.39),a=timber?.128:.204;
  for(let j=0,n=timber?1:4;j<n;j++){
   const y=b+(low-b)*j/n,Y=b+(low-b)*(j+1)/n;
   const reach=.024+(depth+.05)*Math.pow((j+1)/n,1.17);
   const poly=[[x-a*.52,y+.012],[x+a*.52,y+.012],[x+a*.70,Y],[x-a*.70,Y]];
   d.add(m,prism(poly,-.049,reach),col(fill,i*89+j),t,.023);
  }
  if(timber){
   d.bar(m,[x,low-.252,-.021],[x,low+.042,depth-.028],.133,.137,col(shade,i),t);
  }
 }
 return {lot:id,projection:depth,lowerRoomSupport:low,highestCap:capStart,originalRoof:h,corbels:posts.length};
}

// Unlike the broad shallow timber room, the stair bay is a narrow stone
// vertical with a closed cornice returned into the adjoining flint wall.
export function frameFlintStairProjection(d,t,{left,right,low,high,depth}){
 const cold='#929482',base='#797e70',aged='#8b8e7e',mid=(left+right)/2;
 const put=(p,a,b,c,k)=>d.add('limestone',prism(p,a,b),col(c,k),t,.026);
 const q=(m,a,b,c,e,color,k)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),col(color,k),t,.024);
 const step=.29;
 for(const [i,x] of [left,right].entries()){
  for(let j=0;low+j*step<high;j++){
   const a=low+j*step,b=Math.min(high,a+step);
   q('limestone',[x,a,-.13],[x,a,depth+.149],[x,b,depth+.149],[x,b,-.13],base,i*991+j);
   const u=(j%2?.14:.30)*(i===0?-1:1);
   put([[x,a+.014],[x+u,a+.018],[x+u*.91,b-.013],[x,b-.009]],-.141,.045,j%3?cold:aged,j*83+i);
  }
 }
 for(let j=0;j<5;j++){
  const a=low-.31+.062*j,b=a+.072,spread=.16-.026*j,reach=.158+depth*(j+1)/5;
  put([[left+spread,a],[right-spread,a],[right-spread*.39,b],[left+spread*.39,b]],-.116,reach,cold,129+j);
 }
 for(const [i,x] of [left+.23,mid,right-.23].entries()){
  put([[x-.10,low-.54],[x+.12,low-.54],[x+.19,low-.026],[x-.19,low-.026]],-.127,depth+.07,base,321+i*47);
 }
 for(let i=0;i<3;i++){
  d.box('limestone',right-left+.09,.085,.14+i*.102,mid,high-.29+.082*i,depth*.55+.054,col(cold,51+i),t);
 }
 return {projection:depth,minimumY:low-.54,roofCovered:true,returnWidth:right-left};
}
