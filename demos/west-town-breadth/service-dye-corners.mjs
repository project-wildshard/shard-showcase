import * as T from 'three';

const C=(x,k=0)=>new T.Color(x).multiplyScalar(.94+.102*Math.sin(k*31.61+.22));
const p2=p=>p.map(v=>new T.Vector2(...v));
const ash='#a29982',core='#817965',oak='#55493a',copper='#657065';

// A real battered footprint binds both wall planes, closing the reads-as-
// two-sheets join without putting a new post into the street.
export function fitServiceCornerPier({scene,lots,floorY,drafter}){
 const l=lots[20],x=l.x0+.44,z=l.z1-.44;
 if(x!==-64.56||z!==-36.44||l.h!==12)throw Error('Service corner donor moved');
 const d=drafter(),g=new T.Group();g.name='Lot 21 raking ashlar corner pier';
 const support=[];
 for(const [xx,zz] of [[-.34,-.43],[-.38,-.10],[-.38,.21],[-.10,.33],[.31,.33],[.65,.33]]){
  const v=floorY(x+xx,z+zz);if(v===null||v<-.09||v>.31)throw Error('Service pier lost support '+[x+xx,z+zz,v]);
  support.push([x+xx,v,z+zz]);
 }
 const floor=Math.min(...support.map(v=>v[1]))-.015;
 const band=(r,p,side=0)=>[[-p,-r-side*.063],[.078,-r-side*.063],[.078,-.092],[r-side*.071,-.092],[r-side*.071,p],[-p*.58,p],[-p,p*.56]];
 function stone(out,y0,y1,c,k,bevel=0){
  const pts=out.map(([u,v])=>new T.Vector2(x+u,-z-v));
  const geo=new T.ExtrudeGeometry(new T.Shape(pts),{depth:y1-y0,curveSegments:1,bevelEnabled:bevel>0,bevelSegments:1,bevelThickness:bevel,bevelSize:bevel,steps:1});
  geo.rotateX(-Math.PI*.5).translate(0,y0,0);
  d.add('limestone',geo,C(c,k),null,.022,k+999);
 }
 stone(band(.94,.305),floor,.226,ash,31,.014);
 stone(band(.741,.141),.211,6.17,core,89);
 const qR=k=>.5+.5*Math.sin(k*74.371+.443);
 for(let j=0;j<21;j++){
  const a=.225+j*.283-.019*qR(j+11),b=.225+(j+1)*.283-.013-.019*qR(j+12);
  const t=j/20,r=.66+.213*(1-t)**1.55,p=.156+.107*(1-t)**1.69+.017*(j%2);
  const K=.422+.085*qR(j*11+31);
  const L=Math.min(r-.113,K+.049*qR(j+7));
  const corner=band(L,p,j%2?1:-1);
  stone(corner,a,b,['#a49881','#a19885','#a39882','#a4987f'][j%4],31*j+71,.006);
  // Alternate which wing has the longer key; their short offset joints
  // avoid a repeating full-width horizontal stripe at eye level.
  for(const side of [-1,1]){
   const start=L+.014+(side===1?.028:0),end=r+(side===1?-.012:.022);
   const post=(side===-1)?
     [[-p+.005,-end],[.044,-end+.019],[.034,-start],[-p+.009,-start]]:
     [[start,-.061],[end-.019,-.075],[end,p-.036],[end-.031,p+.009],[start,p+.007]];
   stone(post,a+.005*(side+1),b-.004*qR(j*8),side===-1?'#9b927d':'#a3957d',j*23+87*side,.007);
  }
 }
 stone(band(.848,.245),6.139,6.256,ash,29,.012);
 stone(band(.770,.190),6.265,6.34,'#93856d',4,.01);
 const triangles=d.attach(g);scene.add(g);
 return {lot:21,side:'south-west',courses:21,support,threeDimensionalJoin:true,triangles,originalWallsRetained:true,collisionChanged:false};
}

const trim=(u,y,w,h,cut)=>[[u-w*.5,y],[u+w*.5,y],[u+w*.5,y+h-cut],[u+w*.5-cut,y+h],[u-w*.5+cut,y+h],[u-w*.5,y+h-cut]];
export function fitDyeSouthLoft({d,t,w,h,split,prism,surf}){
 if(Math.abs(w-12.2)>.002||h!==9||split!==3.21)throw Error('Dye rear loft envelope changed '+[w,h,split]);
 const ar=[
  {x:-3.65,y:3.80,w:2.31,h:1.65,cut:.26,cloth:0},
  {x:-.17,y:3.71,w:2.58,h:1.78,cut:.23,cloth:1},
  {x:3.40,y:3.88,w:2.58,h:1.51,cut:.30,cloth:2},
  {x:-2.59,y:6.64,w:2.14,h:1.15,cut:.19,cloth:-1},
  {x: 2.63,y:6.64,w:2.14,h:1.15,cut:.19,cloth:-1},
 ];
 const loft=new T.Shape(p2([[-w/2,split],[w/2,split],[w/2,h],[-w/2,h]]));
 const outlines=ar.map(p=>trim(p.x,p.y,p.w,p.h,p.cut));
 loft.holes=outlines.map(a=>new T.Path(p2(a)));
 d.add('plaster',new T.ExtrudeGeometry(loft,{depth:.392,bevelEnabled:false}).translate(0,0,-.399),C('#aa9a80',31),t,.022);
 const B=(m,x,y,z,w,h,depth,c,k=0)=>d.box(m,w,h,depth,x,y,z,C(c,k),t);
 const P=(m,p,n,f,c,k=0)=>d.add(m,prism(p,n,f),C(c,k),t,.018);
 const Q=(m,a,b,e,f,c,k)=>d.add(m,surf([...a,...b,...e,...f,...a,...b,...e,...f],[0,1,2,0,2,3,4,6,5,4,7,6]),C(c,k),t,.019);
 for(const [j,a] of ar.entries()){
  const {x,y,w,h,cut,cloth}=a,p=outlines[j];
  P('oak',p,-.529,-.472,'#3b3c32',j);
  for(let i=0;i<p.length;i++){
   const u=p[i],v=p[(i+1)%p.length];
   Q('oak',[...u,.115],[...v,.118],[...v,-.463],[...u,-.463],oak,j*73+i);
  }
  const z=.118;
  B('limestone',x,y-.052,z,w+.255,.159,.409,ash,j);
  const jamb=trim(x,y-.058,w+.272,h+.20,cut+.029);
  for(let i=1;i<6;i++){
   const v=p[i],u=p[(i+1)%6],a=jamb[i],b=jamb[(i+1)%6];
   P(i>=2&&i<=4?'limestone':'oak',[v,u,b,a],-.058,.168, i>=2&&i<=4?ash:oak,i+j*17);
  }
  if(cloth>=0){
   const set=[['#765747','#a28361'],['#53645a','#7c8569'],['#816052','#aa8968']][cloth];
   const lo=x-w/2+.19,rr=x+w/2-.19,N=3;
   for(let i=0;i<N;i++){
    const a=lo+i*(rr-lo)/N+.031,b=lo+(i+1)*(rr-lo)/N-.037;
    P('glazedLoft',[[a,y+.115],[b,y+.115],[b,y+h-.256],[a,y+h-.256]],-.382,-.341,'#657160',i+j*31);
    if(i)B('oak',a-.036,y+(h-.16)*.5,-.284,.077,h-.21,.094,oak,i+j);
   }
   const part=cloth===1?-.68:cloth===2?.31:.56,center=x+w*.26*part,span=w*(cloth===2?.62:.50);
   for(let i=0;i<18;i++){
    const L=center-span/2+span*i/18,R=center-span/2+span*(i+1)/18;
    const fold=(u,v)=>-.211+.055*Math.sin((u-center)*16.8)*(.56+.44*v)+.034*Math.sin(v*Math.PI);
    const s=u=>y+h-.241-.166*Math.pow((u-center)/span,2),b=u=>y+.154+.074*Math.cos((u-center)*5.7)+.031*Math.sin(u*18.2);
    Q('linen',[L,b(L),fold(L,1)],[R,b(R),fold(R,1)],[R,s(R),fold(R,0)],[L,s(L),fold(L,0)],set[(i%5===0)?1:0],j*31+i);
   }
  }else{
   for(let i=0;i<8;i++){
    const Y=y+.136+(h-.31)*i/7;
    B('oak',x,Y,-.242,w-.161,.058,.141,oak,i+j*117);
   }
  }
 }
 B('oak',0,3.468,.180,w-.424,.218,.367,oak);
 B('iron',0,3.608,.263,w-.505,.086,.146,copper,91);
 for(const u of [-5.59,-2.09,1.57,5.59]){
  P('limestone',[[u-.192,3.179],[u+.192,3.179],[u+.231,3.382],[u+.171,3.493],[u-.17,3.493],[u-.233,3.381]],-.046,.223,ash,71+u);
  d.bar('oak',[u,3.301,.110],[u,3.499,.271],.125,.144,C(oak,u),t);
 }
 return {lot:28,side:'south',fittedLoftOpenings:5,dyedLengths:3,bearingSockets:4,split,roofRetained:true,lowerEntrancesRetained:true,visualOnly:true};
}
