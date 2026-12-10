import * as T from 'three';
const C=x=>new T.Color(x);
const R=k=>{const q=Math.sin(k*31.722+.43)*46899.23;return q-Math.floor(q);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// This is a timber joiner's rear wall, not a copy of the front shop. Three
// unequal views into the workshop share the structure that bears the upper
// wall. The existing route and arched rear door continue below it.
export function joineryYardElevation({d,t,w,h,s,prism,frontWall}){
 if(w<12||h<6.8)throw Error('Joinery elevation outside original lot face');
 const oak=C('#51473a'),dark=C('#383a32'),wood=C('#796956'),lime=C('#afa796'),glass=C('#5b655e'),clay=C('#847d69');
 const p=(m,q,a,b,tone,seed)=>d.add(m,prism(q,a,b),tone,t,.017,seed);
 const box=(m,w,h,l,x,y,z,tone)=>d.box(m,w,h,l,x,y,z,tone,t);
 const bar=(a,b,wide,tint=oak,z=.141)=>d.bar('oak',[...a,z],[...b,z],wide,.161,tint,t);
 const div=[-.453,-.29,-.048,.132,.360,.453].map(x=>x*w);
 const bays=[
  {a:div[0]+.18,b:div[1]-.18,y:4.35,h:1.26,n:3},
  {a:div[1]+.21,b:div[2]-.24,y:4.35,h:1.98,n:5},
  {a:div[3]+.21,b:div[4]-.22,y:4.39,h:1.76,n:5},
 ];
 const ground={a:div[4]-.96,b:div[4]+.25,y:1.43,h:.94};
 const cuts=[...bays,ground].map(o=>rect(o.a,o.y,o.b,o.y+o.h));
 frontWall(d,w,h,t,{...s,sets:[]},{doors:true,back:true,serviceFace:{cuts}});
 for(const [i,o] of bays.entries()){
  const {a,b,y,h,n}=o,l=b-a,cx=(a+b)/2;
  p('oak',rect(a-.003,y-.003,b+.003,y+h+.003),-.363,-.296,dark,i);
  for(let j=0;j<n;j++){
   const x=a+(j+.5)*l/n,tint=glass.clone().lerp(clay,.17+R(i*41+j)*.48).multiplyScalar(.70+.38*R(i*63+j*19));
   box('glass',l/n-.037,h-.092,.037,x,y+h/2,-.230,tint);
   if(j)box('oak',.056,h,.098,x-l/n/2,y+h/2,-.152,oak);
  }
  for(const yy of [y-.055,y+h+.054])box('oak',l+.208,.108,.273,cx,yy,-.011,wood);
  for(const x of [a-.047,b+.047])box('oak',.094,h,.205,x,y+h/2,-.030,oak);
  if(i!==0)box('oak',l,.065,.090,cx,y+h*.73,-.152,oak);
 }
 const sill=4.09,head=6.69;
 for(const x of div)box('oak',.172,head-sill,.259,x,(head+sill)/2,.101,oak.clone().lerp(wood,.15+.21*R(x)));
 for(const [i,y] of [sill,head].entries())box('oak',div.at(-1)-div[0]+.19,i?.125:.244,.419,0,y,.116,i?oak:wood);
 for(const [a,b] of [[div[2],div[3]],[div[4],div[5]]]){
  p('plaster',rect(a+.09,sill+.118,b-.09,head-.06),-.022,.055,lime,800+a);
  bar([a+.09,sill+.14],[b-.09,head-.18],.136);
  if(b-a>1.6){bar([a+.13,head-.18],[b-.13,sill+.14],.128);}
 }
 for(let i=0;i<13;i++){
  const x=div[0]+.18+i*(div.at(-1)-div[0]-.36)/12;
  p('oak',[[x-.06,3.79],[x+.06,3.79],[x+.082,3.97],[x-.075,4.03]],-.008,.221,oak.clone().multiplyScalar(.81+.24*R(i*75)),91+i);
 }
 for(const side of [-1,1]){
  const x=side*.254*w;
  bar([x,3.52],[x+side*.50,4.02],.17,wood,.067);
 }
 const {a,b,y,h:hh}=ground,mid=(a+b)/2;
 p('oak',rect(a-.003,y-.003,b+.003,y+hh+.003),-.363,-.294,dark,73);
 for(let i=0;i<6;i++)box('oak',b-a-.058,.054,.144,mid,y+.12+i*.126,-.178,wood.clone().multiplyScalar(.68+.24*R(i*19)));
 for(const yy of [y-.054,y+hh+.061])box('limestone',b-a+.295,.132,.382,mid,yy,.024,clay);
 return {oldDoor:[0,.048,1.8,2.64],upperWindowGroups:3,upperPanes:13,highBearingPosts:div.length,sillJoistEnds:13,lowerVent:1,maxProjection:.326,originalRoofAndRoute:true};
}
