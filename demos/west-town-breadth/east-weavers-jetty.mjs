import * as T from 'three';

// The East Ward return is a distinct cantilevered weaving loft: the stone
// ground floor, projecting timber upper floor and slate drip line meet.
const C=s=>new T.Color(s),vec=p=>p.map(q=>new T.Vector2(...q));
const rand=k=>{const s=Math.sin(k*71.3+.78)*27188.39;return s-Math.floor(s);};
const rect=(x,y,w,h)=>[[x-w*.5,y],[x+w*.5,y],[x+w*.5,y+h],[x-w*.5,y+h]];
export function frameEastWeaversJetty({d,t,lot,width,prism,surf}){
 if(lot.h!==9||lot.x1!==-77||Math.abs(width-12.12)>1e-7)throw Error('East Ward return moved');
 const lime=C('#a39475'),dark=C('#5d4936'),oak=C('#775943'),ivory=C('#b1a388'),
  stone=C('#918875'),rust=C('#6b5b49'),glazing=C('#344442'),tile=C('#5d6763');
 const B=(m,x,y,z,w,h,depth,c)=>d.box(m,w,h,depth,x,y,z,c,t);
 const P=(m,p,b,f,c)=>d.add(m,prism(p,b,f),c,t,.020);
 const apertures=[-3.58,0,3.40].map((x,i)=>({x,y:1.35+(i%2)*.09,w:1.64,h:1.18}));
 const upper=[4.40,6.59].flatMap((y,j)=>[-3.76,-1.25,1.21,3.74].map((x,i)=>({x,y:y+(i%2)*.042,w:i%2?1.17:1.27,h:j?1.42:1.34})));
 const out=(b,h,holes,front,back,c,m)=>{
  const shape=new T.Shape(vec(rect(0,b,width,h-b)));
  for(const q of holes)shape.holes.push(new T.Path(vec(rect(q.x,q.y,q.w,q.h))));
  d.add(m,new T.ExtrudeGeometry(shape,{depth:front-back,bevelEnabled:false}).translate(0,0,back),c,t,.013);
 };
 const jetty=3.74;
 out(0,jetty,apertures,-.006,-.33,stone,'limestone');
 out(jetty,lot.h,upper,.174,-.29,lime,'plaster');
 let stones=0;
 for(let row=0;row<10;row++){
  const y=row*jetty/10,v=(row+1)*jetty/10;
  const cuts=apertures.filter(a=>a.y-.135<v&&a.y+a.h+.135>y).flatMap(a=>[a.x-a.w*.5-.17,a.x+a.w*.5+.17]);
  const edges=[-width*.5+.007,...cuts,width*.5-.007];
  for(let i=0;i<edges.length;i+=2)for(let x=edges[i],j=0;x<edges[i+1]-.091;j++){
   const k=randomStone(row,i,j),h=Math.min(x+.39+.64*k,edges[i+1]),a=x+.013,b=h-.01;
   if(b>a+.057){
    P('limestone',[[a+.031,y+.015],[b-.026,y+.009],[b,y+.066],[b-.018,v-.017],[a+.025,v-.022],[a,y+.06]],-.04,.026+.034*k,stone.clone().lerp(rust,.18*k).multiplyScalar(.86+.25*k));
    stones++;
   }
   x=h;
  }
 }
 // Posts and pegged braces are continuous into the jetty beam, rather
 // than separate trim floating on the brickwork.
 for(const y of [3.86,6.31,8.83])B('oak',0,y,.180,width+.012,y===3.86?.225:.164,.229,dark);
 for(const [lo,hi] of [[3.86,6.31],[6.31,8.83]]){
  for(const x of [-5.96,-2.54,0,2.45,5.96]){
   B('oak',x,(lo+hi)*.5,.186,.146,hi-lo,.164,dark);
   for(const y of [lo+.18,hi-.18])B('oak',x,y,.277,.062,.062,.025,oak);
  }
  for(const sign of [-1,1])for(const x of [2.45,5.96]){
   const u=sign*x,v=u-sign*.54;
   d.bar('oak',[u,lo+.58,.241],[v,lo+.025,.241],.108,.117,oak,t);
   d.bar('oak',[u,hi-.58,.242],[v,hi-.025,.242],.103,.107,oak,t);
  }
 }
 for(const u of [-5.61,-3.69,-1.85,0,1.91,3.71,5.65]){
  const p=[[u-.105,3.08],[u+.105,3.08],[u+.178,3.73],[u-.178,3.73]];
  P('oak',p,-.047,.089,dark);
  d.bar('oak',[u,3.23,.028],[u,3.78,.244],.121,.16,oak,t);
 }
 for(const q of upper){
  const {x,y,w,h}=q;
  P('glass',rect(x,y,w,h),-.125,-.074,glazing);
  for(const s of [-1,1])B('oak',x+s*(w*.5+.048),y+h*.5,.202,.111,h+.084,.182,oak);
  B('oak',x,y+h+.05,.194,w+.25,.136,.164,dark);
  B('oak',x,y-.053,.215,w+.32,.105,.245,dark);
  B('oak',x,y+h*.49,.011,.066,h,.066,oak);
  B('oak',x,y+h*.52,.021,w,.054,.071,oak);
 }
 for(const q of apertures){
  const {x,y,w,h}=q;
  P('oak',rect(x,y,w,h),-.316,-.255,dark);
  B('limestone',x,y-.050,.045,w+.28,.095,.229,ivory);
  B('limestone',x,y+h+.062,.068,w+.37,.174,.221,ivory);
  for(const k of [-1,1])B('limestone',x+k*(w*.5+.061),y+h*.5,.039,.148,h,.189,ivory);
  for(let j=0;j<11;j++){
   const f=(j+.5)/11-.5;
   B('oak',x+f*w,y+h*.5,-.207,w/11-.012,h*.91,.055,dark.clone().lerp(C('#535e4c'),rand(j*187+x)*.56));
  }
  for(const e of [.28,.76])B('iron',x,y+h*e,-.174,w*.92,.042,.022,tile);
 }
 // Little split slates turn the timber jetty into a readable shadow line.
 for(let j=0;j<36;j++){
  const x=(j+.5)*width/36-width*.5,w=width/36-.012;
  d.add('tile',surf([x-w*.5,3.81,.339,x+w*.5,3.81,.339,x+w*.5,4.02,.036,x-w*.5,4.02,.036],[0,1,2,0,2,3]),tile.clone().multiplyScalar(.81+.22*rand(j*124)),t);
 }
 return {jetty:true,closedDeepOpenings:upper.length+apertures.length,cutFoundationBlocks:stones,centreDoor:false,publicFloorChanged:false};
}
const randomStone=(r,i,j)=>rand(r*877+i*221+j*53);
