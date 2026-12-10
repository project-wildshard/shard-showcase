import * as T from 'three';

const C=h=>new T.Color(h),P=([x,y])=>new T.Vector2(x,y);
const R=n=>{const a=Math.sin(n*47.184+11.3)*43718.37;return a-Math.floor(a);};
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const cut=(d,t,w,h,y,holes,z,room,tone)=>{
 const outline=new T.Shape(rect(0,y,w,h-y).map(P));
 for(const q of holes)outline.holes.push(new T.Path(q.map(P)));
 d.add(room,new T.ExtrudeGeometry(outline,{depth:.41,bevelEnabled:false}).translate(0,0,z-.41),tone,t,.015);
};
function stones({d,t,prism,w,start,end,c,holes=[]}){
 let count=0;
 for(let y=start,r=0;y<end-.085;y+=.277,r++){
  let x=-w*.5+.008,j=0;
  while(x<w*.5-.095){
   const s=r*383+j++*51,xx=Math.min(w*.5-.008,x+.34+.31*R(s));
   const y1=Math.min(end,y+.255),ch=.017+.024*R(s+991);
   if(xx-x>.098&&!holes.some(a=>x<a.x+a.w*.5+.076&&xx>a.x-a.w*.5-.076&&y1>a.y-.090&&y<a.y+a.h+.085)){
    d.add('limestone',prism([[x+ch,y+.010],[xx-ch,y+.007],[xx,y+.053],[xx-.014,y1-.016],[x+ch,y1],[x,y+.083]],-.034,.047+.064*R(s+98)),c.clone().multiplyScalar(.84+.24*R(s+38)),t,.022);
    count++;
   }
   x=xx+.011;
  }
 }
 return count;
}
export function pumpUpperWorks({d,t,w,h,prism}){
 const start=3.56,tone=C('#a29e8a'),stone=C('#b0a391'),steel=C('#4d564c'),oak=C('#555449');
 // One two-storey engine-room volume, rather than six domestic windows.
 const all=[
  {x:-w*.213,y:4.02,w:1.56,h:2.76},{x:0,y:4.02,w:1.78,h:3.11},{x:w*.213,y:4.02,w:1.56,h:2.76},
  ...[-w*.223,0,w*.223].map(x=>({x,y:7.81,w:1.30,h:.62,vent:true}))
 ];
 const shape=q=>{
  if(q.vent)return rect(q.x,q.y,q.w,q.h);
  const {x,y,w,h}=q,a=x-w/2,b=x+w/2,j=.24;
  return [[a,y],[b,y],[b,y+h-j],[b-j,y+h],[a+j,y+h],[a,y+h-j]];
 };
 cut(d,t,w,h,start,all.map(shape),-.055,'limestone',tone);
 const box=(m,x,y,z,width,height,k,col)=>d.box(m,width,height,k,x,y,z,col,t);
 let panels=0;
 for(const [i,q] of all.entries()){
  const {x,y,w,h}=q;
  const back=q.vent?steel.clone().multiplyScalar(.58):C('#4c5b50').lerp(C('#847c5b'),i*.13);
  d.add(q.vent?'oak':'glass',prism(shape(q),-.48,-.435),back,t,.011);
  for(const j of [-1,1]){
   box('limestone',x+j*(w*.5+.065),y+h*.5,.018,.138,h+.139,.181,stone);
   box('oak',x+j*(w*.5-.042),y+h*.5,-.260,.081,h-.013,.151,oak);
  }
  box('limestone',x,y-.042,.049,w+.32,.122,.249,stone);
  box('limestone',x,y+h+.048,.032,w+.338,.144,.221,stone.clone().multiplyScalar(1.025));
  if(q.vent){
   for(let j=0;j<7;j++)d.add('oak',new T.BoxGeometry(w-.073,.049,.108).rotateX(-.51).translate(x,y+.068+j*(h-.131)/6,-.231),oak.clone().multiplyScalar(.75+.25*R(i*84+j)),t);
  }else{
   for(const a of [-.271,0,.271])box('oak',x+a*w,y+h*.5,-.275,a===0?.071:.046,h-.063,.156,oak);
   for(const a of [.224,.526,.804])box('iron',x,y+a*h,-.24,w-.074,.037,.103,steel);
   for(let r=0;r<4;r++)for(let c=0;c<4;c++){
    const vary=R(i*171+r*71+c);
    const width=(c===0||c===3?.219:.260)*w;
    box('glass',x+(c-1.5)*w*.238,y+(r+.5)*h*.232+.040,-.397,width*.92,h*.204,.034,back.clone().multiplyScalar(.73+.44*vary));
    panels++;
   }
  }
 }
 let blocks=0;
 for(const edge of [-1,1]){
  const edgeWidth=w*.105,frame=t.clone().multiply(new T.Matrix4().makeTranslation(edge*(w-edgeWidth)/2,0,.048));
  blocks+=stones({d,t:frame,prism,w:edgeWidth,start:3.59,end:8.83,c:stone.clone().lerp(tone,.44)});
  box('limestone',edge*(w*.5-.29),8.78,.09,.62,.224,.239,stone);
 }
 for(const y of [3.557,7.45,8.80])box('limestone',0,y,.092,w-.02,.17,.298,stone.clone().lerp(tone,.63));
 return {lot:34,face:'east',engineHallLights:3,clerestoryVents:3,panels,blocks,lowerDoorsRetained:2,roofRetained:true};
}
export function sawyerNorthWing({d,t,w,h,s,prism,frontWall}){
 const start=3.49,oak=C('#504234'),lime=C('#a99578'),red=C('#664832'),stone=C('#a18e72'),dark=C('#3f4940');
 frontWall(d,w,start,t,{...s,sets:[]},{doors:true});
 // The central loading room stands forward of its two thinner wings.
 // Shape changes across both storeys rather than repeating window decals.
 const lets=[
  {x:-w*.302,y:4.12,w:1.31,h:2.19},{x:.12,y:4.05,w:2.26,h:2.53},{x:w*.312,y:4.21,w:1.25,h:2.03},
  {x:-w*.264,y:7.55,w:1.57,h:1.67},{x:w*.282,y:7.69,w:1.68,h:1.52},
 ];
 const half=w*.176,frame=(x,z)=>t.clone().multiply(new T.Matrix4().makeTranslation(x,0,z));
 const rooms=[[-w*.5,-half,-.084],[ -half,half,.149],[half,w*.5,-.053]];
 for(const [lo,hi,z] of rooms){
  const mid=(lo+hi)/2;
  const inRoom=lets.filter(q=>q.x>lo&&q.x<hi);
  if(inRoom.some(q=>q.x-q.w/2<lo+.04||q.x+q.w/2>hi-.04))throw Error('Sawyer window overlaps the adjoining wall');
  const holes=inRoom.map(q=>rect(q.x-mid,q.y,q.w,q.h));
  cut(d,frame(mid,0),hi-lo,h,start,holes,z,'plaster',lime);
 }
 const box=(m,x,y,z,width,height,k,col)=>d.box(m,width,height,k,x,y,z,col,t);
 for(const [i,q] of lets.entries()){
  const {x,y,w,h}=q,main=i===1,z=main?.149:x<0?-.084:-.053;
  d.add(main?'oak':'glass',prism(rect(x,y,w,h),z-.421,z-.371),main?red.clone().multiplyScalar(.67):dark,t);
  for(const k of [-1,1])box('oak',x+k*(w*.5+.058),y+h*.5,z+.031,.14,h+.212,.20,oak);
  box('limestone',x,y-.063,z+.055,w+.31,.133,.27,stone);
  box('oak',x,y+h+.046,z+.065,w+.32,.171,.26,oak);
  if(main){
   for(let j=0;j<12;j++){
    const xx=x+(j-5.5)*w*.078;
    box('oak',xx,y+h*.5,z-.242,w*.074,h-.058,.077,red.clone().multiplyScalar(.75+.26*R(j*73)));
    box('iron',xx,y+.82,z-.174,.043,.043,.039,C('#675947'));
   }
   for(const v of [.58,1.56])box('oak',x,y+v,z-.194,w-.071,.085,.069,red);
  }else{
   for(const k of [-.31,0,.31])box('oak',x+k*w,y+h*.5,z-.25,.067,h-.029,.095,oak);
   box('oak',x,y+.55*h,z-.243,w-.03,.039,.068,oak);
  }
 }
 for(const [i,[lo,hi,z]] of rooms.entries()){
  const a=lo+.144,b=hi-.144,w=b-a;
  for(const y of [3.57,7.28,10.16]){
   const hi=y===7.28?.178:.217;
   box('oak',(a+b)*.5,y,z+.075,w+.282,hi,.233,oak.clone().multiplyScalar(.86+.09*i));
  }
  for(const x of [a,b]){
   box('oak',x,6.88,z+.053,.142,6.38,.206,oak);
   const k=x<(a+b)*.5?1:-1;
   d.bar('oak',[x,3.64,z+.062],[x+k*.54,4.28,z+.062],.123,.143,oak,t);
  }
 }
 for(const x of [-half+.29,half-.29]){
  d.add('limestone',prism([[x-.111,3.08],[x+.105,3.08],[x+.199,3.5],[x-.201,3.5]],-.023,.206),stone,t);
 }
 return {lot:36,face:'north',insetTradeBays:5,offsets:rooms.map(r=>r[2]),originalDoorAxis:[0,0],maxProjection:.341,roofRetained:true};
}
