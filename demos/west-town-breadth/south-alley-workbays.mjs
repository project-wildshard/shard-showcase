import * as T from 'three';
const C=x=>new T.Color(x);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const rng=k=>{const q=Math.sin(k*43.218+8.11)*53971.32;return q-Math.floor(q);};
const specs={
 28:{face:'south',x:-3.63,w:2.88,low:1.07,shoulder:2.17,rise:.71,color:'#8c8273',style:'segmented rinsing bay'},
 30:{face:'north',x:3.84,w:2.85,low:1.41,shoulder:2.66,rise:.14,color:'#98907c',style:'louvred cloth inspection bay'},
};
const ellipse=(s,a,e=0)=>[s.x+(s.w*.5+e)*Math.cos(a),s.shoulder+(s.rise+e)*Math.sin(a)];
function profile(s){
 const [a,b]=[s.x-s.w*.5,s.x+s.w*.5];
 return [[a,s.low],[b,s.low],...Array.from({length:25},(_,i)=>ellipse(s,i*Math.PI/24))];
}
export function alleyWorkshop({id,d,t,surf,prism}){
 const s=specs[id];
 if(!s)throw Error('Unsurveyed South Alley face');
 const cut=profile(s),[a,b]=[s.x-s.w/2,s.x+s.w/2];
 const oak=C(id===28?'#5e5342':'#3e514e'),stone=C(s.color);
 const P=(m,poly,near,far,col,seed)=>d.add(m,prism(poly,near,far),col,t,.023,seed);
 const B=(m,x,y,z,w,h,l,col,seed)=>P(m,rect(x-w/2,y-h/2,x+w/2,y+h/2),z-l/2,z+l/2,col,seed);
 const slab=(m,v,col,seed)=>{
  const u=v.flat();
  d.add(m,surf(u,[0,1,2,0,2,3]),col,t,.018,seed);
  d.add(m,surf(u,[0,2,1,0,3,2]),col,t,.018,seed);
 };
 const fit=()=>{
  // Closed setpiece: layered reveal and backing, no new playable doorway.
  P('oak',cut,-.523,-.462,C('#35342c'),17);
  for(let i=0;i<13;i++){
   const u=(i+.5)/13,y=s.shoulder+s.rise*Math.sqrt(1-(2*u-1)**2);
   B('oak',a+u*s.w,(s.low+y)*.5,-.432,s.w/13-.016,y-s.low-.024,.034,oak.clone().multiplyScalar(.66+.23*rng(i+1)),39+i);
  }
  for(const y of [s.low+.139,s.shoulder-.113])
   B('oak',s.x,y,-.388,s.w-.061,.087,.066,oak.clone().multiplyScalar(.86),58+y);
  for(let side of [-1,1])for(let i=0;i<4;i++){
   const step=(s.shoulder-s.low)/4,y=s.low+i*step,x=s.x+side*s.w/2;
   P('limestone',rect(x+.103*side-.113,y+.009,x+.103*side+.113,y+step-.011),-.322,.092+.020*rng(i+side),stone.clone().multiplyScalar(.82+.29*rng(i*32+side)),117+i+side*8);
  }
  if(id===28){
   for(let i=0;i<15;i++){
    const a=(i+.044)*Math.PI/15,b=(i+.956)*Math.PI/15,e=i===7?.254:.192;
    P('limestone',[ellipse(s,a,-.006),ellipse(s,a,e),ellipse(s,b,e),ellipse(s,b,-.006)],-.323,.091+.026*rng(120+i),stone.clone().multiplyScalar(.79+.33*rng(71+i)),121+i);
   }
   for(const [i,x] of [a+.44,s.x+.13,b-.35].entries()){
    const body=new T.LatheGeometry([new T.Vector2(.105,0),new T.Vector2(.166,.044),new T.Vector2(.174,.153),new T.Vector2(.131,.236),new T.Vector2(.139,.266)],14).translate(x,s.low+.09,-.210);
    d.add('tile',body,C(['#8f5b41','#7d6d52','#a88258'][i]),t,.024,426+i);
   }
  }else{
   P('oak',[[a-.18,s.shoulder-.03],[b+.21,s.shoulder-.03],[b+.29,s.shoulder+.28],[a-.25,s.shoulder+.28]],-.111,.185,oak,73);
   for(let i=0;i<7;i++){
    const y=s.low+.26+i*.131,lo=a+.083,hi=b-.083;
    slab('oak',[[lo,y,-.132],[hi,y,-.132],[hi,y+.098,-.235],[lo,y+.098,-.235]],oak.clone().multiplyScalar(.78+.25*rng(253+i)),224+i);
   }
   for(const x of [a+.045,s.x,b-.045])B('oak',x,s.low+.66,-.082,.085,1.21,.145,oak,33+x);
  }
  // A tapered stone sill reads with the jambs rather than as a floating prop.
  P('limestone',[[a-.18,s.low-.091],[b+.18,s.low-.091],[b+.12,s.low+.058],[a-.12,s.low+.058]],-.32,.213,stone.clone().multiplyScalar(1.04),55);
  return {id,face:s.face,use:s.style,width:s.w,recess:.46,projection:.213,
   outsideParcel:false,centerDoorPreserved:true,originalCollisionChanged:false};
 };
 return {cuts:[cut],fit};
}
