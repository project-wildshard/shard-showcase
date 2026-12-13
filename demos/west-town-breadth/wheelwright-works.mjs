import * as T from 'three';

// Surveyed facade coordinates are measured locally on each wall. Keep
// loading windows and doorways at their old axes and off the cartway.
const C=(x,k=0)=>new T.Color(x).multiplyScalar(.96+.105*Math.sin(k*13.73));
const poly=(x,r,y,s,h)=>[[x-r,y],[x+r,y],...Array.from({length:17},(_,i)=>[x+r*Math.cos(i*Math.PI/16),s+h*Math.sin(i*Math.PI/16)])];
const wood='#5c4f3f',slate='#616a5e',stone='#a39b86',dark='#383a30';
const Y=x=>new T.Vector2(...x);
const q=(d,t,surf,mat,a,b,c,e,tint,k=0)=>d.add(mat,
 surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),C(tint,k),t,.022);
const box=(d,t,m,x,y,z,w,h,l,c,i=0)=>d.box(m,w,h,l,x,y,z,C(c,i),t);
const solid=(d,t,prism,m,p,z0,z1,c,i=0)=>d.add(m,prism(p,z0,z1),C(c,i),t,.022);

export function fitWheelwrightNorth({d,t,w,h,prism,surf}){
 if(Math.abs(w-12.20)>.002||h!==12)throw Error('Wheelwright north section changed '+[w,h]);
 const split=3.115,Y0=3.58;
 const bays=[
  ...[-3.84,0,3.84].map((x,i)=>({x,r:i===1?1.53:1.41,b:Y0,y:4.21,s:i===1?.49:.35,vent:false})),
  ...[-3.59,0,3.59].flatMap(x=>[
   {x,r:.79,b:7.56,y:8.83,s:.37,vent:false},
   {x,r:.53,b:10.22,y:11.19,s:.18,vent:true}])
 ];
 const outlines=bays.map(p=>poly(p.x,p.r,p.b,p.y,p.s));
 const section=new T.Shape([[-w/2,split],[w/2,split],[w/2,h],[-w/2,h]].map(Y));
 section.holes=outlines.map(p=>new T.Path(p.map(Y)));
 d.add('plaster',new T.ExtrudeGeometry(section,{depth:.342,bevelEnabled:false}).translate(0,0,-.349),C('#9e9985'),t,.02);
 for(const [j,p] of bays.entries()){
  const {x,r,b,y,s,vent}=p,th=j<3?.152:.073,P=outlines[j],A=(angle,k=0)=>[x+(r+k)*Math.cos(angle),y+(s+k)*Math.sin(angle)];
  solid(d,t,prism,'oak',P,-.495,-.468,dark,j);
  for(let i=0;i<P.length;i++){
   const a=P[i],b=P[(i+1)%P.length];
   q(d,t,surf,i>2?'limestone':'oak',[...a,th],[...b,th],[...b,-.454],[...a,-.454],i>2?stone:wood,i+j*31);
  }
  const n=j<3?11:9;
  for(let i=0;i<n;i++){
   const a=(i+.035)*Math.PI/n,b=(i+.965)*Math.PI/n,k=.151+(i===(n-1)/2?.065:0);
   solid(d,t,prism,'limestone',[A(a,0),A(a,k),A(b,k),A(b,0)],-.049,th+.031,stone,i+j*73);
  }
  const B=(...args)=>box(d,t,...args);
  for(const v of [-1,1]){
   for(let i=0;i<4;i++){
    const yy=(y-b)*(i+.5)/4+b;
    B('limestone',x+v*(r+.072),yy,.055,.158,(y-b)/4-.011,.22,stone,i+v*9+j);
   }
  }
  B('limestone',x,b-.068,.051,2*r+.284,.137,.309,stone,j);
  if(vent){
   for(let i=0;i<7;i++)B('oak',x,b+.105+i*(y-b+.045)/7,-.243,r*1.84,.061,.107,wood,i*j+7);
  }else{
   const N=j<3?4:3,lo=x-r+.067,wide=(2*r-.134)/N;
   for(let i=0;i<N;i++){
    const l=lo+i*wide+.033,rr=l+wide-.059;
    const yy=u=>y+s*Math.sqrt(Math.max(0,1-((u-x)/r)**2))-.076;
    solid(d,t,prism,'glazedLoft',[[l,b+.091],[rr,b+.091],[rr,yy(rr)],[(l+rr)*.5,yy((l+rr)*.5)],[l,yy(l)]],-.383,-.347,j<3?'#697668':'#5d6d62',j*7+i);
    if(i>0)B('oak',l-.034,(yy(l)+b)*.5,-.281,.061,yy(l)-b,.113,wood,i*31);
   }
   B('oak',x,b+(y-b)*.55,-.267,2*r-.06,.067,.134,wood,j);
  }
 }
 // The loading light bank shares a projecting oak deck band and only
 // bears at four stone piers, leaving the existing wheel racks in view.
 const B=(...args)=>box(d,t,...args),a=5.93,y=3.372;
 B('oak',0,y,.159,2*a,.193,.458,wood,1);
 B('oak',0,y+.093,.312,2*a,.119,.138,wood,9);
 for(const u of [-5.59,-1.97,1.97,5.59]){
  solid(d,t,prism,'limestone',[[u-.19,2.968],[u+.19,2.968],[u+.225,3.115],[u+.18,3.211],[u-.18,3.211],[u-.225,3.115]],-.05,.189,stone,u);
  d.bar('oak',[u,3.127,.113],[u,3.367,.337],.142,.151,C(wood,u),t);
 }
 B('oak',0,4.945,.072,2*a,.213,.312,wood,22);
 for(const x of [-5.70,-1.88,1.88,5.70])B('oak',x,4.119,.082,.173,1.51,.251,wood,19*x);
 return {lot:14,face:'north',originalLowerBayCount:3,newLoftOpenings:bays.length,corbels:4,openingDepth:.347,outerPlane:.389,roofRetained:true};
}

export function fitWheelwrightSouth({d,t,w,surf,prism}){
 if(Math.abs(w-12.20)>.002)throw Error('Wheelwright south section moved: '+w);
 const a=-5.98,b=5.98,root=4.192,depth=.802;
 const profile=(u,f)=>root-.390*f-.052*Math.sin(Math.PI*f)+.099*Math.sin(Math.PI*(u-a)/(b-a))*(1-.57*f);
 const z=f=>-.043+f*depth;
 let courseTiles=0;
 for(let j=0,N=26;j<N;j++){
  const l=a+(b-a)*j/N,r=a+(b-a)*(j+1)/N;
  for(let i=0;i<4;i++){
   const f=i/4,g=(i+1)/4;
   const P=(x,v,y=0)=>[x,profile(x,v)+y,z(v)];
   q(d,t,surf,'tile',P(l+.011,f,.021),P(r-.010,f,.023),P(r-.010,g,.019),P(l+.011,g,.020),slate,i*97+j);
   q(d,t,surf,'oak',P(l,f,-.057),P(r,f,-.057),P(r,g,-.058),P(l,g,-.058),wood,i*37+j);
   courseTiles++;
  }
  const zz=z(1),U=profile(l,1)-.072,V=profile(r,1)-.072;
  d.bar('oak',[l,U,zz],[r,V,zz],.116,.128,C(wood,j+91),t);
 }
 // Lapped cheeks close the exposed ends and take the furthest rafter.
 for(const x of [a,b]){
  const v=(x===a?1:-1)*.143;
  q(d,t,surf,'oak',[x,profile(x,0)-.049,z(0)],[x,profile(x,1)-.049,z(1)],
    [x,profile(x,1)-.203,z(1)],[x,profile(x,0)-.226,z(0)],wood,81);
  d.bar('oak',[x+v,profile(x,0)-.110,z(0)],[x+v,profile(x,1)-.089,z(1)],.128,.139,C(wood,3),t);
 }
 for(const [j,x] of [-5.67,-3.81,-1.63,1.63,3.81,5.67].entries()){
  const lo=3.18+.023*Math.sin(j*3.36),hi=profile(x,.92)-.129;
  solid(d,t,prism,'limestone',[[x-.135,lo-.118],[x+.136,lo-.118],[x+.206,lo+.192],[x-.205,lo+.192]],-.082,.19,stone,j);
  box(d,t,'oak',x,lo+.22,.061,.174,.52,.218,wood,j);
  const k=f=>[x,lo+(hi-lo)*f**.6,.081+.633*f];
  for(let i=0;i<7;i++){
   const a=k(i/7),b=k((i+1)/7);
   d.bar('oak',a,b,.155-.049*i/7,.156-.056*i/7,C(wood,j*29+i),t);
  }
  d.bar('oak',[x,profile(x,0)-.11,z(0)],[x,profile(x,1)-.08,z(1)],.133,.142,C(wood,j),t);
 }
 return {lot:14,face:'south',shingleQuads:courseTiles,wallSockets:6,visualProjection:.823,lowestNewY:3.04,noWalkwayPosts:true,doorAndWindowsRetained:true};
}
