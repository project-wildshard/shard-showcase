import * as T from 'three';

const C=h=>new T.Color(h);
const rand=k=>{const a=Math.sin(k*81.59+4.1)*38217.31;return a-Math.floor(a);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const vec=ps=>ps.map(p=>new T.Vector2(...p));
const arch=(x,b,r,s,h)=>[[x-r,b],[x+r,b],...Array.from({length:33},(_,j)=>{
 const a=Math.PI*j/32;return [x+r*Math.cos(a),s+h*Math.sin(a)];
})];
const clay=['#aa7157','#6f8882','#997a60','#9e9080'];
const jarProfile=[[.16,0],[.20,.032],[.244,.15],[.251,.28],[.222,.375],[.127,.45],[.111,.512],[.138,.532],[.142,.574],[.104,.574],[.099,.535],[.076,.492]];

export function buildPotteryFront({d,t,w,h,face,prism}) {
 const north=face==='north',top=north?h:4.04;
 if(Math.abs(w-(north?12.2:8.7))>1e-7||h!==7.5)throw Error('Lot 32 footprint changed');
 const limestone=C('#9a8c74'),mortar=C('#7d7567'),oak=C('#504133'),dark=C('#443a30'),wash=C('#b0a08a');
 const windows=[-3.67,0,3.67].map(x=>({x,b:4.55,r:.58,s:5.92,h:.145,type:'window'}));
 const openings=north?[
  {x:0,b:.048,r:.90,s:1.74,h:.90,type:'door'},
  {x:-3.91,b:.60,r:1.30,s:2.09,h:.71,type:'parcel'},
  {x:3.91,b:.60,r:1.30,s:2.09,h:.71,type:'parcel'},
  ...windows
 ]:[-2.44,2.44].map(x=>({x,b:.30,r:1.26,s:2.44,h:1.26,type:'counter'}));
 const profile=(q)=>arch(q.x,q.b,q.r,q.s,q.h);
 const faceShape=new T.Shape(vec(rect(-w/2,0,w/2,top)));
 for(const q of openings)faceShape.holes.push(new T.Path(vec(profile(q))));
 const p=(m,xy,z0,z1,c,i)=>d.add(m,prism(xy,z0,z1),c,t,.018,i);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 d.add('plaster',new T.ExtrudeGeometry(faceShape,{depth:.37,bevelEnabled:false}).translate(0,0,-.382),wash,t,.018);
 let stone=0,jars=0;
 // Coarse local stones and a less weathered soffit establish a readable
 // hierarchy; blocks follow real cutouts and don't run behind glass.
 const base=north?3.27:4.04;
 for(let row=0;row<Math.ceil(base/.30);row++){
  const y=row*.30+.008,y1=Math.min(base-.009,y+.277);
  if(y1-y<.086)continue;
  const holes=openings.filter(q=>q.b<y1+.05&&q.s+q.h+.16>y-.02).map(q=>{
   const r=q.r*Math.sqrt(Math.max(.04,1-(Math.max(0,y-q.s)/(q.h+.04))**2));return [q.x-r-.14,q.x+r+.14];
  }).sort((a,b)=>a[0]-b[0]);
  const bands=[-w/2+.01,...holes.flat(),w/2-.01];
  for(let band=0;band<bands.length-1;band+=2)for(let x=bands[band],j=0;x<bands[band+1]-.09;j++){
   const seed=row*67+j*191+band*19;
   const e=Math.min(bands[band+1],x+.26+.51*rand(seed)),ch=.019+.019*rand(seed+7);
   if(e-x>.089){
    p('limestone',[[x+ch,y],[e-ch,y+.005],[e,y+.057],[e-.016,y1],[x+.013,y1-.004],[x,y+.044]],-.029,.017+.027*rand(seed+15),
     limestone.clone().lerp(mortar,row<2?.37:.06).multiplyScalar(.83+.28*rand(seed+3)),seed);stone++;
   }
   x=e+.012;
  }
 }
 if(north){
  box('limestone',0,3.30,.022,w,.145,.225,limestone);
  box('limestone',0,3.392,.037,w,.063,.266,limestone.clone().lerp(wash,.36));
  box('oak',0,h-.104,.007,w,.145,.21,oak);
 }
 for(const [i,q] of openings.entries()){
  const work=q.type==='parcel'||q.type==='counter',window=q.type==='window',depth=q.type==='counter'?1.19:q.type==='parcel'?.88:.307;
  p(window?'glass':'oak',profile(q),-depth-.041,-depth,window?C('#62655b'):oak,i);
  for(const side of [-1,1]){
   const n=window?4:7,step=(q.s-q.b)/n;
   for(let j=0;j<n;j++)box('limestone',q.x+side*(q.r+.079),q.b+(j+.5)*step,-.052,.169,step-.014,.269,limestone.clone().lerp(wash,.28).multiplyScalar(.89+.23*rand(i*101+j*31+side)));
   if(work)box('limestone',q.x+side*(q.r+.014),(q.b+q.s)/2,-(depth+.23)*.5,.049,q.s-q.b,depth-.21,mortar);
  }
  const n=window?11:19;
  const edge=(a,s)=>[q.x+(q.r+s)*Math.cos(a),q.s+(q.h+s)*Math.sin(a)];
  for(let j=0;j<n;j++){
   const a=(j+.032)*Math.PI/n,b=(j+.968)*Math.PI/n,k=j===(n-1)/2?.197:.144;
   p('limestone',[edge(a,0),edge(a,k),edge(b,k),edge(b,0)],work?-depth+.01:-.15,.053+.024*rand(i*197+j),limestone.clone().lerp(wash,.34).multiplyScalar(.86+.26*rand(i*239+j*7)),j);
  }
  box('limestone',q.x,q.b-.041,work?-(depth-.16)*.5:.009,q.r*2+.29,.115,work?depth+.09:.28,limestone);
  if(!work){
   const bars=window?7:13;
   for(let j=0;j<bars;j++){
    const u=(2*(j+.5)/bars-1)*q.r,head=q.s+q.h*Math.sqrt(1-(u/q.r)**2);
    if(window&&j%3!==0)continue;
    box('oak',q.x+u,(q.b+head)*.5,-.214,window?.052:q.r*2/bars-.01,head-q.b-.025,.07,oak.clone().multiplyScalar(.88+.21*rand(i*54+j)));
   }
   box('iron',q.x,q.b+(q.s-q.b)*.71,-.163,q.r*1.9,.046,.039,dark);
   continue;
  }
  const sill=north?1.13:1.135;
  // Substantial worn counter faces close the inset at street level.
  const counter=rect(q.x-q.r+.03,sill-.109,q.x+q.r-.03,sill);
  p('oak',counter,-.61,-.252,oak,i*31);
  for(let j=0;j<11;j++){
   const X=(q.r*2-.12)/11;
   box('oak',q.x+(j-5)*X,(q.b+sill-.105)*.5,-.30,X-.012,sill-.105-q.b,.075,oak.clone().multiplyScalar(.81+.32*rand(i*77+j*23)));
  }
  for(const [row,y] of [sill+.025,1.79,2.37].entries()){
   const z=row===0?-.47:-depth+.14;
   if(row)box('oak',q.x+(i%2?.12:-.08),y-.044,z,q.r*1.66,.086,.34,oak);
   for(let j=0;j<(row===2?3:4);j++){
    const seed=i*831+row*71+j*21,v=rand(seed),a=.56+.40*v,b=.56+.32*rand(seed+7),cx=q.x+(j-(row===2?1:1.5))*.47+.074*(rand(seed+5)-.5);
    const jar=new T.LatheGeometry(vec(jarProfile),14).scale(a,b,a).translate(cx,y,z+.062*(j%2));
    d.add('tile',jar,C(clay[(j+i+row)%4]).multiplyScalar(.96+.10*v),t,.018,seed);jars++;
   }
  }
 }
 return {lot:32,face,stone,jars,retainedDoorAxis:north?0:null,workingBays:2,maximumProjection:north?.17:.126,collisionChanged:false};
}
