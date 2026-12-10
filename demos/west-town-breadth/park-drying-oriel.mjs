import {buildParkCornerAttic} from './park-corner-attic.mjs';
import * as T from 'three';
const C=h=>new T.Color(h),v=([x,y])=>new T.Vector2(x,y);
const rng=a=>{const r=Math.sin(a*21.449+10.55)*14956.984;return r-Math.floor(r);};
const quad=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
function wall(d,t,span,y0,y1,z,m,tone,holes=[]){
 const q=new T.Shape(quad(-span/2,span/2,y0,y1).map(v));
 for(const h of holes)q.holes.push(new T.Path(h.map(v)));
 d.add(m,new T.ExtrudeGeometry(q,{depth:.32,bevelEnabled:false}).translate(0,0,z-.32),tone,t,.021);
}
export function parkDryingOriel({d,t,w,h,prism,surf,cornerAttic=false}){
 const base=3.49,lo=4.22,hi=9.27,lim=w*.5,wing=w*.319,outer=.263,inner=-.078,offset=.63;
 const oak=C('#51463a'),sage=C('#737c67'),warm=C('#a79272'),ash=C('#ae9d82'),dim=C('#4a5a55');
 // The behind-shop drying floor is one tall warped bay. Leave the
 // stone door and both service recesses in the original lower wall.
 function box(m,x,y,z,a,b,k,c,t0=t){d.box(m,a,b,k,x,y,z,c,t0);}
 const side=[[-lim,-wing],[wing,lim]];
 for(const [i,[a,b]] of side.entries()){
  const mid=(a+b)*.5,tf=t.clone().multiply(new T.Matrix4().makeTranslation(mid,0,0)),span=b-a;
  wall(d,tf,span,base,hi,-.035,'plaster',warm.clone().lerp(sage,.19),[quad(-.565,.565,5.37,6.73),quad(-.445,.445,7.79,8.86)]);
  for(const [lo,hi,w] of [[5.37,6.73,1.13],[7.79,8.86,.89]]){
   box('glass',0,(lo+hi)*.5,-.322,w+.047,hi-lo,.046,dim.clone().multiplyScalar(.86+.12*i),tf);
   box('oak',0,(lo+hi)*.5,-.257,.059,hi-lo,.099,oak,tf);
   box('oak',0,lo+(hi-lo)*.56,-.249,w,.042,.088,oak,tf);
   for(const a of [-1,1])box('limestone',a*(w*.5+.045),(lo+hi)*.5,.014,.109,hi-lo+.16,.175,ash,tf);
   box('limestone',0,lo-.038,.042,w+.264,.084,.215,ash,tf);
   box('oak',0,hi+.049,.027,w+.23,.138,.194,oak,tf);
  }
 }
 if(!cornerAttic)wall(d,t,w,hi,h,-.035,'plaster',warm,[quad(-.85,.85,10.33,11.44)]);
 wall(d,t,wing*2,base,lo,-.014,'limestone',ash);
 if(!cornerAttic){box('oak',0,10.88,-.265,1.74,1.15,.075,oak);
 for(let k=0;k<8;k++)box('oak',0,10.39+.129*k,-.19,1.62,.057,.093,sage.clone().multiplyScalar(.59+.19*rng(k+12)));}
 const panels=[[-wing,inner,-wing+offset,outer],[-wing+offset,outer,wing-offset,outer],[wing-offset,outer,wing,inner]];
 box('oak',0,(lo+hi)*.5,-.441,wing*2,hi-lo+.088,.095,oak.clone().multiplyScalar(.68));
 const run=(y,z0,z1,height)=>{
  const plan=[[-wing,inner],[-wing+offset,outer],[wing-offset,outer],[wing,inner],[wing,z0],[-wing,z0]];
  const m=t.clone().multiply(new T.Matrix4().makeRotationX(Math.PI*.5));
  d.add('oak',prism(plan.map(([u,z])=>[u,z+z1]).reverse(),-y-height,-y),oak,m,.025);
 };
 run(lo,-.366,0,.168);run(6.59,-.357,.015,.128);run(9.17,-.364,.024,.107);
 for(const [j,[u,z,a,b]] of panels.entries()){
  const width=Math.hypot(a-u,b-z),n=j===1?7:1;
  const ft=t.clone().multiply(new T.Matrix4().makeRotationY(-Math.atan2(b-z,a-u)).setPosition((u+a)*.5,0,(z+b)*.5));
  for(const y of [lo+.24,6.65,9.07])box('oak',0,y,.024,width+.03,.126,.117,oak,ft);
  for(let k=0;k<n;k++){
   const step=width/n,x=-width/2+step*(k+.5);
   box('oak',x,lo+.405,-.013,step-.012,.53,.083,sage.clone().lerp(oak,.34+.19*rng(k+71)),ft);
   box('oak',x-step/2,6.65,.027,.083,4.58,.131,oak,ft);
   // Offset shutter angles give moving silhouettes through the street.
   for(let row=0;row<2;row++){
    const floor=row?6.78:4.77,y=floor+(row?1.045:.873),h=row?2.04:1.69;
    if(row===0&&(k===1||k===5||j!==1)){
     box('glass',x,y,-.073,step-.081,h,.031,dim.clone().lerp(warm,.16+.17*rng(j*12+k)),ft);
     box('oak',x,y,-.021,.047,h,.053,oak,ft);
     box('oak',x,y+.095,-.021,step-.061,.052,.067,oak,ft);
    }else{
     box('oak',x,y,-.145,step-.062,h,.061,oak.clone().lerp(sage,.15+.24*rng(k*17+row)),ft);
     for(let v2=0;v2<9;v2++){
      const cy=floor+.085+(h-.124)*v2/9;
      d.add('oak',new T.BoxGeometry(step-.075,.064,.118).rotateX(-.42).translate(x,cy,-.053),sage.clone().lerp(oak,.39+.25*rng(j*7+row*15+k*41+v2)),ft,.018);
     }
    }
   }
  }
  box('oak',width*.5,6.65,.027,.083,4.58,.131,oak,ft);
 }
 for(const x of [-wing*.82,-wing*.30,wing*.30,wing*.82]){
  d.add('limestone',prism([[x-.139,3.57],[x+.133,3.57],[x+.214,lo+.01],[x-.216,lo+.01]],-.038,.207),ash.clone().multiplyScalar(.82+.17*rng(x*73)),t);
 }
 const tiles=21;for(let i=0;i<tiles;i++){
  const a=(i/tiles-.5)*(wing*2),b=a+wing*2/tiles-.009;
  const z=x=>inner+(outer-inner)*Math.min(1,(wing-Math.abs(x))/offset);
  d.add('tile',surf([a,hi+.054,-.054,b,hi+.052,-.054,a,hi-.07,z(a)+.036,b,hi-.071,z(b)+.038],[0,2,1,1,2,3]),C('#655b51').multiplyScalar(.86+.23*rng(i*45)),t,.017);
 }
 const attic=cornerAttic?buildParkCornerAttic({d,t,w,h,lower:hi,side:'south',prism,surf}):null;
 return {lot:30,face:'south',cantedPanels:3,...(attic?{attic}:{}),glazedAndLouvredLights:18,outletUnderKept:true,roofKept:true,maxProjection:.356};
}
