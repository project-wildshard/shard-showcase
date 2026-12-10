import * as T from 'three';

const C=v=>new T.Color(v);
const rand=i=>{const p=Math.sin(i*44.213+.381)*17043.341;return p-Math.floor(p);};
const shade=(c,i,d=.24)=>c.clone().multiplyScalar(1+d*(rand(i)-.61));
const upright=(a,b,y,h)=>[[a,y],[b,y],[b,y+h],[a,y+h]];
const hex=(x,b,w,h,cut)=>[
 [x-w/2,b],[x+w/2,b],[x+w/2,b+h-cut],[x+w/2-cut,b+h],[x-w/2+cut,b+h],[x-w/2,b+h-cut]
];

// Gymbal benches and hob weights need light. Merge the old first line of
// three identical punched rooms into long leaded glazing in the wall.
// Keep the existing taller casements and same foot-level timber entries.
export function hallWestLights(w){
 return [
  {u:-w*.195,b:3.85,w:w*.407,h:2.41,cut:.24,spans:[1.37,1.60,1.37]},
  {u:w*.286,b:4.11,w:w*.222,h:1.94,cut:.19,spans:[1.58,1.23]},
 ].map(q=>({...q,outline:hex(q.u,q.b,q.w,q.h,q.cut)}));
}
export function fitHallWest({d,t,w,prism,lights}){
 const base=C('#918477'),trim=C('#a89d84'),oak=C('#61584e'),lead=C('#505c55');
 const poly=(type,p,a,b,c)=>d.add(type,prism(p,a,b),c,t,.024);
 const box=(type,a,b,c,u,v,z,col)=>d.box(type,a,b,c,u,v,z,col,t);
 let panels=0,stone=0;
 for(const [k,q] of lights.entries()){
  const {u,b,w:horiz,h}=q,left=u-horiz*.5,right=u+horiz*.5;
  box('limestone',horiz+.41,.162,.398,u,b-.072,.081,shade(trim,k+14));
  box('limestone',horiz+.24,.111,.257,u,b-.168,.032,shade(base,k+91));
  poly('glass',q.outline,-.493,-.455,shade(C('#43534f'),k*69));
  const clearance=.154,span=horiz-clearance*2,size=q.spans.reduce((a,b)=>a+b,0);
  let x=left+clearance;
  for(const [i,n] of q.spans.entries()){
   const bw=n/size*span,e=x+bw,bond=k===0?.785:.734;
   const face=C(k===0?'#879486':'#838779');
   for(let col=0;col<3;col++)for(let row=0;row<2;row++){
    const p=x+.042+(col+.5)*(bw-.095)/3,y=b+.239+(row+.5)*(h-.62)/2;
    box('glass',(bw-.095)/3-.023,(h-.62)/2-.052,.021,p,y,-.314+rand(col+i*9)*.008,shade(face,k*121+row*7+i*109+col,.35));
    panels++;
   }
   for(let j=1;j<=2;j++)box('iron',.034,h-.42,.047,x+.045+j*(bw-.095)/3,b+.20+(h-.42)/2,-.284,lead);
   box('iron',bw-.11,.044,.058,(x+e)/2,b+h*bond,-.259,lead);
   if(i<q.spans.length-1){
    // This pier and its chamfer sit on the sill, not a detached trim panel.
    const p=e-.027;
    poly('limestone',[[p-.096,b],[p+.095,b],[p+.077,b+h-.16],[p-.085,b+h-.16]],-.398,-.096,shade(trim,i+67));
    box('iron',.051,h-.29,.066,p,b+(h-.17)*.5,-.112,lead);
   }
   x=e;
  }
  for(const [i,side] of [-1,1].entries()){
   const u0=side>0?right:left;
   for(let j=0;j<6;j++){
    const hh=(h-q.cut)/6,y=b+(j+.5)*hh;
    box('limestone',.171+(j%2)*.052,hh-.014,.211,u0+side*.071,y,.022,shade(trim,j*51+i*63+k*79));
    stone++;
   }
  }
  poly('limestone',[[left-.108,b+h-.27],[left+q.cut-.035,b+h+.053],[right-q.cut+.044,b+h+.057],[right+.096,b+h-.267],[right-.066,b+h-.26],[right-q.cut-.018,b+h-.067],[left+q.cut+.022,b+h-.067],[left+.068,b+h-.26]],-.093,.124,trim);
  box('oak',horiz-.065,.089,.111,u,b+.171,-.122,oak);
 }
 // Two continuous weight-bearing elements link the strange shallow
 // existing plinth and the new lights. Shaped cross sections soften the
 // formerly flat, very tall western plane.
 for(const [i,x] of [w*.024,-w*.465,w*.465].entries()){
  const profile=[[-.269,.038],[.269,.038],[.255,3.071],[.234,3.324],[.184,6.83],[.109,8.82],[-.111,8.82],[-.187,6.83],[-.23,3.324],[-.245,3.071]];
  const hi=[.303,.204,.204][i];
  poly('limestone',profile.map(([a,b])=>[a+x,b]),-.078,hi,shade(base,i*27));
  for(const y of [3.145,6.79]){
   const half=y<4?.287:.214;
   poly('limestone',[[x-half,y-.077],[x+half,y-.077],[x+half*.74,y+.07],[x-half*.74,y+.07]],-.086,hi+.051,shade(trim,i*64+y*19));
  }
 }
 return {geometry:'two structurally framed apertures, three tapered wall ribs',lightSpans:lights.map(q=>q.w),panels,cutStoneJambs:stone,ribs:3,primaryDoorOpeningsRetained:2,originalRoofAndCollisionKept:true,maxProjection:.354};
}

export function coachYardCheeks({d,t,w,archU,archW,prism}){
 const base=C('#8a8874'),stone=C('#a3a08a'),oak=C('#665b4b'),dark=C('#4d4a40');
 const poly=(type,p,a,b,c)=>d.add(type,prism(p,a,b),c,t,.018);
 const box=(type,a,b,c,u,v,z,col)=>d.box(type,a,b,c,u,v,z,col,t);
 const R0=archU-archW*.61,R1=archU+archW*.61;
 let blocks=0,slots=0;
 for(const [side,[lo,hi]] of [[-w*.5+.035,R0],[R1,w*.5-.033]].entries()){
  const a=.06+(hi-lo)*.09,foot=.092,top=1.257,x=(lo+hi)/2;
  // Face replaces the thin lime plinth with solid battered yard stone;
  // neither garage jamb nor retained entrance apron is moved.
  poly('limestone',upright(lo,hi,.012,top),-.045,.096,shade(base,side*17));
  for(let row=0;row<5;row++){
   const y=foot+row*.224,e=y+.203;
   for(let x=lo+.012,i=0;x<hi-.09;i++){
    const p=Math.min(hi-.012,x+.39+.52*rand(side*341+row*233+i*131));
    if(p-x>.091){
     poly('limestone',[[x+.020,y],[p-.032,y+.007],[p,y+.055],[p-.023,e],[x+.025,e+.003],[x,y+.129]],.069,.138+.018*rand(i*41+row*31),shade(stone,side*36+i*93+row*289,.29));
     blocks++;
    }
    x=p+.014;
   }
  }
  poly('limestone',[[lo,top-.04],[hi,top-.041],[hi-a*.17,top+.096],[lo+a*.19,top+.079]],.053,.229,shade(stone,side*211));
  // The large braces carry the retained loading floor. Broad sculpted
  // elbows use real shadows; the small guarded slots are shallow inserts.
  const bearing=side===0?hi-.09:lo+.09,sgn=side===0?-1:1;
  const toe=bearing+sgn*(hi-lo)*.50,head=bearing+sgn*(hi-lo)*.07;
  poly('oak',[[toe-.072,1.27],[toe+.072,1.27],[head+.160,3.48],[head+.119,3.68],[head-.112,3.68],[head-.146,3.48]],.018,.285,shade(oak,side*991));
  box('oak',hi-lo+.027,.158,.231,x,3.645,.11,shade(oak,side*31));
  const u=side===0?lo+(hi-lo)*.32:hi-(hi-lo)*.32,W=Math.min(.75,(hi-lo)*.43),y=2.12;
  box('oak',W,.59,.038,u,y,.023,dark);
  box('limestone',W+.127,.098,.19,u,y-.321,.04,shade(stone,side*13));
  for(let i=0;i<5;i++)box('iron',.043,.52,.081,u+(i-2)*W*.171,y,.061,shade(dark,i*113));
  slots++;
 }
 return {lot:22,face:'east',stoneBlocks:blocks,guardedSlots:slots,largeBraces:2,originalCoachBay:[archU,archW],openingKept:true,loftKept:true,maximumProjection:.285};
}
