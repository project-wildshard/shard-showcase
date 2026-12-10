import * as T from 'three';
const C=x=>new T.Color(x);
const rect=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
const R=k=>{const f=Math.sin(k*57.451+4.337)*45211.76;return f-Math.floor(f);};
const bays=[
 {x:-3.66,r:1.24,low:.86,head:1.91,rise:.62,use:'cooling rack'},
 {x:3.39,r:.96,low:1.06,head:1.90,rise:.47,use:'clay sampling bench'},
];
const arc=(s,t,e=0)=>[s.x+(s.r+e)*Math.cos(t),s.head+(s.rise+e)*Math.sin(t)];
const profile=s=>[[s.x-s.r,s.low],[s.x+s.r,s.low],...Array.from({length:29},(_,i)=>arc(s,i*Math.PI/28))];

export function kilnNorthWorkbase({d,t,w,s,prism}){
 if(s.id!==37||Math.abs(w-12.14)>.001)throw Error('Mismatched kiln north face');
 const caps=bays.map(profile),ash=C('#8f7d68'),dark=C('#534033'),iron=C('#4d4c42');
 const stone=['#8e8270','#a59780','#887c68','#938773'].map(C),clay=['#86624c','#a67955','#9c7b5a'].map(C);
 const P=(m,p,a,b,c,k)=>d.add(m,prism(p,a,b),c,t,.021,k);
 const box=(m,x,y,z,w,h,l,col)=>d.box(m,w,h,l,x,y,z,col,t);
 let blocks=0;
 const foundation=(_d,_t,_w,doorR)=>{
  for(let j=0;j<5;j++){
   const low=j*.232+.017,hi=(j+1)*.232-.012;
   const breaks=[[-doorR-.235,doorR+.235],...bays.filter(b=>hi>=b.low-.10).map(b=>[b.x-b.r-.116,b.x+b.r+.116])].sort((a,b)=>a[0]-b[0]);
   const spans=[];let k=-w/2+.014;
   for(const [a,b] of breaks){spans.push([k,a]);k=b;}spans.push([k,w/2-.013]);
   for(const [n,[a,b]] of spans.entries()){
    P('limestone',rect(a,low-.017,b,hi+.012),-.045,.013,ash.clone().multiplyScalar(.82),23+n+j*11);
    for(let x=a+(j%2?.071:0),i=0;x+ .073<b;i++){
     const key=j*193+n*233+i*21,tail=Math.min(b,x+.22+.55*R(key)),k=Math.min(.044,(tail-x)*.18);
     const p=[[x+k,low+.008],[tail-k,low],[tail,low+.063],[tail-.012,hi-.031],[tail-k,hi],[x+k*.6,hi-.009],[x,hi-.062],[x+.006,low+.059]];
     P('limestone',p,-.031,.058+.021*R(key+371),stone[Math.floor(R(key+313)*stone.length)].clone().multiplyScalar(.80+.26*R(key+85)),k+key);
     blocks++;x=tail+.015;
    }
   }
  }
 };
 const fit=()=>{
  for(const [i,b] of bays.entries()){
   const l=b.x-b.r,r=b.x+b.r;
   P('plaster',caps[i],-.601,-.568,C('#3b3328'),431+i);
   // Tapered sills are part of the jamb/load-bearing wall. No props in the lane.
   P('limestone',[[l-.186,b.low-.103],[r+.184,b.low-.099],[r+.126,b.low+.035],[l-.136,b.low+.045]],-.349,.267,ash,493+i);
   for(const hand of [-1,1])for(let j=0;j<5;j++){
    const u=b.x+hand*(b.r+.081),y=b.low+(b.head-b.low)*j/5,h=(b.head-b.low)/5;
    P('limestone',[[u-.088,y+.008],[u+.095,y+.016],[u+.093,y+h-.01],[u-.092,y+h-.012]],-.354,.103+.018*R(j+hand*25),ash.clone().multiplyScalar(.81+.27*R(j*21+i+hand)),541+i*41+j+hand*7);
   }
   for(let j=0;j<17;j++){
    const a=(j+.037)*Math.PI/17,e=(j+.963)*Math.PI/17,rim=j===8?.221:.151+.033*R(j+i*15);
    P('limestone',[arc(b,a,-.007),arc(b,a,rim),arc(b,e,rim),arc(b,e,-.007)],-.298,.104+.023*R(j+i*31),ash.clone().multiplyScalar(.77+.32*R(j*13+i)),610+i*25+j);
   }
   if(i===0){
    for(const y of [b.low+.288,b.low+.811])box('oak',b.x,y,-.312,b.r*1.842,.105,.329,dark);
    for(const x of [l+.147,b.x+.11,r-.135])box('oak',x,(b.head+b.low)*.5,-.243,.089,b.head-b.low+.103,.151,dark);
    for(let j=0;j<8;j++){
     const x=l+.214+(j%4)*.564,y=b.low+(j>3?.876:.348),h=.13+.115*R(j+42);
     const g=new T.LatheGeometry([new T.Vector2(.088,0),new T.Vector2(.156,.041),new T.Vector2(.176,h*.58),new T.Vector2(.134,h*.93),new T.Vector2(.141,h)],12).translate(x,y,-.232);
     d.add('tile',g,clay[j%3].clone().multiplyScalar(.83+.23*R(60+j)),t,.025,720+j);
    }
   }else{
    // A shallow forged screen with separate uprights sits well behind the stones.
    for(let j=0;j<6;j++){
     const x=l+.158+j*(b.r*2-.316)/5,h=b.head-b.low+b.rise*Math.sqrt(1-((x-b.x)/b.r)**2)-.086;
     box('iron',x,b.low+h*.5+.023,-.228,.044,h,.058,iron);
    }
    for(const y of [b.low+.18,b.head-.057])box('iron',b.x,y,-.187,b.r*1.90,.061,.067,iron);
    for(let j=0;j<4;j++)box('tile',b.x+(j-1.5)*.294,b.low+.098+j*.026,-.379,.236,.122,.215,clay[j%3]);
   }
  }
  return {lot:37,face:'north',doorPreserved:true,spans:bays.map(b=>({use:b.use,width:2*b.r})),foundationBlocks:blocks,
   deepestBacking:.568,maxProjection:.267,nativeCollisionChanged:false};
 };
 return {cuts:caps,foundation,fit};
}
