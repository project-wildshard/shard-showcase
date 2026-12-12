import * as T from 'three';
const C=x=>new T.Color(x),V=p=>new T.Vector2(...p);
const R=k=>{const r=Math.sin(k*71.523+3.32)*48973.73;return r-Math.floor(r);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
function kit(d,t,prism,surf,i){
 const tone=c=>c.clone().multiplyScalar(.84+.28*R(i));
 const p=(m,g,a,b,c)=>d.add(m,prism(g,a,b),tone(c),t,.014,i++);
 const box=(m,x,y,z,w,h,k,c)=>p(m,rect(x-w/2,y-h/2,x+w/2,y+h/2),z-k/2,z+k/2,c);
 const quad=(m,a,b,c,e,colour,rev=false)=>d.add(m,surf([...a,...b,...c,...e],rev?[0,2,1,0,3,2]:[0,1,2,0,2,3]),tone(colour),t,.019,i++);
 const beam=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,tone(c),t);
 return {p,box,quad,beam};
}

// The East opening is a closed storage grille, not a shop trigger. A
// pair of timber crossheads replace one dummy panel and a long blind bay.
export function mercerEastLower({d,t,w,h,s,loft,stock,prism,surf}){
 if(s.id!==3||Math.abs(w-11.28)>.03||h!==7)throw Error('Unexpected mercer east footprint '+[w,h]);
 const {p,box,beam}=kit(d,t,prism,surf,30081);
 const wood=C('#655044'),post=C('#7d6953'),ash=C('#969179'),stone=C('#b1a48d'),dark=C('#3e4237'),iron=C('#5d6050');
 const cut=(x,r,y,H)=>[[x-r,y],[x+r,y],[x+r,H-.16],[x+r-.15,H],[x-r+.15,H],[x-r,H-.16]];
 const bays=[{x:-3.02,r:1.66,y:.96,H:2.63,columns:9},{x:1.04,r:1.28,y:.94,H:2.56,columns:7}];
 const q=bays.map(({x,r,y,H})=>cut(x,r,y,H));
 const skipWindows=({u})=>loft&&Math.abs(loft.u-u)<1.42;
 stock(d,{cuts:[...(loft?[loft.p]:[]),...q],skipWindows},true);
 for(const [j,b] of bays.entries()){
  const {x,r,y,H,columns}=b;
  p('oak',q[j],-.596,-.565,dark);
  for(let i=0;i<columns;i++){
   const u=x+(i+.5-columns*.5)*(2*r/columns);
   const side=i<columns*.5?-1:1;
   beam('oak',[u+(j?.031*side:0),y+.05,-.402],[u+(j?-.038*side:0),H-.14,-.399],
    .083,.115,wood);
  }
  for(const z of [y+.42,H-.51])box('oak',x,z,-.355,2*r-.043,.089,.124,post);
  for(const side of [-1,1]){
   const u=x+side*(r-.055);
   box('oak',u,(y+H)/2,-.157,.109,H-y,.40,post);
   p('limestone',rect(x+side*(r+.09)-.10,y-.18,x+side*(r+.09)+.10,y+.15),-.08,.143,stone);
  }
  p('oak',[[x-r-.18,H-.17],[x+r+.20,H-.17],[x+r+.19,H+.19],[x+r-.15,H+.24],[x-r+.16,H+.22],[x-r-.18,H+.157]],-.34,.137,wood);
  box('limestone',x,y-.065,-.036,2*r+.43,.193,.574,ash);
  box('iron',x,H-.206,-.253,.061,.091,.024,iron);
 }
 // Shaped individual blocks rise from the retained continuous stone foot
 // to the new sill, visually carrying it rather than leaving it floating.
 for(let j=0;j<3;j++){
  const y=.719+j*.091;
  for(const b of bays){
   if(y+.14>b.y-.04)continue;
   for(let u=b.x-b.r+.03,k=0;u<b.x+b.r-.026;k++){
    const end=Math.min(b.x+b.r-.026,u+.31+.25*R(j*131+k*89));
    if(end-u>.10)p('limestone',[[u+.022,y+.009],[end-.026,y+.006],[end,y+.054],[end-.013,y+.080],[u+.020,y+.083],[u,y+.078]],-.036,.095+.024*R(k*115+j*7),ash);
    u=end+.013;
   }
  }
 }
 return {lot:3,face:'east',bays:q.length,span:5.88,depth:.565,backed:true,maxProjection:.251,collisionChanged:false};
}

// A scalloped lead-and-slate rain hood gives the south-west trading corner
// a clear break in section. It stops beside the middle entrance and seats
// directly into the south bearing wall; the west shelter stays untouched.
export function mercerSouthRainHood({d,t,w,floorY,prism,surf}){
 if(Math.abs(w-13.28)>.03)throw Error('Unexpected mercer front footprint');
 const {p,box,quad,beam}=kit(d,t,prism,surf,30779);
 const wood=C('#605142'),slate=C('#53605b'),soffit=C('#625749'),lead=C('#7b8371'),ash=C('#a69479');
 const lo=-6.28,hi=-1.61,z0=.041,z1=1.14;
 const top=(x,z)=>3.79-.36*(z/z1)-.087*Math.sin((z/z1)*Math.PI)+.041*Math.sin((x-lo)*.74);
 const nose=x=>z1-.229*Math.max(0,1-(x-lo)*2.1)-.166*Math.max(0,1-(hi-x)*2.7);
 for(let i=0;i<22;i++){
  const a=T.MathUtils.lerp(lo,hi,i/22),b=T.MathUtils.lerp(lo,hi,(i+1)/22);
  for(let j=0;j<4;j++){
   const depth=(u,k)=>T.MathUtils.lerp(z0,nose(u),k/4);
   const N=(u,k,o=0)=>[u,top(u,depth(u,k))+o,depth(u,k)];
   const tone=j>=3?lead.clone().lerp(slate,.62):slate;
   const layer=.007*j;
   quad('tile',N(a+.011,j,layer),N(a+.011,j+1,layer),N(b-.008,j+1,layer),N(b-.008,j,layer),tone);
   quad('oak',N(a,j,-.094),N(a,j+1,-.094),N(b,j+1,-.094),N(b,j,-.094),soffit,true);
   if(i%4===0)beam('oak',N(a,j,-.139),N(a,j+1,-.139),.083,.107,wood);
  }
  const A=[a,top(a,nose(a))-.057,nose(a)+.014],B=[b,top(b,nose(b))-.057,nose(b)+.014];
  beam('iron',A,B,.118,.144,lead);
 }
 const feet=[];
 for(const x of [-6.01,-4.43,-2.09]){
  p('limestone',[[x-.19,2.93],[x+.20,2.93],[x+.26,3.34],[x-.25,3.35]],-.093,.148,ash);
  beam('oak',[x,2.997,.102],[x,top(x,nose(x))-.16,nose(x)-.05],.148,.165,wood);
  beam('oak',[x,3.61,.087],[x,top(x,nose(x))-.133,nose(x)-.04],.107,.111,wood);
  const q=new T.Vector3(x,0,.58).applyMatrix4(t),g=floorY(q.x,q.z);
  if(g===null||g> .2||g<-.08)throw Error('Mercer hood lost native floor support');
  feet.push([q.x,g,q.z]);
 }
 return {lot:3,face:'south-west',coveredSpan:hi-lo,maxProjection:z1+.11,feet,clearanceAtLeast:2.73,centralEntranceUnchanged:true,collisionChanged:false};
}
