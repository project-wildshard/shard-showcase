import {kilnDraftCuts,fitKilnDraftReturn} from "./south-cross-working-returns.mjs";
import * as T from 'three';

const c=x=>new T.Color(x);
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const hash=k=>{const f=Math.sin(k*38.225+.11)*47583.254;return f-Math.floor(f);};
const profile=(x0,x1,sill,head,rise)=>{
 const mid=(x0+x1)/2,r=(x1-x0)/2;
 return [[x0,sill],[x1,sill],[x1,head],...Array.from({length:16},(_,i)=>{const a=(i+1)*Math.PI/16;return [mid+r*Math.cos(a),head+rise*Math.sin(a)];})];
};

// A former loading elevation: a long baked-clay relieving band over two
// unequal openings, with a closed drying screen and a recessed loading shutter.
export function kilnLoadingScreen({d,t,w,h,s,prism,frontWall,working=false}){
 if(w<8.1||h<8.3)throw Error('Kiln loading screen outside original face');
 const clay=c('#8f6049'),mortar=c('#58443b'),stone=c('#9b8a74'),oak=c('#655248'),soot=c('#404039'),iron=c('#555651');
 const slot=[
  {l:-w*.388,r:-w*.073,b:3.50,k:5.36,a:.39,closed:false},
  {l:-w*.010,r:w*.358,b:3.73,k:5.36,a:.49,closed:true},
 ];
 const vents=[{l:-w*.378,r:-w*.185,b:6.76,k:7.58,a:.18},{l:w*.107,r:w*.321,b:6.76,k:7.58,a:.18}];
 const cuts=[...slot,...vents].map(o=>profile(o.l,o.r,o.b,o.k,o.a));
 const p=(m,poly,b,f,tone,seed)=>d.add(m,prism(poly,b,f),tone,t,.014,seed);
 const box=(m,w,h,l,x,y,z,tone)=>d.box(m,w,h,l,x,y,z,tone,t);
 // The base wall builder contributes the exact old arch cut, door, threshold,
 // weathered foundation, quoins and eave, but no stock windows.
 frontWall(d,w,h,t,{...s,sets:[]},{doors:true,back:true,serviceFace:{cuts:working?[...cuts,...kilnDraftCuts(w)]:cuts}});
 for(const [i,o] of [...slot,...vents].entries()){
  const {l,r,b,k,a}=o,mid=(l+r)/2,rad=(r-l)/2;
  p('oak',profile(l-.003,r+.003,b-.003,k,a+.003),-.362,-.313,soot.clone().multiplyScalar(i<2?.81:.74),i+30);
  box('limestone',r-l+.38,.178,.63,mid,b-.088,-.067,stone);
  for(const [j,x] of [[0,l-.10],[1,r+.10]]){
   const n=i<2?7:4,H=(k-b)/n;
   for(let q=0;q<n;q++)box('limestone',.195,H-.017,.29,x,b+(q+.5)*H,-.01,stone.clone().multiplyScalar(.82+.25*hash(9+i*23+j*43+q)));
  }
  for(let q=0;q<18;q++){
   const a0=(q+.07)*Math.PI/18,a1=(q+.93)*Math.PI/18;
   const pos=(v,e)=>[mid+(rad+e)*Math.cos(v),k+(a+e)*Math.sin(v)];
   const ext=(i<2?.221:.147)*(1+.13*hash(q+43*i));
   p('tile',[pos(a0,0),pos(a0,ext),pos(a1,ext),pos(a1,0)],-.081,.099+.028*hash(q+91*i),clay.clone().lerp(stone,i<2?.13:.24).multiplyScalar(.82+.25*hash(q*31+i*67)),i*101+q);
  }
  if(i===0){
   for(const side of [-1,1]){
    const x=mid+side*(r-l)*.355;
    for(let j=0;j<7;j++)box('oak',(r-l)*.286/7-.009,k-b-.068,.056,x+((j+.5)/7-.5)*(r-l)*.286,(b+k)/2,-.185,oak.clone().multiplyScalar(.75+.29*hash(j+29*side)));
    for(const y of [b+.28,k-.27])box('iron',(r-l)*.266,.039,.035,x,y,-.151,iron);
   }
   box('oak',.122,k-b,.238,mid,(k+b)/2,-.101,oak);
  }else{
   for(let j=0;j<(i===1?12:5);j++){
    const y=b+.09+j*(i===1?.126:.124);
    d.add('oak',new T.BoxGeometry(r-l-.075,.065,.166).rotateX(-.49).translate(mid,y,-.176),oak.clone().multiplyScalar(.68+.32*hash(i*71+j)),t,.017);
   }
   if(i===1){
    // Retaining bars divided the slatted kiln-drying screen into panels.
    for(const x of [l+.074,mid,r-.074])box('iron',.045,k-b-.044,.045,x,(k+b)/2,-.083,iron);
   }
  }
 }

 // One baked clay spandrel, shallow enough that the heavy shapes come
 // from real depth and the old alley width, not an ornamental projection.
 let bond=0;
 for(let row=0;row<6;row++){
  const lo=-w*.432,hi=w*.425,by=5.91+row*.103;
  for(let x=lo-(row%2)*.21,j=0;x<hi;x+=.42,j++){
   const a=Math.max(lo,x+.009),b=Math.min(hi,x+.405);
   if(b-a<.047)continue;
   const z=.043+.012*hash(row*53+j*17);
   p('tile',[[a+.009,by],[b-.009,by+.002],[b,by+.077],[b-.012,by+.092],[a+.006,by+.089],[a,by+.019]],-.017,z,
    clay.clone().lerp(mortar,hash(row*31+j*97)*.45).multiplyScalar(.82+.33*hash(row*61+j*13)),500+row*37+j);
   bond++;
  }
 }
 for(const side of [-1,1]){
  for(let row=0;row<8;row++){
   const u=side*(w*.448-.04),y=.83+.347*row;
   const r=.21+.08*hash(side*27+row);
   p('limestone',[[u-r,y+.018],[u+r,y],[u+r-.019,y+.324],[u-r+.009,y+.317]],-.052,.100,stone.clone().multiplyScalar(.77+.33*hash(row*89+side*17)),710+row+side*17);
  }
 }
 const draft=working?fitKilnDraftReturn({d,t,w}):null;
 return {...(draft?{draft}:{}),oldDoor:[0,.048,1.8,2.64],lowerBays:slot.length,atticVents:vents.length,firedClayUnits:bond,retainedOriginalRoof:true,retainedOriginalFloor:true,visualOnly:true,maxProjection:.248};
}
