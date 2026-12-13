import * as T from 'three';
const C=x=>new T.Color(x);
const q=n=>{const k=Math.sin(n*79.713+.15)*45569.51;return k-Math.floor(k);};
const tone=(c,n)=>C(c).multiplyScalar(.86+.25*q(n));
const R=(a,b,y,c)=>[[a,y],[b,y],[b,c],[a,c]];

const zip=[
 {x:-7.75,r:.81,b:1.18,s:2.64,h:.28,palette:['#84654d','#8e7560']},
 {x:-7.79,r:.79,b:4.20,s:6.49,h:.32,palette:['#626750','#9b8262']},
 {x:-7.69,r:.71,b:7.95,s:9.63,h:.23,palette:['#615749','#938064']},
];
// The receiving hatch is inset into the southeast pier, not the existing
// access shutter. The old route and the hoist remain exactly where they were.
const smith={x:4.90,r:1.69,b:1.15,s:2.31,h:.279};
const e=(o,a,k=0)=>[o.x+(o.r+k)*Math.cos(a),o.s+(o.h+k)*Math.sin(a)];
const outline=o=>[[o.x-o.r,o.b],[o.x+o.r,o.b],...Array.from({length:25},(_,i)=>e(o,Math.PI*i/24))];
export const zipSouthEastCuts=zip.map(outline);
export const smithDispatchCut=outline(smith);

function fitPort({d,t,prism,surf,o,i,depth,seat,mode}){
 const ash='#a69a82',oak='#594736',old='#6d5a43';
 const p=(m,v,a,b,c,j)=>d.add(m,prism(v,a,b),tone(c,j+i*71),t,.018,j+i*763);
 const b=(m,u,y,z,w,h,l,c,k)=>p(m,R(u-w/2,u+w/2,y-h/2,y+h/2),z-l/2,z+l/2,c,k);
 const s=(m,a,b,c,e,color,j)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tone(color,j+i*7),t,.012,j+i*37);
 const {x,r,b:L,s:A,h}=o,B=depth+.011;
 p('oak',outline(o),depth-.05,depth,'#434238',710);
 for(const side of [-1,1]){
  const X=x+side*r,Xb=X-side*.112;
  s('limestone',[X,L,.020],[X,A,.020],[Xb,A,B],[Xb,L,B],'#8f816b',228+side);
  for(let j=0;j<7;j++){
   const z=j/7,Y=L+(A-L)*z,F=L+(A-L)*(j+1)/7;
   const k=.119+(j%2)*.061;
   p('limestone',[[X,Y+.012],[X+side*k,Y+.015],[X+side*(k-.020),F-.011],[X,F-.009]],-.13,.104+q(j+13)*.025,ash,j+29+side*7);
  }
 }
 for(let j=0;j<12;j++){
  const a=Math.PI*(j+.024)/12,b=Math.PI*(j+.977)/12;
  p('limestone',[e(o,a),e(o,a,.145),e(o,b,.145),e(o,b)],-.129,.116+(j===6?.024:.003),ash,j+41);
  s('limestone',[...e(o,a),-.015],[...e(o,b),-.015],[...e(o,b),B],[...e(o,a),B],'#8b7e6a',201+j);
 }
 b('limestone',x,L-.067,.005,2*r+.34,.15,seat*2,ash,155);
 b('oak',x,L+.058,depth*.38,2*r-.10,.070,.129,old,138);
 if(mode==='counter'){
  // A warm timber counter and its parcel rack sit inside the cut; the
  // street has no new objects or interaction affordances.
  b('oak',x,L+.127,-.30,2*r-.18,.15,.64,'#967252',789);
  for(let k=0;k<3;k++){
   const u=x+(k-1)*.702,z=-.36+.041*q(k+3),H=.21+.19*q(k+13);
   b('oak',u,L+.207+H/2,z,.505,H,.31,'#a08663',810+k);
   for(const h of [-.05,.07])b('oak',u,L+.207+H/2+h,z+.156,.49,.031,.030,'#755b45',851+k+100*h);
  }
  b('oak',x,2.134,-.208,2*r-.17,.12,.119,oak,871);
  for(const [j,u] of [-1.44,-.44,.44,1.44].entries())b('oak',x+u,1.72,-.188,.112,1.14,.138,old,910+j);
 }else if(i===0){
  b('oak',x,1.532,-.346,1.44,.124,.278,old,628);
  const colors=['#ad7750','#827862','#b79164'];
  for(let j=0;j<3;j++){
   const a=.122+q(j+91)*.061,H=.38+.11*q(j+137);
   const g=new T.LatheGeometry([[0,0],[a*.68,0],[a,.08],[a*1.03,H*.58],[a*.71,H*.91],[a*.76,H],[a*.57,H],[a*.51,H*.85]].map(k=>new T.Vector2(...k)),20)
     .translate(x+(j-1)*.405,1.596,-.313-.071*(j%2));
   d.add('tile',g,tone(colors[j],j+619),t,.027,552+j);
  }
  b('oak',x,2.514,-.246,1.54,.096,.107,old,107);
 }else{
  const n=i===1?12:9,xx=o.x-o.r+.08;
  for(let j=0;j<n;j++){
   const y=L+.14+j*(A-L-.16)/n;
   const g=new T.BoxGeometry(2*r-.156,.053,.119).rotateX(-.45).translate(x,y,-.281);
   d.add('oak',g,tone(o.palette[j%2],j*11+i*17),t,.015,1001+j+i*50);
  }
  for(const k of [xx,x+o.r-.08])b('oak',k,(A+L)/2,-.133,.086,A-L+.10,.132,oak,171+k);
  b('oak',x,(A+L)/2,-.192,.081,A-L+.02,.122,old,178);
 }
}
export function fitZipCornerRooms({d,t,prism,surf,w}){
 if(Math.abs(w-18.94)>.01)throw Error('Zip east workfront envelope changed');
 zip.forEach((o,i)=>fitPort({d,t,prism,surf,o,i,depth:-.625,seat:.166,mode:'zip'}));
 return {cornerWorkRooms:3,backDepth:.625,maxProjection:.166,insetPottery:3,originalOpeningsKept:true};
}
export function fitSmithDispatchHatch({d,t,prism,surf}){
 fitPort({d,t,prism,surf,o:smith,i:4,depth:-.637,seat:.162,mode:'counter'});
 return {lowerDispatchHatch:true,aperture:3.38,width:3.38,backDepth:.637,recessedParcels:3,untouchedDoor:true};
}
