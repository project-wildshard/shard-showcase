import * as T from 'three';
const C=x=>new T.Color(x),V=p=>new T.Vector2(...p);
const n=s=>{const r=Math.sin(s*73.141+.35)*75197.93;return r-Math.floor(r);};
const tone=(c,s,e=.21)=>c.clone().multiplyScalar(.96+e*(n(s)-.45));
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const arch=(u,r,b,s,h,N=28)=>[[u-r,b],[u+r,b],...Array.from({length:N+1},(_,i)=>{
 const a=Math.PI*i/N;return [u+r*Math.cos(a),s+h*Math.sin(a)];
})];
function tool(d,t,prism){
 return {
  p:(m,a,z0,z1,c,k)=>d.add(m,prism(a,z0,z1),c,t,.017,k),
  b:(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t),
  wall:(m,edge,holes,z0,z1,col)=>{
   const x=new T.Shape(edge.map(V));for(const h of holes)x.holes.push(new T.Path(h.map(V)));
   d.add(m,new T.ExtrudeGeometry(x,{depth:z1-z0,steps:1,bevelEnabled:false}).translate(0,0,z0),col,t,.016);
  }
 };
}
// Replace the bright blank triangle, not the original pitch. The gable
// heel keys into the eave ring and closes the visible horizontal sky slit.
export function buildFountainGable({d,t,radius,lo,hi,ridgeY,v,y,prism,surf}){
 const t0=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(radius,0,0).premultiply(t);
 const {p,b,wall}=tool(d,t0,prism);
 const min=-hi,max=-lo,crest=-v,H=ridgeY-y,lip=y-.087;
 if(H<2.3||radius<4.6||radius>4.9)throw Error('Unexpected Range Fountain gable');
 const ash=C('#a39e87'),sand=C('#b6aa8d'),wet=C('#797d70'),oak=C('#575a4e'),metal=C('#646d68');
 const apex=[crest,ridgeY-.033],heelL=[min+.039,lip],heelR=[max-.039,lip];
 const shape=[heelL,heelR,apex],cent=crest-.056,vent=arch(cent,.535,y+.493,y+1.18,.365);
 wall('limestone',shape,[vent],-.403,-.059,ash);
 p('oak',vent,-.405,-.349,C('#343b35'),197);
 const pt=(a,k)=>[cent+(.535+k)*Math.cos(a),y+1.18+(.365+k*.68)*Math.sin(a)];
 for(let i=0;i<15;i++){
  const a=(i+.019)*Math.PI/15,b=(i+.981)*Math.PI/15,z=.146+(i===7?.023:0);
  p('limestone',[pt(a,0),pt(b,0),pt(b,z),pt(a,z)],-.183,.027,tone(sand,i*61),i+29);
 }
 for(const sg of [-1,1])for(let i=0;i<5;i++)
  b('limestone',cent+sg*.617,y+.493+(i+.5)*.687/5,-.079,.17,.119,.237,tone(sand,i*83+sg));
 b('limestone',cent,y+.439,-.043,1.439,.133,.28,ash);
 b('oak',cent,y+1.02,-.198,.066,1.11,.087,oak);
 for(let i=0;i<10;i++){
  const zz=.504+i*.093,f=Math.max(0,zz-1.18)/.365,width=1.031*Math.sqrt(1-f*f);
  d.add('oak',new T.BoxGeometry(width,.075,.126).rotateX(-.55).translate(cent,y+zz,-.213),tone(oak,i*791,.28),t0,.018,i+831);
 }
 // Stone rows terminate against the actual slopes, with a continuous
 // painted verge on each side. All thickening is inside the original lot.
 let stones=0;
 for(let j=0;j<7;j++){
  const a=y+.018+j*.322,b=a+.293;
  const top=(b-lip)/(ridgeY-.033-lip);
  const x0=min+.07+(crest-min)*top,x1=max-.07+(crest-max)*top;
  for(let x=x0,k=0;x<x1-.092;k++){
   const x2=Math.min(x1,x+.37+.38*n(k*91+j*623));
   if(x2-x<.09)break;
   if(!(a<y+1.68&&b>y+.32&&x2>cent-.75&&x<cent+.75)){
    const e=.015+.019*n(k*79+j*103);
    p('limestone',[[x+e,a],[x2-e,a+.006],[x2,a+.069],[x2-.02,b-.009],[x+.017,b],[x,a+.071]],-.08,-.018+.023*n(k*53+j*429),
      tone(ash.clone().lerp(wet,.09+.28*n(k*64+j*719)),k*91+j*313),k*41+j*31);
    stones++;
   }
   x=x2+.013;
  }
 }
 b('limestone',0,y-.073,-.033,max-min-.10,.153,.23,wet);
 b('oak',0,y+.022,-.043,max-min-.109,.124,.19,oak);
 for(const [i,q] of [heelL,heelR].entries()){
  const A=[q[0]+(i?-.018:.018),y+.026,-.01],B=[crest,ridgeY+.042,-.01];
  d.bar('oak',A,B,.161,.139,tone(oak,i*83),t0);
  // A returned dark slate strip follows the pitch and covers the fascia
  // top, triangulated on both faces with independent normals.
  const [u0,y0]=A,[u1,y1]=B;
  const a=[[u0,y0+.078,-.095],[u1,y1+.079,-.095],[u1,y1+.036,.096],[u0,y0+.035,.096]];
  d.add('tile',surf([...a.flat(),...a.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),tone(metal,i*129),t0,.014);
 }
 return {lot:38,side:'east',ventWidth:1.07,stoneCourses:stones,originalPitch:true,ridgeY,
  heelOverlap:.087,maximumOutboard:.096};
}
export function buildFountainNorthWall({d,t,w,h,s,frontWall,prism}){
 if(Math.abs(w-9.2)>.001||h!==9)throw Error('Unexpected Range Fountain north face');
 const lower=3.47;
 // Same original central doorway and arch; the workshop windows are real
 // apertures, set back to preserve the lane at its narrowest section.
 frontWall(d,w,lower,t,{...s,sets:[]},{doors:true,back:true});
 const {p,b,wall}=tool(d,t,prism);
 const lime=C('#aca78d'),ash=C('#a69e85'),dark=C('#4a5148'),oak=C('#5a5648'),pane=C('#7a938a');
 const spans=[{u:-2.10,r:1.217,b:4.36,s:5.84,h:.475},{u:2.10,r:1.217,b:4.36,s:5.84,h:.475},{u:0,r:.535,b:7.36,s:8.01,h:.311}];
 const cuts=spans.map(q=>arch(q.u,q.r,q.b,q.s,q.h));
 wall('plaster',rect(-w/2,lower,w/2,h),cuts,-.43,-.01,lime);
 for(const [i,q] of spans.entries()){
  p('oak',cuts[i],-.456,-.407,dark,i+41);
  p('glazedLoft',cuts[i],-.399,-.360,tone(pane,i*491),i+43);
  const A=(a,z)=>[q.u+(q.r+z)*Math.cos(a),q.s+(q.h+z*.73)*Math.sin(a)];
  for(let j=0;j<17;j++){
   const a=Math.PI*(j+.034)/17,e=Math.PI*(j+.966)/17;
   p('limestone',[A(a,0),A(e,0),A(e,.157),A(a,.157)],-.14,.080,tone(ash,i*137+j*73),i*241+j);
  }
  for(const x of [-1,1])for(let j=0;j<6;j++){
   const a=(q.s-q.b)/6;
   b('limestone',q.u+x*(q.r+.077),q.b+(j+.5)*a,-.046,.159,a-.013,.281,tone(ash,i*131+j*73+x));
  }
  for(const x of (i===2?[0]:[-.683,0,.683]))b('oak',q.u+x,(q.s+q.b)*.5+.139,-.263,.064,q.s-q.b+.255,.096,oak);
  b('oak',q.u,q.s-.45,-.260,q.r*2-.041,.087,.077,oak);
  b('limestone',q.u,q.b-.063,.039,2*q.r+.37,.138,.337,tone(ash,i*491));
 }
 for(const k of [-1,1])for(let j=0;j<15;j++){
  const q=.20+.16*n(j*91);
  b('limestone',k*(w/2-q*.5),lower+.18+j*.354,.016,q,.286,.124,tone(ash,j*47+k));
 }
 b('limestone',0,3.492,.028,w-.014,.147,.253,ash);
 b('oak',0,h-.080,-.007,w+.002,.159,.184,oak);
 return {lot:38,side:'north',realCuts:3,centralDoorUnchanged:true,maximumOutboard:.209};
}
