import * as T from 'three';

const V=p=>new T.Vector2(...p);
const C=(c,k=0)=>new T.Color(c).multiplyScalar(.95+.13*Math.sin(5.13+k*39.68));
const R=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const angle=(i,n)=>Math.PI*i/n;
const ring=(o,a,b=0)=>[o.x+(o.w*.5+b)*Math.cos(a),o.y+o.h-o.r+(o.r+b)*Math.sin(a)];
const cut=o=>[...R(o.x,o.y,o.w,o.h-o.r).slice(0,2),...Array.from({length:17},(_,i)=>ring(o,angle(i,16)))];
const oak='#645246',shadow='#373b34',ash='#a3977f',brick='#86735e',green='#6f796a';
function tools(d,t,prism){
 return {
  p:(m,shape,z0,z1,c,k)=>d.add(m,prism(shape,z0,z1),C(c,k),t,.016,k),
  b:(m,x,y,z,w,h,l,c,k)=>d.box(m,w,h,l,x,y,z,C(c,k),t),
  bar:(a,b,w,k,c,i)=>d.bar('oak',a,b,w,k,C(c,i),t),
 };
}
function seatOpening(d,t,prism,o,mode){
 const {p,b,bar}=tools(d,t,prism),level=o.y+o.h-o.r, half=o.w*.5;
 const N=mode==='hoist'?13:11, span=mode==='hoist'?.204:.15;
 p('oak',cut(o),-.48,-.417,shadow,31);
 for(let i=0;i<N;i++){
  const a=angle(i,N)+.008,z=angle(i+1,N)-.008,t=span*(i===(N>>1)?1.29:1);
  const section=[ring(o,a),ring(o,z),ring(o,z,t),ring(o,a,t)];
  p('limestone',section,-.26,.105,mode==='hoist'?ash:brick,17+i);
 }
 for(const s of [-1,1]){
  for(let i=0;i<5;i++){
   const dy=(level-o.y)/5,y=o.y+i*dy+.012, x=o.x+s*(half+span*1.83);
   p('limestone',R(o.x+s*(half+(i%2?.091:.111)),y,span*(i%2?1.25:1.61),dy-.019),-.262,.086,ash,i+s*14);
   if(i===0&&mode==='hoist')b('limestone',x-s*.114,y-.077,-.038,.46,.136,.48,ash,19);
  }
 }
 b('limestone',o.x,o.y-.063,.006,o.w+span*2+.097,.151,.414,ash,7);
 if(mode==='hoist'){
  const y=o.y+.088;
  b('oak',o.x,y,-.171,o.w-.064,.17,.298,oak,7);
  for(let i=0;i<8;i++){
   const x=o.x+(i-3.5)*o.w/8;
   b('oak',x,y-.083,.086,o.w/8-.015,.115,.345,oak,i+424);
  }
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const x=o.x+s*(half-.143-i*.139), f=(x-o.x)/half,h=level+o.r*Math.sqrt(1-f*f)-o.y-.065;
   b('oak',x,o.y+h*.5,-.208,.125,h,.094,oak,i+s*91);
  }
  b('iron',o.x,level-.21,-.14,o.w-.05,.067,.054,'#686956',57);
 }else if(mode==='door'){
  for(let i=0;i<13;i++){
   const x=o.x+(i-6)*o.w/13;
   const h=level+o.r*Math.sqrt(1-((x-o.x)/half)**2)-o.y-.053;
   b('oak',x,o.y+h*.5,-.344,o.w/13-.009,h,.062,oak,i+61);
  }
  for(const y of [o.y+.68,o.y+1.35])b('iron',o.x,y,-.297,o.w-.118,.066,.041,'#726c58',79+y);
 }else{
  for(const side of [-1,1]){
   const w=o.w*.32;
   for(let i=0;i<5;i++)b('oak',o.x+side*(half-w/2)+(i-2)*w/5,o.y+o.h*.40,-.214,w/5-.010,o.h*.69,.116,green,i+side*11);
  }
  for(const y of [o.y+.31,level-.17])bar([o.x-half+.06,y,-.144],[o.x+half-.06,y,-.144],.057,.067,oak,y);
  b('oak',o.x,o.y+o.h*.485,-.178,.075,o.h*.87,.081,oak,42);
 }
}

// A lower stone workshop rather than a succession of bolt-on hoods.
// The old door keeps its axis and the south public arcade is untouched.
export function buildMercerWestWorkwall({d,t,w,h,prism}){
 if(Math.abs(w-11.28)>.002||h!==7)throw Error('Mercer west donor moved');
 const os=[
  {x:-.75,y:.26,w:1.44,h:2.11,r:.28,mode:'door'},
  {x:-3.87,y:.86,w:2.02,h:1.81,r:.40,mode:'store'},
  {x:3.05,y:.77,w:3.01,h:1.97,r:.44,mode:'store'},
  {x:-3.46,y:4.43,w:1.56,h:1.20,r:.29,mode:'store'},
  {x:2.42,y:4.36,w:2.29,h:1.30,r:.31,mode:'store'},
 ];
 const shape=new T.Shape(R(0,0,w,h).map(V));
 for(const o of os)shape.holes.push(new T.Path(cut(o).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.34,bevelEnabled:false}).translate(0,0,-.346),C('#ad9b80'),t,.017,241);
 const {p,b,bar}=tools(d,t,prism);
 // Stone below the window arches, with cuts that accommodate their real reveals.
 const base=new T.Shape(R(0,.014,w-.018,3.245).map(V));
 for(const o of os.slice(0,3))base.holes.push(new T.Path(cut(o).map(V)));
 d.add('limestone',new T.ExtrudeGeometry(base,{depth:.151,bevelEnabled:false}).translate(0,0,-.119),C('#998d75'),t,.026,413);
 let courses=0;
 for(let j=0;j<13;j++){
  const y=.028+j*.245;
  for(let a=-w/2+.012,i=0;a<w/2-.095;i++){
   const dice=.5+.5*Math.sin(i*77.563+j*60.147),z=Math.min(w/2-.018,a+.39+.40*dice);
   if(z-a>.098&&!os.slice(0,3).some(o=>a<o.x+o.w/2+.15&&z>o.x-o.w/2-.15&&y+.23>o.y-.11&&y<o.y+o.h+.11)){
    p('limestone',[[a+.027,y+.012],[z-.034,y+.009],[z,y+.049],[z-.022,y+.209],[z-.041,y+.229],[a+.021,y+.226],[a,y+.170],[a,y+.046]],.014,.053+.034*dice,(i+j)%5===0?'#a39782':'#968972',i*13+j);courses++;
   }
   a=z+.014;
  }
 }
 for(const o of os)seatOpening(d,t,prism,o,o.mode);
 const band=[[-w/2,3.254],[-3.92,3.284],[-.72,3.334],[2.3,3.295],[w/2,3.257]];
 for(let i=1;i<band.length;i++)bar([...band[i-1],.133],[...band[i],.133],.169,.272,oak,i+61);
 for(const s of [-1,1]){
  for(let i=0;i<12;i++){
   const y=.18+i*.255;
   if(y>2.8)break;
   b('limestone',s*(w/2-.14-(i%2?.07:0)),y,.064,(i%2?.42:.28),.23,.159,ash,15+s*i);
  }
  bar([s*(w/2-.23),3.43,.064],[s*(w/2-1.07),4.21,.044],.126,.151,oak,s);
 }
 return {lot:3,side:'west',apertures:5,closedDoorAxis:-.75,stoneBlocks:courses,lowerWestOpenings:3,upperWindows:2,collisionChanged:false};
}

export function zipWestHoistOpening(old){
 if(old.x!==.81||old.foot!==4.27)throw Error('Zip west donor moved');
 const o={...old,w:2.85,h:2.48,r:.52,y:3.96,x:.81,hoist:true};
 return {...o,outline:cut(o)};
}
export function buildZipWestHoist({d,t,prism,o}){
 const {p,b,bar}=tools(d,t,prism);
 seatOpening(d,t,prism,o,'hoist');
 const fin=o.y+o.h+.115,home=-.037,end=.76;
 for(const s of [-1,1]){
  const x=o.x+s*(o.w*.5+.127);
  b('oak',x,fin+.175,.265,.241,.253,.946,oak,211+s);
  bar([x,fin-.74,home],[x,fin+.11,end],.161,.177,oak,s+8);
  b('iron',x,fin+.16,end,.232,.233,.062,'#6e6b59',s+42);
 }
 b('oak',o.x,fin+.18,end,o.w+.622,.227,.257,oak,118);
 b('iron',o.x,fin-.085,end,.147,.485,.107,'#615d51',119);
 b('iron',o.x,fin-.318,end,.31,.248,.133,'#75715c',120);
 p('iron',R(o.x,fin-.772,.089,.41),end-.039,end+.027,'#77725c',121);
 return {lot:6,side:'west',openingSpan:o.w,recess:.417,loadedBeamProjection:.89,roofAndLowerOpeningsRetained:true,collisionChanged:false};
}
