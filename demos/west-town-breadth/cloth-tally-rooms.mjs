import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
const C=h=>new T.Color(h);
const rand=k=>{const r=Math.sin(k*33.461+19)*53614.37;return r-Math.floor(r);};
const tint=(h,k)=>C(h).multiplyScalar(.88+.23*rand(k));
const rect=(l,y,r,h)=>[[l,y],[r,y],[r,h],[l,h]];
const linenPlans=[[-5.28,-1.27,3.78,5.69],[1.08,5.51,3.71,5.50]];
export const linenLightCuts=linenPlans.map(a=>rect(a[0],a[2],a[1],a[3]));
function pieces(d,t){
 const p=(m,v,l,h,c,k)=>d.add(m,prism(v,l,h),tint(c,k),t,.019,k);
 const B=(m,x,y,z,w,h,l,c,k)=>p(m,rect(x-w/2,y-h/2,x+w/2,y+h/2),z-l/2,z+l/2,c,k);
 const bar=(m,a,b,w,k,c,n)=>d.bar(m,a,b,w,k,tint(c,n),t);
 const sheet=(m,v,c,k)=>{
  const u=v.flat();d.add(m,surf([...u,...u],[0,1,2,0,2,3,4,6,5,4,7,6]),tint(c,k),t,.017,k);
 };
 return {p,B,bar,sheet};
}
export function buildLinenLights({d,t,w,h}){
 if(Math.abs(w-14.12)>.02||h!==10.5)throw Error('Linen north worklights require the surveyed shell');
 const {p,B,bar,sheet}=pieces(d,t);
 const frame='#4b4c3d',tawny='#8c8064',ash='#a39d83',plans=[];
 for(const [i,[a,b,L,H]] of linenPlans.entries()){
  const W=b-a,x=(a+b)*.5,z=-.536;
  p('oak',rect(a-.04,L-.023,b+.04,H+.025),z-.066,z-.024,'#353b31',301+i);
  const face=[a,a+.32,b-.33,b];
  const Z=[-.023,.11,.125,-.022];
  for(let j=0;j<3;j++){
   const l=face[j],r=face[j+1],z=Z[j],e=Z[j+1];
   for(const [y,q] of [[L-.060,L+.183],[H-.212,H+.070]]){
    sheet('oak',[[l,y,z],[r,y,e],[r,q,e],[l,q,z]],tawny,335+i*31+j);
   }
   sheet('oak',[[l,H+.058,z],[r,H+.058,e],[r,H+.260,-.12],[l,H+.260,-.12]],frame,501+i*43+j);
  }
  B('limestone',x,L-.105,.024,W+.302,.211,.329,ash,910+i);
  for(const u of [a+.15,b-.15])bar('oak',[u,L-.361,-.067],[u+.105,L+.038,.141],.115,.124,frame,u*39);
  const n=i?7:6,dy=H-L;
  // Segmented light and dark panes behind real continuous timber and the
  // cloth shelf give a strong read even when the camera skims across the wall.
  for(let j=0;j<n;j++){
   const v=a+(j+.5)*W/n,Wj=W/n;
   B('glass',v,L+dy*.62,-.160,Wj-.075,dy*.631,.052,
     ['#7a8c7d','#7e8871','#9a8b68','#728575'][j%4],i*117+j*13);
   B('oak',v,L+dy*.245,-.18,Wj-.078,.23,.113,tawny,672+i*41+j);
   for(const side of [-1,1])B('oak',v+side*Wj*.487,L+dy*.55,.058,.061,dy*.894,.137,frame,281+i*55+j);
   if(j%2===0)B('oak',v,L+.327,-.224,Wj*.75,.095,.110,'#b8ab85',i*83+j*67);
  }
  for(const y of [L+.371,H-.234])B('oak',x,y,.058,W+.019,.074,.155,frame,500+y*19);
  for(const x of [a,b])B('oak',x,(L+H)*.5,-.09,.124,H-L+.133,.265,frame,579+x*11);
  plans.push({width:W,lights:n});
 }
 return {rooms:plans,totalLights:13,depth:.56,maxProjection:.19,oldDoorsAndLowerAlcovesKept:true};
}

export function buildWeighTallyRoom({d,t,o}){
 const {p,B,bar,sheet}=pieces(d,t);
 const {l,r,b,hi}=o,W=r-l,H=hi-b,x=(l+r)*.5;
 const oak='#5d4a38',ash='#a89a7c',lead='#62716a',dark='#383a35';
 p('oak',rect(l,b,r,hi),-.64,-.595,dark,501);
 B('oak',x,b+.014,-.238,W+.071,.162,.698,oak,1001);
 for(const u of [l+.13,l+W*.32,l+W*.68,r-.13]){
  B('oak',u,(b+hi)*.5,-.048,.143,H+.084,.278,'#76614a',163+u*13);
  bar('oak',[u,b-.332,-.028],[u,b+.056,.181],.114,.106,oak,162+u*17);
 }
 for(const [n,[a,e,z,k]] of [[l,l+.43,-.007,.20],[l+.43,r-.46,.20,.20],[r-.46,r,.20,-.007]].entries()){
  for(const [d,h] of [[b+.055,b+.395],[hi-.286,hi+.072]])
   sheet('oak',[[a,d,z],[e,d,k],[e,h,k],[a,h,z]],n===1?'#877055':oak,980+n*52+h*6);
  sheet('iron',[[a,hi+.069,z+.048],[e,hi+.069,k+.048],[e,hi+.284,-.163],[a,hi+.284,-.163]],lead,313+n*719);
 }
 for(let j=0;j<9;j++){
  const U=l+(j+.5)*W/9,bay=W/9,side=j<2||j>6;
  B(side?'oak':'glass',U,b+H*.563,-.249,bay-.034,H*.595,.054,side?'#7f6b50':j%2?'#6b8275':'#7c8876',207+j*31);
  B('oak',U-bay*.5,b+H*.56,-.174,.049,H*.644,.106,oak,319+j*63);
  if(!side) B('oak',U,b+H*.584,-.177,bay-.015,.047,.089,oak,609+j*51);
 }
 for(const y of [b+.09,hi+.022])B('limestone',x,y,.076,W+.198,.107,.288,ash,329+y*10);
 return {tallyRoomWidth:W,glazedLights:5,maxProjection:.248,backDepth:.595};
}
