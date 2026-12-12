import {buildDyeParcelWindow,dyeParcelWindow} from './park-trade-rooms.mjs';
import {dryingLoftCut,dryingLoftNorth} from './park-workshop-returns.mjs';
import * as T from 'three';
const C=x=>new T.Color(x);
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const noise=k=>{const v=Math.sin(k*47.13+.7)*43758.54;return v-Math.floor(v);};
export function parkNorthWorkroom({d,t,w,h,s,frontWall,prism,surf,shop=null,foundation=null,lowerBay=null,dryingLoft=false,dyeParcelWindowOn=false}){
 const weave=s.id===28;
 if(!weave&&s.id!==30||Math.abs(w-(weave?12.2:14.2))>.001)throw Error('Unsupported Park Lane north elevation');
 const specs=weave?[]:[{x:-.49,b:5.98,a:.74,y:7.00,r:.43},{x:1.78,b:5.98,a:.91,y:7.13,r:.44},{x:4.18,b:5.98,a:.89,y:7.00,r:.43}];
 const edge=(q,t,d=0)=>[q.x+(q.a+d)*Math.cos(t),q.y+(q.r+d)*Math.sin(t)];
 const profile=q=>[[q.x-q.a,q.b],[q.x+q.a,q.b],...Array.from({length:25},(_,i)=>edge(q,Math.PI*i/24))];
 const cuts=weave?[rect(-2.36,3.38,2.36,5.11)]:specs.map(profile);
 const sets=s.sets.filter(y=>Math.abs(y-(weave?4.12:6.66))>.01);
 const openings=cuts.concat(lowerBay?.cuts??[],weave&&dyeParcelWindowOn?[dyeParcelWindow]:[]);
 if(dryingLoft){
  const reserveFoundation=foundation?(q,...args)=>foundation(q,...args,false):null;
  const source={doors:true,back:weave,shop,serviceFace:{cuts:openings},foundation:reserveFoundation};
  d.preserveShading(q=>frontWall(q,w,h,t,{...s,sets},source),
   ()=>frontWall(d,w,h,t,{...s,sets:sets.filter(y=>Math.abs(y-9.12)>.01)},
    {...source,foundation,serviceFace:{cuts:openings.concat([dryingLoftCut])}}));
 }else frontWall(d,w,h,t,{...s,sets},{doors:true,back:weave,shop,serviceFace:{cuts:openings},foundation});
 const loft=dryingLoft?d.preserveShading(()=>{},()=>dryingLoftNorth({d,t,prism,surf})):null;
 const stone=C(weave?'#a79b79':'#a69c80'),oak=C(weave?'#524532':'#474a38'),
   shade=C('#292b23'),glass=C(weave?'#667367':'#636c62');
 const p=(m,v,a,b,c,i)=>d.add(m,prism(v,a,b),c,t,.019,i);
 const b=(m,x,y,z,L,H,D,c,i)=>p(m,rect(x-L/2,y-H/2,x+L/2,y+H/2),z-D/2,z+D/2,c,i);
 const quad=(m,a,b,c,e,color,i)=>d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3,0,2,1,0,3,2]),color,t,.019,i);
 if(weave){
  // This is a shallow, closed weaving loft set into the cut; the roof
  // drops toward the lane with canted cheeks and a supported underside.
  const outline=[[-2.50,-.018],[-1.84,.244],[1.83,.244],[2.50,-.018]];
  const low=3.32,head=5.15;
  p('oak',cuts[0],-.384,-.33,shade,812);
  for(let j=0;j<3;j++){
   const a=outline[j],e=outline[j+1],k=(u,y,off=0)=>[T.MathUtils.lerp(a[0],e[0],u),y,T.MathUtils.lerp(a[1],e[1],u)+off];
   for(const [lo,hi] of [[low,low+.22],[4.77,head]])quad('oak',k(0,lo),k(1,lo),k(1,hi),k(0,hi),oak.clone().multiplyScalar(.94+j*.075),101+j);
   const n=j===1?7:1;
   for(let i=0;i<n;i++){
    const a=(i+.045)/n,e=(i+.954)/n,tone=glass.clone().multiplyScalar(.65+.39*noise(i+j*59));
    quad('glass',k(a,3.55),k(e,3.55),k(e,4.77),k(a,4.77),tone,322+j*19+i);
    d.bar('oak',k(a,3.46,.03),k(a,4.84,.03),.058,.068,oak,t);
   }
   d.bar('oak',k(0,4.19,.03),k(1,4.19,.03),.064,.063,oak,t);
   const az=a[1]+.07,ez=e[1]+.07;
   quad('tile',[a[0]-.025,5.157,az],[e[0]+.025,5.157,ez],[e[0]+.025,5.45,-.145],[a[0]-.025,5.45,-.145],C('#6c614f'),251+j);
   quad('oak',[a[0],low,a[1]],[e[0],low,e[1]],[e[0],3.23,-.126],[a[0],3.23,-.126],oak,711+j);
  }
  for(const x of [-1.82,-.61,.60,1.82]){
   p('oak',[[x-.087,2.82],[x+.085,2.82],[x+.095,3.42],[x-.091,3.42]],-.036,.074,oak,x*19);
   d.bar('oak',[x,2.86,.045],[x,3.34,.224],.142,.123,oak,t);
  }
  return {id:s.id,face:'north',newForm:'canted timber weaving loft',replacedRow:4.12,centerDoorKept:true,originalUpperRowKept:sets,...(dyeParcelWindowOn?{parcelWindow:buildDyeParcelWindow({d,t,prism,surf})}:{}),projectionMax:.35,collisionChanged:false};
 }
 // The adjacent workshop gets a masonry work light, not a second oriel.
 // Backing, shaped reveal stones and sash are physically different planes.
 let count=0;
 for(const [i,q] of specs.entries()){
  p('glass',cuts[i],-.34,-.28,glass.clone().multiplyScalar(.82+.15*i),710+i);
  for(let j=0;j<11;j++){
   const a=(j+.043)*Math.PI/11,e=(j+.958)*Math.PI/11;
   p('limestone',[edge(q,a,-.007),edge(q,a,.15),edge(q,e,.15),edge(q,e,-.007)],-.196,.081+.026*noise(121+i*19+j),stone.clone().multiplyScalar(.81+.30*noise(i*59+j*11)),i*75+j);count++;
  }
  for(const sign of [-1,1])for(let j=0;j<4;j++){
   const lo=q.b+j*(q.y-q.b)/4,hi=q.b+(j+1)*(q.y-q.b)/4-.013,x=q.x+sign*(q.a+.073);
   p('limestone',rect(x-.078,lo,x+.078,hi),-.196,.078,stone.clone().multiplyScalar(.88+.17*noise(j*51+i)),199+i*32+j);
  }
  d.bar('oak',[q.x,q.b,-.245],[q.x,q.y+q.r-.02,-.245],.058,.061,oak,t);
  d.bar('oak',[q.x-q.a,q.y-.24,-.24],[q.x+q.a,q.y-.24,-.24],.056,.066,oak,t);
  b('limestone',q.x,q.b-.083,-.061,q.a*2+.24,.14,.335,stone,517+i);
 }
 const a=-1.42,e=5.26;
 // The original Cloth Court loft occupies local x=-6 to -1.6.
 // New sills and masonry stop clear of its timber bearing.
 // Seat all three openings on a single broken-out cornice.
 p('limestone',[[a,5.65],[e,5.65],[e,5.89],[e-.28,5.94],[a+.22,5.94],[a,5.89]],-.085,.125,stone.clone().multiplyScalar(.83),411);
 b('limestone',(a+e)/2,5.924,.059,e-a,.078,.172,stone,412);
 for(const x of [-1.19,.59,2.97,4.94]){
  p('limestone',[[x-.113,5.38],[x+.113,5.38],[x+.166,5.68],[x-.166,5.68]],-.056,.112,stone,515+x*9);
 }
 return {id:s.id,face:'north',...(loft?{loft}:{}),newForm:'three recessed masonry work lights',replacedRow:6.66,sashOpenings:3,shapedArchStones:count,centerDoorKept:true,shopKept:shop??null,originalUpperRowKept:dryingLoft?sets.filter(y=>Math.abs(y-9.12)>.01):sets,projectionMax:dryingLoft?.29:.16,collisionChanged:false};
}
