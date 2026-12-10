import * as T from 'three';
const C=h=>new T.Color(h),V=([a,b])=>new T.Vector2(a,b);
const R=i=>{const x=Math.sin(3.817+i*81.18)*31127.519;return x-Math.floor(x);};
const rect=(l,r,b,h)=>[[l,b],[r,b],[r,h],[l,h]];
function head(q,e=0){
 const {x,sill,spring,w,rise}=q;
 return [[x-w-e,sill],[x+w+e,sill],[x+w+e,spring],...Array.from({length:20},(_,i)=>{
  const a=(i+1)*Math.PI/20;return [x+(w+e)*Math.cos(a),spring+(rise+e)*Math.sin(a)];
 })];
}
export function buildParkCornerAttic({d,t,w,h,lower,side,prism,surf}){
 const south=side==='south',center=south?-.14:.16,half=w*.207;
 const faces=[[-w*.5,center-half,-.022],[center-half,center+half,.127],[center+half,w*.5,-.031]];
 const stone=C(south?'#ab9b82':'#a19e87'),chalk=C(south?'#ad9d80':'#aaa690'),oak=C('#555043'),glaze=C('#65736a'),dark=C('#4c5148'),lead=C('#605f54');
 const plans=[{x:-w*.327,sill:lower+.52,spring:10.74,w:.59,rise:.30,slit:true},
  {x:center,sill:lower+.41,spring:10.87,w:1.28,rise:.48},
  {x:w*.329,sill:lower+.48,spring:10.78,w:.64,rise:.31,slit:south}];
 const b=(m,x,y,z,a,b,c,tone)=>d.box(m,a,b,c,x,y,z,tone,t);
 for(const [i,[x,x1,z]] of faces.entries()){
  const s=new T.Shape(rect(x,x1,lower,h).map(V));
  for(const q of plans.filter(q=>q.x>x&&q.x<x1)){
   if(q.x-q.w<x+.07||q.x+q.w>x1-.07)throw Error('Park attic recess outside stepped bay');
   s.holes.push(new T.Path(head(q).map(V)));
  }
  d.add(i===1?'limestone':'plaster',new T.ExtrudeGeometry(s,{depth:.422,bevelEnabled:false}).translate(0,0,z-.422),chalk.clone().lerp(stone,i===1?.48:.13),t,.020);
  b('limestone',(x+x1)/2,lower+.057,z+.056,x1-x+.025,.154,.201,stone);
  b('oak',(x+x1)/2,h-.131,z+.061,x1-x+.031,.176,.227,oak);
 }
 let lights=0,vents=0;
 for(const [i,q] of plans.entries()){
  const {x,w,sill,spring,rise,slit}=q,z=faces.find(([a,b])=>x>a&&x<b)[2];
  b('oak',x,(spring+rise+sill)*.5,z-.442,2*w+.21,spring+rise-sill+.191,.123,dark);
  d.add(slit?'oak':'glazedLoft',prism(head(q),z-.403,z-.358),slit?dark:glaze,t,.020);
  for(const k of [-1,1])for(let j=0;j<5;j++){
   const h=(spring-sill)/5;
   b('limestone',x+k*(w+.061),sill+(j+.5)*h,z+.031,.139+(j%2)*.023,h-.016,.198,stone.clone().multiplyScalar(.83+.24*R(i*78+j*37+k)));
  }
  for(let j=0;j<14;j++){
   const a=(j+.03)*Math.PI/14,b0=(j+.96)*Math.PI/14,r=.122+(j===6?.028:0);
   const p=(v,q)=>[x+(w+q)*Math.cos(v),spring+(rise+q)*Math.sin(v)];
   d.add('limestone',prism([p(a,0),p(a,r),p(b0,r),p(b0,0)],z-.068,z+.085),stone.clone().multiplyScalar(.84+.27*R(i*55+j*37)),t,.017);
  }
  b('limestone',x,sill-.060,z+.056,2*w+.32,.133,.222,stone);
  if(slit)for(let j=0;j<7;j++){
   const y=sill+.075+j*(spring-sill-.09)/7;
   d.add('oak',new T.BoxGeometry(w*2-.076,.041,.105).rotateX(-.49).translate(x,y,z-.204),oak.clone().multiplyScalar(.74+.30*R(i*41+j)),t,.014);
   vents++;
  }else{
   const n=i===1?5:3,ww=w*1.94/n;
   for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*ww,arch=(spring+rise*Math.sqrt(1-((u-x)/w)**2)-sill)*.91;
    for(const f of [.25,.70])b('glazedLoft',u,sill+.035+f*arch,z-.289,ww-.041,arch*.390,.037,
      glaze.clone().lerp(stone,.16+.20*R(i*412+j*97+f)).multiplyScalar(.76+.31*R(i*41+j+f)));
    if(j)b('oak',u-ww/2,sill+arch*.49,z-.221,.059,arch,.079,oak);
    lights+=2;
   }
   b('oak',x,sill+(spring-sill)*.52,z-.211,w*1.96,.055,.079,oak);
  }
 }
 // Roof-backed beveled flashing concludes the projecting central
 // lantern on both approaches. Offset shoulders stop it looking flat.
 const a=center-half-.028,b0=center+half+.028;
 d.add('tile',surf([a,h-.364,.051,b0,h-.353,.051,a,h-.570,.298,b0,h-.569,.298],[0,2,1,1,2,3]),lead,t,.022);
 return {side,openings:3,glazing:lights,louvres:vents,closedBacking:true,oldDoorAndRoofKept:true,maxProjection:.312};
}
