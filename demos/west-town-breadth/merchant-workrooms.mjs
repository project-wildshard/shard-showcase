import {dyeSouthReturnCut,fitDyeSouthReturn} from './stable-dyer-workwalls.mjs';
import * as T from 'three';
const C=h=>new T.Color(h),v=([x,y])=>new T.Vector2(x,y);
const rect=(a,b,c,e)=>[[a,b],[c,b],[c,e],[a,e]];
const rise=(a,b,y,r)=>Array.from({length:25},(_,i)=>{
 const s=Math.PI*i/24;return [(a+b)/2+(b-a)/2*Math.cos(s),y+r*Math.sin(s)];
});
const opening=(a,b,s,y,r)=>[[a,s],[b,s],...rise(a,b,y,r)];
const S=n=>.5+.5*Math.sin(n*19.633+8.41);

function shell(d,t,outer,holes,depth,y,color){
 const shape=new T.Shape(outer.map(v));
 for(const p of holes)shape.holes.push(new T.Path(p.map(v)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}).translate(0,0,y),C(color),t,.017);
}

// Not a prop overlay: timberHall removes the complete old upper skin,
// window infill and braces. The ground-floor counter, awning and eave survive.
export function buildCaravanCountingRoom({d,t,w,h,prism}){
 if(Math.abs(w-10.7)>.001||h!==9)throw Error('Unexpected caravan donor dimensions');
 const oak='#5d4c3b',lime='#aaa087',lip='#84775d',dim='#47483d';
 const P=(m,pts,a,b,col)=>d.add(m,prism(pts,a,b),C(col),t,.014);
 const bar=(m,a,b,x,y,col)=>d.bar(m,a,b,x,y,C(col),t);
 const box=(m,a,b,c,x,y,z,col)=>d.box(m,a,b,c,x,y,z,C(col),t);
 const blocks=[],lo=-3.58,hi=2.65,H=5.24,top=6.93,N=7;
 for(let j=0;j<N;j++)blocks.push(rect(lo+(hi-lo)*j/N+.04,H+.08,lo+(hi-lo)*(j+1)/N-.04,top-.09));
 shell(d,t,rect(-w/2,4.13,w/2,h),[rect(lo,H,hi,top),opening(3.40,4.45,7.17,7.98,.33)],.35,-.35,'#b2a58a');
 // Overhanging side cheeks and inclined stone corbels share a structural
 // bearing with the awning beam. Panels are glazed into the canted bay.
 P('oak',rect(lo-.17,H-.19,hi+.17,H+.10),-.32,.57,oak);
 P('limestone',rect(lo-.14,H-.097,hi+.14,H+.011),-.19,.633,lip);
 P('oak',rect(lo-.15,top-.15,hi+.15,top+.064),-.31,.55,oak);
 for(const [j,p] of blocks.entries()){
  const mid=(p[0][0]+p[1][0])/2;
  P('glass',p,.329,.381,['#647263','#777a69','#828574','#687166'][j%4]);
  box('oak',.064,top-H-.15,.105,mid,(H+top)/2,.412,oak);
  box('oak',p[1][0]-p[0][0],.066,.097,mid,top-.53,.411,oak);
 }
 for(let j=0;j<=N;j++){
  const x=lo+(hi-lo)*j/N;
  bar('oak',[x,H+.03,.433],[x,top-.051,.426],.115,.119,oak);
 }
 for(const x of [lo+.16,-1.79,.39,hi-.20]){
  P('limestone',[[x-.12,H-.82],[x+.14,H-.82],[x+.12,H-.135],[x-.12,H-.135]],-.041,.13,lime);
  bar('oak',[x,H-.69,.10],[x,H-.173,.522],.176,.191,oak);
 }
 for(const x of [lo,hi])box('oak',.16,top-H,.484,x,(H+top)/2,.216,oak);
 // One shallow seam roof, rather than a segment of the town roof repeated.
 const W=hi-lo;
 for(let j=0;j<16;j++){
  const x=lo-.23+(W+.46)*j/16,dx=(W+.46)/16-.006;
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([x,top+.48,-.042,x,top+.095,.657,x+dx,top+.095,.657,x+dx,top+.48,-.042],3)).setIndex([0,1,2,0,2,3]);
  g.computeVertexNormals();d.add('tile',g,C('#676f60').multiplyScalar(.80+.27*S(j)),t,.013);
  bar('iron',[x,top+.489,-.039],[x,top+.107,.654],.020,.031,'#4e5a4b');
 }
 bar('oak',[lo-.27,top+.063,.653],[hi+.27,top+.063,.653],.103,.135,oak);
 const vent=opening(3.40,4.45,7.17,7.98,.33);
 P('oak',vent,-.319,-.251,dim);
 for(let j=0;j<7;j++)box('oak',.92,.053,.104,3.925,7.26+.101*j,-.122,'#767159');
 return {lot:15,face:'west',projectedWindowSpans:N,stoneBearingSeats:4,newWallStarts:4.13,lowerCanopyRetained:true};
}

// This elevation faces the Dye Court approach. Replace the old uniform
// upper facade with a recessed stair light and an asymmetrical drying hall.
export function buildDyeCourtLoomHall({d,t,w,h,face,prism,split,southReturn=false}){
 if(face!=='south'||Math.abs(w-12.2)>.001||h!==9||split!==3.28)throw Error('Unexpected dye house donor');
 const ash='#9d937e',oak='#615043',dark='#48483d',m='#aca08b';
 const P=(mat,pts,a,b,color)=>d.add(mat,prism(pts,a,b),C(color),t,.021);
 const box=(mat,a,b,c,x,y,z,color)=>d.box(mat,a,b,c,x,y,z,C(color),t);
 const dyed=opening(-2.72,3.95,3.91,6.09,.65),stair=opening(-4.22,-3.15,4.98,7.47,.47);
 shell(d,t,rect(-w/2,split,w/2,h),[dyed,stair,...(southReturn?[dyeSouthReturnCut]:[])],.48,-.48,'#b0a38e');
 const frames=[[-2.72,3.95,3.91,6.09,.65,.204],[-4.22,-3.15,4.98,7.47,.47,.148]];
 for(const [a,b,lo,y,r,band] of frames){
  const inside=rise(a,b,y,r),outside=rise(a-band,b+band,y,r+band);
  for(let j=0;j<24;j++)d.add('limestone',prism([inside[j],outside[j],outside[j+1],inside[j+1]],-.285,.088+.028*S(j)),C(ash).multiplyScalar(.83+.28*S(j+13)),t,.022);
  for(const x of [a-band/2,b+band/2])for(let j=0;j<8;j++){
   const dy=(y-lo)/8;
   box('limestone',band+.035*S(j+4),dy-.014,.322,x,lo+(j+.5)*dy,-.055,ash);
  }
  P('oak',opening(a,b,lo,y,r),-.568,-.522,dark);
  P('limestone',rect(a-.18,lo-.145,b+.18,lo+.025),-.44,.247,m);
 }
 for(let j=0;j<4;j++){
  const x=-2.57+(j+.5)*6.26/4;
  box('oak',.119,2.14,.205,x,4.99,-.21,oak);
 }
 box('oak',6.646,.145,.222,.616,6.018,-.23,oak);
 for(const [i,[x,height,tint]] of [[-1.81,1.78,'#7c4c43'],[.038,1.63,'#9d8b61'],[2.47,1.84,'#687066']].entries()){
  const p=[],I=[],N=24,M=13;
  for(let j=0;j<=M;j++)for(let k=0;k<=N;k++){
   const f=k/N,y=j/M;
   p.push(x+(f-.5)*1.35+.05*Math.sin(y*2+i),5.94-height*y+.043*y*Math.sin(f*16+i),-.335+.095*Math.cos(7*Math.PI*f+y*.9)*(.25+.75*y));
   if(j&&k){const n=j*(N+1)+k;I.push(n,n-N-2,n-1,n,n-N-1,n-N-2);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(I);g.computeVertexNormals();
  d.add('linen',g,C(tint),t,.014);
 }
 P('glass',stair,-.379,-.342,'#686d53');
 for(let j=0;j<6;j++)box('oak',1.025,.079,.151,-3.685,5.21+j*.38,-.251,oak);
 box('oak',.077,2.43,.14,-3.685,6.22,-.252,oak);
 // A weathered wall plate steps across both rooms into the existing eave.
 box('oak',w,.132,.21,0,h-.129,.019,oak);
 const sideRoom=southReturn?fitDyeSouthReturn({d,t,prism}):null;
 return {lot:35,face,...(sideRoom?{sideRoom}:{}),retainedLowerFront:true,recessedRooms:2,maxDepth:.568,clothLengths:3};
}
