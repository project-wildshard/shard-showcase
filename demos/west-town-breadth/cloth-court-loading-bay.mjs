import * as T from 'three';
const C=x=>new T.Color(x);
const R=n=>{const a=Math.sin(n*73.19+1.45)*41431.24;return a-Math.floor(a);};
function arc(x,w,b,s,r){
 return [[x-w,b],[x+w,b],[x+w,s],...Array.from({length:22},(_,j)=>{const a=(j+1)*Math.PI/22;return [x+w*Math.cos(a),s+r*Math.sin(a)];})];
}
export function seatClothLoadingBay({d,t,w,h,s,shop,frontWall,prism,surf,floorY}){
 const stone=C('#9b8b73'),chalk=C('#b0a387'),oak=C('#615343'),dark=C('#413f32'),iron=C('#4e5148');
 const x=w*.272,r=1.515,bottom=1.036,spring=2.364,rise=.363;
 const profile=arc(x,r,bottom,spring,rise),bay=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.022);
 const box=(m,x,y,z,a,b,c,tone)=>d.box(m,a,b,c,x,y,z,tone,t),V=(x,y,z)=>new T.Vector3(x,y,z);
 // The hole is separate from the original central door and the existing
 // display/shop void. Keep those authored cuts and access axes exactly.
 if(x-r<=1.27||x+r+.25>w*.5||shop.center+shop.width*.5>=-1.2)throw Error('Load bay would overlap the existing doorway or store');
 let foundations=0;
 const reserved=[[-1.22,1.22],[x-r-.198,x+r+.198],[shop.center-shop.width*.5-.21,shop.center+shop.width*.5+.21]];
 function footing(){
  for(let row=0;row<7;row++)for(let lo=-w*.5+.018+(row%2)*.11,i=0;lo<w*.5-.07;i++){
   const hi=Math.min(w*.5-.011,lo+.41+.52*R(i*29+row*319)),y=.035+row*.207;
   if(hi-lo<.081)break;
   if(!reserved.some(([a,b],j)=>hi>a&&lo<b&&(j===0||y+.194>(j===1?bottom-.13:shop.sill-.086)))){
    const t0=.024+.029*R(i+row*17);
    bay('limestone',[[lo+t0,y+.017],[hi-.022,y+.010],[hi,y+.064],[hi-.011,y+.186],[lo+t0,y+.190],[lo,y+.080]],-.034,.051+.041*R(i*61+row*353),
     stone.clone().lerp(chalk,.17+.34*R(i*38+row*47)).multiplyScalar(.85+.25*R(i*65+row*917)));
    foundations++;
   }
   lo=hi+.011;
  }
 }
 frontWall(d,w,h,t,{...s,wall:'#b4a588'},{doors:true,back:false,shop,foundation:footing,serviceFace:{cuts:[profile]}});
 bay('oak',profile,-.497,-.414,dark);
 for(const f of [-1,1])for(let n=0;n<6;n++){
  const H=(spring-bottom)/6,v=x+f*(r+.085),y=bottom+(n+.5)*H;
  box('limestone',v,y,.022,.179+(n%2)*.029,H-.016,.265,stone.clone().lerp(chalk,.21+.45*R(n*83+f*33)));
 }
 for(let i=0;i<17;i++){
  const a=(i+.026)*Math.PI/17,b=(i+.966)*Math.PI/17,m=.141+(i===8?.059:0);
  const p=(k,v)=>[x+(r+v)*Math.cos(k),spring+(rise+v)*Math.sin(k)];
  bay('limestone',[p(a,0),p(a,m),p(b,m),p(b,0)],-.081,.112,stone.clone().lerp(chalk,.28+.44*R(i*77)));
 }
 // Raised stone ledge and two woven loading screens deep in the void.
 box('limestone',x,bottom-.068,.076,r*2+.388,.146,.375,stone);
 for(const [n,s] of [-1,1].entries()){
  const half=r*.467,u=x+s*r*.487;
  box('oak',u,bottom+.624,-.293,2*half,1.229,.031,oak.clone().multiplyScalar(.58));
  for(let j=0;j<13;j++){
   const v=u+(j-6)*2*half/13;
   box('oak',v,bottom+.604,-.240,2*half/13-.013,1.13,.045,oak.clone().multiplyScalar(.71+.33*R(n*71+j*37)));
  }
  for(const y of [bottom+.212,bottom+.925])box('iron',u,y,-.207,2*half-.019,.052,.042,iron);
 }
 // Tie the feet of the fitted wall to the source grade, not to an arbitrary flat slab.
 let supports=0,landing=0,maxLift=0;
 for(let i=0;i<15;i++){
  const l=x-r-.232+i*(2*r+.52)/15,u=l+(2*r+.52)/15;
  const corners=[[l+.007,.172],[u-.006,.174],[l+.009,.354],[u-.009,.365+.012*R(i*23)]];
  const p=corners.map(([x,z])=>V(x,0,z).applyMatrix4(t)),y=p.map(v=>floorY(v.x,v.z));
  if(y.some(v=>v===null||v<-.07||v>.19)||Math.max(...y)-Math.min(...y)>.042)continue;
  supports+=4;
  const top=.037+.006*R(i*37);
  d.add('road',surf(p.flatMap((v,i)=>[v.x,y[i]+top,v.z]),[0,2,1,1,2,3]),stone.clone().lerp(chalk,.43+.24*R(i*81)),null,.019);
  landing++;maxLift=Math.max(maxLift,top);
 }
 if(landing<11)throw Error('Cloth court lane did not provide expected support '+landing);
 return {lot:27,face:'south',doorKept:true,shopKept:true,upperCutsKept:true,groundApertures:1,shutters:2,
   originalGroundChanged:false,nativeCollisionChanged:false,foundationPieces:foundations,landingPieces:landing,supportedCorners:supports,maxLift,maxWallProjection:.264};
}
