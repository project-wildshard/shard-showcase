import * as T from 'three';

const C=s=>new T.Color(s),V=([x,y])=>new T.Vector2(x,y);
const rand=k=>{const z=Math.sin(k*79.123+.51)*43758.5453;return z-Math.floor(z);};
const rectangle=(a,b,y,h)=>[[a,y],[b,y],[b,h],[a,h]];

export function buildMarketWeaversCorner({d,t,w,side,holes,prism,surf,lowerOnly=false}){
 const north=side==='north',salt=north?1708:528;
 if(!north&&side!=='west')throw Error('Unsupported weavers street face');
 if(Math.abs(w-(north?13.12:12.12))>.017)throw Error('Weavers lot width changed');
 const y0=3.32,y1=5.96,y2=8.72,left=-w*.5+.019,right=w*.5-.019;
 const mortar=C('#a99a83'),limestone=C(north?'#a39882':'#aa9b81'),lift=C('#c3b598'),
  oak=C('#66533d'),sap=C('#877053'),limed=C('#cac0a2'),slate=C('#5a6863');
 const slot=holes.map(poly=>({
  a:Math.min(...poly.map(([x])=>x)),b:Math.max(...poly.map(([x])=>x)),
  f:Math.min(...poly.map(([,y])=>y)),h:Math.max(...poly.map(([,y])=>y)),
  poly,
 }));
 if(slot.length!==(lowerOnly?1:north?7:8)||slot.filter(q=>q.h<y0).length!==(north?1:2))throw Error('New plinth would cross an original aperture');
 const cast=(m,path,a,b,col)=>d.add(m,prism(path,a,b),col,t,.021);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const spans=(a,b,y,h,margin)=>{
  let s=[[a,b]];
  for(const q of slot)if(h>q.f-.072&&y<q.h+.065)s=s.flatMap(([lo,hi])=>{
   if(q.a-margin>=hi||q.b+margin<=lo)return [[lo,hi]];
   return [[lo,Math.min(hi,q.a-margin)],[Math.max(lo,q.b+margin),hi]].filter(([l,r])=>r-l>.088);
  });
  return s;
 };
 const panel=(bottom,top,front,back,m,col)=>{
  const shape=new T.Shape(rectangle(left,right,bottom,top).map(V));
  for(const q of slot)if(q.f>=bottom&&q.h<=top)shape.holes.push(new T.Path(q.poly.map(V)));
  d.add(m,new T.ExtrudeGeometry(shape,{depth:front-back,bevelEnabled:false}).translate(0,0,back),col,t,.010);
 };
 // A visibly load-bearing limestone ground storey and a recessed warm
 // loft skin. Glazing, door and lintel seats remain the original ones.
 panel(.013,y0,.017,-.067,'limestone',mortar);
 if(!lowerOnly)panel(y0,y2,.031,-.038,'plaster',limed);
 let stones=0,studs=0,slates=0;
 const ys=[.023,.271,.529,.830,1.13,1.39,1.67,1.97,2.23,2.52,2.84,3.105,3.31];
 for(let j=0;j<ys.length-1;j++){
  for(let x=left,i=0;x<right-.093;i++){
   const k=salt+j*833+i*719;
   const r=Math.min(right,x+.43+.68*rand(k)+(j%2?.11:0)*(i===0?1:0));
   const y=ys[j],h=ys[j+1];
   for(const [a,b] of spans(x,r,y,h,.171)){
    const c=.020+.014*rand(k+11),d0=.022+.013*rand(k+57);
    const path=[[a+c,y+d0],[b-c,y+.018],[b,y+.055],[b-.005,h-.047],[b-c,h-.016],[a+c,h-.022],[a,h-.067],[a+.003,y+.066]];
    cast('limestone',path,-.011,.062+.049*rand(k+171),
     limestone.clone().lerp(lift,.13+.46*rand(k+218)).multiplyScalar(.84+.27*rand(k+93)));stones++;
   }
   x=r+.012;
  }
 }
 if(lowerOnly)return {side,stones,lowerOpenings:1};
 for(const [j,ht] of [y0,y1,y2].entries()){
  box('oak',0,ht,.133,w-.039,j===0?.225:.149,.264,oak.clone().multiplyScalar(j===0?.81:.97));
 }
 for(const [b,h] of [[y0+.095,y1-.048],[y1+.047,y2-.073]]){
  for(const q of [left+.115,-w*.151,w*.149,right-.115]){
   const path=[[q-.102,b],[q+.096,b],[q+.080,h],[q-.090,h]];
   if(spans(q-.105,q+.104,b,h,.132).length!==1||slot.some(z=>z.f<h&&z.h>b&&q>z.a-.15&&q<z.b+.15))continue;
   cast('oak',path,.027,.186,oak);studs++;
  }
  for(const sign of [-1,1]){
   const x=sign*(w*.5-.21),q=x-sign*.85;
   if(slot.some(a=>a.f<b+.80&&a.h>b&&Math.min(q,x)<a.b+.16&&Math.max(q,x)>a.a-.16))continue;
   d.bar('oak',[x,b+.72,.108],[q,b+.031,.108],.129,.129,sap,t);studs++;
  }
 }
 // Chamfered split-slates bind both elevations at a common datum. Keep the
 // outer edge within the unused 0.44 m inside the original lot lines.
 const n=Math.ceil(w/.268);
 for(let j=0;j<n;j++){
  const a=left+(right-left)*j/n+.005,b=left+(right-left)*(j+1)/n-.006;
  const low=(north?3.286:3.394)+.011*(rand(j*113+salt)-.5),near=.028;
  const far=.386+.016*(rand(j*743)-.5),top=north?3.396:3.628;
  const xyz=[a,low,far,b-.006,low,far,b,top,near,a+.006,top,near];
  d.add('tile',surf(xyz,[0,1,2,0,2,3]),slate.clone().multiplyScalar(.81+.26*rand(j*827+salt)),t,.022);slates++;
 }
 for(let j=0;j<Math.floor(w/.99);j++){
  const x=left+.32+j*.99;
  if(slot.some(a=>a.h>=3.14&&a.f<3.42&&x>=a.a-.15&&x<=a.b+.15))continue;
  cast('oak',[[x-.075,3.18],[x+.075,3.18],[x+.123,3.416],[x-.119,3.416]],-.064,.205,oak);
 }
 return {side,retainedOpenings:slot.length,slateBackTop:north?3.396:3.628,lowerOpenings:slot.filter(q=>q.h<y0).length,stones,studs,slates,maximumProjection:.394};
}
