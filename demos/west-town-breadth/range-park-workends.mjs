import * as T from 'three';
const C=x=>new T.Color(x);
const rng=k=>{const x=Math.sin(k*91.233+.87)*9136.51;return x-Math.floor(x);};
const rect=(x,a,y,b)=>[[x,a],[y,a],[y,b],[x,b]];
const V=p=>new T.Vector2(...p);
const arch=(u,l,h,r,v)=>[[u-r,l],[u+r,l],...Array.from({length:21},(_,i)=>{
 const a=Math.PI*i/20;return [u+Math.cos(a)*r,h+Math.sin(a)*v];
})];

export function buildHallNorthWorkbase({d,t,w,h,s,frontWall,prism}){
 if(s.id!==39||h!==3.28||w!==14.2)throw Error('Unexpected Park Hall workbase');
 const limestone=C('#909181'),lime=C('#a9a389'),timber=C('#595444'),iron=C('#494e43');
 const niches=[{u:-4.44,r:1.41,lo:.69,sp:2.02,v:.51},{u:4.12,r:1.57,lo:.76,sp:1.94,v:.58}];
 const solid=(m,p,a,b,col,k)=>d.add(m,prism(p,a,b),col,t,.018,k);
 const box=(m,L,H,D,x,y,z,c)=>d.box(m,L,H,D,x,y,z,c,t);
 frontWall(d,w,h,t,s,{doors:true,back:true,serviceFace:{cuts:niches.map(q=>arch(q.u,q.lo,q.sp,q.r,q.v))},foundation:()=>{
  for(let row=0;row<9;row++){
   const a=.04+row*.338,b=a+.32;
   for(let x=-w*.5+.012,j=0;x<w*.5-.12;j++){
    const k=39*89+j*41+row*77,u=Math.min(x+.55+.43*rng(k),w*.5-.013);
    if(![...niches,{u:0,r:.91,lo:.04,sp:1.74,v:.90}].some(q=>a<q.sp+q.v+.22&&b>q.lo-.065&&x<q.u+q.r+.16&&u>q.u-q.r-.16)){
     solid('limestone',[[x+.024,a+.008],[u-.030,a],[u,b-.043],[u-.058,b],[x+.038,b-.009],[x,a+.051]],-.089,.064+.041*rng(k+9),limestone.clone().lerp(lime,.29+.23*rng(k+6)),k);
    }
    x=u+.017;
   }
  }
 }});
 for(const [i,q] of niches.entries()){
  const {u,r,lo,sp,v}=q;
  solid('oak',arch(u,lo,sp,r,v),-.323,-.292,C('#3c4035'),77+i);
  for(const side of [-1,1])for(let k=0;k<4;k++){
   const l=lo+k*(sp-lo)/4,h=lo+(k+1)*(sp-lo)/4, x=u+side*(r+.096);
   solid('limestone',[[x-.10,l+.008],[x+.089,l+.011],[x+.109,h-.015],[x-.089,h-.018]],-.252,.085+.045*rng(i*72+k+side),lime.clone().multiplyScalar(.88+.24*rng(k*49+i)),i*72+k+side);
  }
  for(let k=0;k<17;k++){
   const a=(k+.05)*Math.PI/17,b=(k+.95)*Math.PI/17,f=k===8?.25:.183;
   const P=(x,theta)=>[u+(r+x)*Math.cos(theta),sp+(v+x)*Math.sin(theta)];
   solid('limestone',[P(0,a),P(f,a),P(f,b),P(0,b)],-.255,.107+.038*rng(k*16+i),lime.clone().multiplyScalar(.84+.33*rng(k*51+i)),i*75+k);
  }
  solid('limestone',[[u-r-.192,lo-.15],[u+r+.20,lo-.15],[u+r+.142,lo+.016],[u-r-.123,lo+.024]],-.225,.284,limestone.clone().lerp(lime,.45),86+i);
  const n=12;
  for(let j=0;j<n;j++){
   const t0=2*(j+.5)/n-1, x=u+r*t0, cap=sp+v*Math.sqrt(1-t0*t0)-.064;
   solid('oak',rect(x-r/n+.011,lo+.018,x+r/n-.011,cap),-.239,-.178,timber.clone().multiplyScalar(.74+.40*rng(i*92+j*37)),i*384+j);
  }
  for(const y of [lo+.44,sp-.27])box('iron',2*r-.16,.052,.05,u,y,-.139,iron);
 }
 return {lot:39,face:'north',recessedWorkShutters:2,openingDepth:.30,retainsCentralDoor:true,projection:.284,nativeCollisionChanged:false};
}

export function buildRangeEastWorkend({d,t,w,h,s,frontWall,prism}){
 if(s.id!==44||Math.abs(w-9.04)>.001||h!==10.5)throw Error('Unexpected Range end envelope');
 const stone=C('#938977'),chalk=C('#b1a288'),oak=C('#574a3c');
 const vents=[{u:-2.00,r:1.18,lo:1.12,sp:2.43,v:.29},{u:1.51,r:1.43,lo:1.20,sp:2.29,v:.45}];
 const box=(m,L,H,D,x,y,z,c)=>d.box(m,L,H,D,x,y,z,c,t);
 const solid=(m,p,a,b,c,k)=>d.add(m,prism(p,a,b),c,t,.021,k);
 frontWall(d,w,h,t,s,{short:true,doors:false,serviceFace:{cuts:vents.map(q=>arch(q.u,q.lo,q.sp,q.r,q.v))}});
 for(const [i,{u,r,lo,sp,v}] of vents.entries()){
  solid('oak',arch(u,lo,sp,r,v),-.344,-.291,C('#38382e'),44+i);
  for(const x of [u-r-.09,u+r+.09])for(let j=0;j<4;j++)box('limestone',.192,(sp-lo)/4-.015,.27,x,lo+(j+.5)*(sp-lo)/4,.014,stone.clone().lerp(chalk,.19+.49*rng(j+i*6+x)));
  for(let j=0;j<15;j++){
   const a=Math.PI*(j+.056)/15,b=Math.PI*(j+.944)/15,e=j===7?.24:.161;
   const P=(x,q)=>[u+(r+x)*Math.cos(q),sp+(v+x)*Math.sin(q)];
   solid('limestone',[P(0,a),P(e,a),P(e,b),P(0,b)],-.16,.13+.028*rng(i*22+j),chalk.clone().multiplyScalar(.83+.28*rng(i*99+j)),i*18+j);
  }
  for(let j=0;j<9;j++){
   const y=lo+.076+j*.143,w1=2*r*Math.sqrt(Math.max(.1,1-Math.pow(Math.max(0,y-sp)/v,2)))-.092;
   d.add('oak',new T.BoxGeometry(w1,.092,.111).rotateX(-.34).translate(u,y,-.213),oak.clone().multiplyScalar(.76+.46*rng(i*37+j*19)),t,.018,120+i*27+j);
  }
  solid('limestone',[[u-r-.193,lo-.161],[u+r+.193,lo-.166],[u+r+.139,lo+.023],[u-r-.135,lo+.019]],-.20,.247,stone.clone().lerp(chalk,.44),148+i);
 }
 return {lot:44,face:'east',recessedVentCount:2,openingDepth:.30,maximumProjection:.247,nativeCollisionChanged:false};
}

export function buildRangeLoadingRoof({d,t,surf}){
 const width=7.44,depth=.427,rows=4,x0=-width*.5;
 const slate=C('#5e675f'),edge=C('#776d5c'),wood=C('#50443b');
 const y=(x,z)=>3.61-.32*z/depth-.052*(x/3.72)**2;
 const surface=(m,P,c,k)=>d.add(m,surf(P.flat(),[0,2,1,2,3,1]),c,t,.015,k);
 surface('oak',[[x0,y(x0,.012)-.038,.012],[-x0,y(-x0,.012)-.038,.012],[x0,y(x0,depth)-.038,depth],[-x0,y(-x0,depth)-.038,depth]],wood,44);
 for(let j=0;j<rows;j++){
  const a=.012+j*(depth-.012)/rows,b=a+(depth-.012)/rows+.012;
  for(let x=x0,i=0;x<-x0-.03;i++){
   const k=i*57+j*91, r=Math.min(-x0,x+.24+.14*rng(k)+(i===0&&j%2?.08:0)), z=Math.min(depth,b+.007*rng(k+20));
   surface('tile',[[x,y(x,a)+.009,a],[r-.006,y(r,a)+.009,a],[x+.009,y(x,z)-.014,z],[r-.01,y(r,z)-.015,z]],slate.clone().lerp(edge,.09+.26*rng(k+17)).multiplyScalar(.86+.26*rng(k+9)),k);
   x=r;
  }
 }
 for(const x of [-3.54,-2.19,2.19,3.54]){
  d.bar('oak',[x,2.98,.036],[x,3.273,.391],.121,.095,wood,t);
  d.bar('oak',[x,2.90,.029],[x,3.48,.037],.115,.101,wood,t);
 }
 for(let i=0;i<8;i++){
  const x=x0+i*width/8,r=x+width/8;
  d.bar('iron',[x,y(x,depth)-.032,depth],[r,y(r,depth)-.032,depth],.056,.071,slate,t);
 }
 return {width,rows,projection:depth,bearingBrackets:4,nativeCollisionChanged:false};
}
