import * as T from 'three';

const tone=(s,i=0)=>new T.Color(s).multiplyScalar(1+.095*Math.sin(i*17.147));
const poly=(x,a,b,r,arch,n=16)=>[[x-r,a],[x+r,a],...Array.from({length:n+1},(_,i)=>[x+r*Math.cos(i*Math.PI/n),b+arch*Math.sin(i*Math.PI/n)])];
const xy=q=>q.map(v=>new T.Vector2(...v));
const board='#655440', weather='#806a4e', shade='#38382f', stone='#9a8f78';
const box=(d,t,m,x,y,z,w,h,depth,c,i=0)=>d.box(m,w,h,depth,x,y,z,tone(c,i),t);

// Three glazed recesses and an overhanging loading gallery. No additional
// columns on the cartway. The new sockets sit wholly above west stall vents.
export function stableWestHayGallery({d,t,w,h,split,face,prism,surf}){
 if(face!=='west'||w<9.9||w>10.4||h<5.98||h>6.15||split!==3.39)throw Error('Unexpected West weighing-room section '+[face,w,h,split]);
 const jambs=[{x:-2.65,r:.74,s:.27},{x:0,r:1.25,s:.33},{x:2.65,r:.74,s:.27}];
 const y=3.91,spring=5.09;
 const outlines=jambs.map(({x,r,s})=>poly(x,y,spring,r,s));
 const p=new T.Shape(xy([[-w/2,split],[w/2,split],[w/2,h],[-w/2,h]]));
 p.holes=outlines.map(a=>new T.Path(xy(a)));
 d.add('plaster',new T.ExtrudeGeometry(p,{depth:.40,bevelEnabled:false}).translate(0,0,-.401),tone('#a69a80'),t,.017);
 const B=(...q)=>box(d,t,...q);
 const solid=(m,a,b,c,color,i=0)=>d.add(m,prism(a,b,c),tone(color,i),t,.025);
 const web=(m,a,b,c,e,color,i=0)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tone(color,i),t,.018);
 for(const [i,{x,r,s}] of jambs.entries()){
  const q=outlines[i];
  solid('oak',q,-.465,-.421,shade);
  for(let j=0;j<q.length;j++){
   const a=q[j],b=q[(j+1)%q.length];
   web('oak',[...a,.20],[...b,.20],[...b,-.407],[...a,-.407],j<3?board:weather,i*33+j);
  }
  const yy=x0=>spring+s*Math.sqrt(Math.max(0,1-((x0-x)/r)**2));
  const n=i===1?5:3;
  for(let j=0;j<n;j++){
   const l=x-r+.075+(2*r-.15)*j/n,rr=x-r+.075+(2*r-.15)*(j+1)/n;
   solid('glazedLoft',[[l+.032,y+.085],[rr-.033,y+.085],[rr-.033,yy(rr)-.071],[(l+rr)/2,yy((l+rr)*.5)-.061],[l+.032,yy(l)-.071]],-.371,-.346,'#687a6a',i*79+j);
   B('oak',l,y+(yy(l)-y)*.5,-.291,.073,yy(l)-y-.075,.131,board,j);
  }
  B('oak',x,4.57,-.290,2*r-.09,.066,.119,board,i);
  // Segmented frame has a curved silhouette and actual shaded jamb depth.
  for(let j=0;j<16;j++){
   const a=(j/16)*Math.PI,b=((j+1)/16)*Math.PI;
   const A=(u,m)=>[x+(r+m)*Math.cos(u),spring+(s+m)*Math.sin(u)];
   solid('oak',[A(a,0),A(a,.106),A(b,.106),A(b,0)],-.045,.218,board,j+91*i);
  }
  for(const z of [-1,1])B('oak',x+z*(r+.042),(y+spring)*.5,.117,.121,spring-y,.206,board,i);
 }
 // Corbelled bearing plate tapers at the two corners instead of hanging
 // off the blank whole width. The lower seat never intrudes on the doors.
 const ends=4.43, bottom=3.80;
 B('oak',0,bottom-.033,.265,2*ends,.159,.591,board);
 B('oak',0,bottom+.035,.489,2*ends,.155,.129,weather);
 for(let j=0;j<55;j++){
  const l=(j/55*2-1)*ends,rr=((j+1)/55*2-1)*ends-.009;
  web('oak',[l,bottom-.089,.053],[rr,bottom-.089,.053],[rr,bottom-.071,.529],[l,bottom-.071,.529],weather,j);
 }
 for(const x of [-4.20,-1.64,1.64,4.20]){
  solid('limestone',[[x-.157,3.26],[x+.157,3.26],[x+.207,3.47],[x+.189,3.55],[x-.188,3.55],[x-.207,3.47]],-.069,.187,stone,x);
  d.bar('oak',[x,3.48,.095],[x,3.752,.463],.144,.159,tone(board,x),t);
 }
 // The existing deep eave remains the weather cap. A second projecting
 // strip here would hang visibly below the original fascia.
 return {lot:26,face,apertures:3,recess:.346,corbels:4,projection:.539,minimumSocket:3.26,retainedLowerOpenings:2,retainedRoof:true};
}

// The stable's central shutter becomes a two-leaf split door. Upper
// ventilation reads as open to the dark recess; the native bay remains shut.
export function stableRearSplitDoor({d,t,prism,x,half,y,spring,rise}){
 const B=(...q)=>box(d,t,...q), top=x0=>spring+rise*Math.sqrt(Math.max(0,1-((x0-x)/half)**2));
 const breakY=2.59, l=x-half+.083, rr=x+half-.083, n=30;
 const solid=(m,p,z,z1,c,i)=>d.add(m,prism(p,z,z1),tone(c,i),t,.021);
 const surfN=13;
 for(let i=0;i<n;i++){
  const a=l+(rr-l)*i/n,b=l+(rr-l)*(i+1)/n-.009;
  const y0=y+.083+.015*Math.sin(i*8.17);
  solid('oak',[[a,y0],[b,y0],[b,breakY+.009*Math.sin(i)],[a,breakY+.009*Math.sin(i)]],-.64,-.549+.012*Math.sin(i),i<15?'#74634c':'#6a5c48',i+97);
 }
 for(let i=0;i<surfN;i++){
  const u=l+(rr-l)*(i+.5)/surfN;
  B('oak',u,(breakY+.061+top(u))*.5,-.555,.079,top(u)-breakY-.06,.128,weather,i*21);
 }
 for(const s of [-1,1]){
  const u=x+s*half*.515;
  B('oak',u,breakY+.006,-.483,half-.11,.148,.149,board,s);
  B('oak',u,y+.148,-.489,half-.11,.104,.127,board,s+4);
  d.bar('oak',[x+s*.115,breakY-.134,-.467],[x+s*(half-.225),y+.236,-.467],.127,.109,tone(board,s),t);
  for(const q of [y+.384,breakY-.248]){
   const v=x+s*(half-.164);
   B('iron',v-s*.325,q,-.401,.72,.085,.057,'#494941',s);
   for(const off of [0,.317,.605]){
    const g=new T.CylinderGeometry(.024,.028,.028,8).rotateX(Math.PI/2).translate(v-s*off,q,-.363);
    d.add('iron',g,tone('#636051',q+off),t);
   }
  }
  const hoop=new T.TorusGeometry(.086,.019,8,17).translate(x+s*.184,2.088,-.375);
  d.add('iron',hoop,tone('#626052',s),t);
 }
 B('oak',x,1.77,-.474,.086,1.39,.119,board);
 return {doors:2,recess:.375,ventBars:surfN,planks:n,closed:true};
}
