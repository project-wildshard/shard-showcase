import * as T from 'three';
const C=s=>new T.Color(s);
const R=k=>{const a=Math.sin(k*57.781+2.14)*45627.19;return a-Math.floor(a);};
function cap(x,w,b,s,a){
 return [[x-w,b],[x+w,b],[x+w,s],...Array.from({length:18},(_,i)=>{const t=(i+1)*Math.PI/18;return [x+w*Math.cos(t),s+a*Math.sin(t)];})];
}
// Loading and sail stores opposite each other. Recess both pedestrian
// elevations, retain the old doors, upper openings and original lane width.
export function fitDeliveryAlleyWalls({d,t,house,face,w,h,frontWall,prism}){
 const stores=house.id===19;
 const chalk=C(stores?'#aaa892':'#b6a88d'),rock=C(stores?'#7a7b66':'#97856b');
 const timber=C(stores?'#505748':'#665740'),recess=C('#414137'),iron=C('#565344');
 const apertures=stores?
  [{x:-w*.276,a:.91,b:1.07,s:1.82,r:.248},{x:w*.253,a:.834,b:1.00,s:1.95,r:.198}]:
  [{x:-w*.299,a:.652,b:.98,s:1.99,r:.29},{x:w*.271,a:1.05,b:.91,s:2.04,r:.297}];
 const shape=q=>cap(q.x,q.a,q.b,q.s,q.r);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const p=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.021);
 let flags=0,fins=0;
 const foundation=()=>{
  for(let row=0;row<5;row++)for(let x=-w*.5+.01+(row%2)*.21,j=0;x<w*.5-.04;j++){
   const H=.165+.029*Math.cos(row*1.512),y=.021+row*.176,end=Math.min(w*.5-.013,x+.47+.355*R(j*55+row*889+house.id));
   if(end-x<.10)break;
   if(end< -1.16||x>1.16){
    const k=.024+.019*R(j*97+row*199);
    const q=[[x+k,y+.012],[end-k,y+.008],[end,y+.055],[end-.01,y+H-.009],[x+k,y+H-.016],[x,y+.078]];
    p('limestone',q,-.047,.052+.033*R(j*137+row*17),rock.clone().lerp(chalk,.14+.41*R(j*91+house.id*13+row*51)));
    flags++;
   }
   x=end+.013;
  }
 };
 frontWall(d,w,h,t,{...house,wall:stores?'#a9aa92':'#b7a68a'},{doors:true,back:face==='north',foundation,serviceFace:{cuts:apertures.map(shape)}});
 for(const [i,q] of apertures.entries()){
  const {x,a,b,s,r}=q;
  p('oak',shape(q),-.458,-.421,recess);
  box('limestone',x,b-.062,.051,a*2+.323,.120,.255,rock.clone().lerp(chalk,.36));
  for(let j=0;j<4;j++)for(const side of [-1,1]){
   const z=x+side*(a+.068),H=(s-b)/4,yy=b+(j+.5)*H;
   box('limestone',z,yy,.036,.153,H-.017,.204,rock.clone().lerp(chalk,.29+.45*R(i*923+j*313+side)));
  }
  for(let j=0;j<13;j++){
   const g=(j+.022)*Math.PI/13,h=(j+.967)*Math.PI/13;
   const c=(o,f)=>[x+(a+f)*Math.cos(o),s+(r+f)*Math.sin(o)];
   p('limestone',[c(g,0),c(g,.128),c(h,.128),c(h,0)],-.084,.121,rock.clone().lerp(chalk,.25+.31*R(j*83+i*623)));
  }
  if(stores){
   for(let j=0;j<7;j++){
    const y=b+.082+(s-b-.119)*j/7;
    d.add('oak',new T.BoxGeometry(2*a-.046,.062,.116).rotateX(-.49).translate(x,y,-.208),timber.clone().multiplyScalar(.86+.23*R(i*31+j*93)),t,.015);fins++;
   }
  }else{
   for(let j=0;j<13;j++){
    const u=x+((j+.5)/13-.5)*2*a;
    box('oak',u,b+(s-b)*.5,-.333,a*2/13-.014,s-b-.035,.055,timber.clone().multiplyScalar(.77+.25*R(i*741+j*99)));fins++;
   }
   for(const y of [b+.201,s-.222])box('iron',x,y,-.292,2*a-.078,.046,.031,iron);
  }
 }
 return {lot:house.id,face,foundationBlocks:flags,apertures:apertures.length,shutterOrVentSlats:fins,doorKept:true,upperCutsKept:true,maxVisibleProjection:.179,nativeCollisionChanged:false};
}
