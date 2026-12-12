import * as T from 'three';

const C=s=>new T.Color(s);
const noise=i=>{const r=Math.sin(45.118+i*116.73)*37147.11;return r-Math.floor(r);};
const tone=(a,b,k)=>C(a).lerp(C(b),noise(k));
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];

// Roof finish is seated less than 9 mm above the native plane. No new
// mesh over the landing equipment or in the through lane, and no rails
// or steps on the roof. The lip and its bearings are below deck level.
export function buildZipRoofWorks({d,deck,surf}){
 const bounds=new T.Box3().setFromObject(deck,true),y=bounds.max.y;
 if(Math.abs(y-12)>1e-5||bounds.min.x>-123.6||bounds.max.x<-106.4||
    bounds.min.z>-25.7||bounds.max.z<-7.3)throw Error('Unexpected Zip House roof support');
 const rows=[[-25.81,-19.34],[-13.68,-7.21]],tiles=[];
 let seams=0;
 for(const [j,[n,s]] of rows.entries()){
  for(let i=0,x=-123.8;x< -106.32;i++){
   const right=Math.min(-106.2,x+.48+.53*noise(i*31+j*103));
   for(let k=0,z=n;k<7;k++){
    const end=k===6?s:n+(k+1)*(s-n)/7+.14*(noise(k*821+i*11)-.5);
    const col=tone('#505854','#777a68',j*853+i*109+k*43);
    const h=y+.006+.001*noise(i*43+k);
    const P=[x+.012,h,z+.012, x+.016,h,end-.008, right-.011,h,end-.011, right-.009,h,z+.009];
    d.add('tile',surf(P,[0,1,2,0,2,3]),col,null,.02,1120+j*853+i*109+k*43);
    tiles.push([x,right,z,end]);z=end;
   }
   if(right<-106.29){
    d.box('iron',.017,.007,s-n,right,y+.005,(n+s)/2,tone('#5f655b','#747868',i*17+j*71));seams++;
   }
   x=right;
  }
 }
 // The weathered lead drip reads as a single continuous edge, wrapping
 // the exposed west and south walls. Carved cheeks terminate in stone
 // on the wall face instead of floating under the old slab.
 const slices=[['west',-25.85,-7.15],['south',-123.82,-106.17]];
 let bearingCount=0;
 for(const [side,start,stop] of slices){
  const west=side==='west';
  const frame=new T.Matrix4().makeRotationY(west?-Math.PI/2:0).setPosition(west?-124.026:0,0,west?0:-6.972);
  // West facade's local x increases with world z; the south is world x.
  for(let a=start,i=0;a<stop-.04;i++){
   const b=Math.min(stop,a+.68+noise(i*79+(west?7:19))*.30);
   const p=rect(a+.008,11.774,b-.007,11.960);
   d.add('iron',new T.ExtrudeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))),{depth:.092,bevelEnabled:false}).translate(0,0,.03),
     tone('#6d786c','#899080',i*19+(west?3:2)),frame,.021,2119+i);
   a=b;
  }
  for(let a=start+1.12,i=0;a<stop-1;i++,a+=1.61+.14*noise(i+3)){
   const p=[[a-.17,11.805],[a-.145,11.666],[a-.076,11.392],[a+.083,11.389],[a+.155,11.676],[a+.175,11.802]];
   const geo=new T.ExtrudeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))),{depth:.156,bevelEnabled:false}).translate(0,0,-.079);
   d.add('limestone',geo,tone('#8b8873','#a29c82',i*77+(west?11:4)),frame,.025,4610+i);bearingCount++;
  }
 }
 return {support:deck.name,deckHeight:y,seamCount:seams,tiles:tiles.length,bearingCount,finishHeightMax:y+.009,
  equipmentRainStrips:rows,throughLane:[-19.34,-13.68],collisionChanged:false};
}

export function zipWestVent({d,t,opening,prism}){
 const {x,foot,width,height}=opening;
 if(x!==-3.88||width!==1.36||opening.door)throw Error('Unexpected west vent envelope');
 const ash=C('#a5a087'),oak=C('#5f4c3d');
 const box=(m,w,h,k,a,y,z,c)=>d.box(m,w,h,k,a,y,z,c,t);
 // Original opening and all wall bounds are retained. Replace the flat
 // window with an opaque deep loading-room grille and supporting sill.
 const l=x-width*.5,r=x+width*.5;
 d.add('oak',prism(rect(l,foot,r,foot+height),-.61,-.578),C('#38362d'),t,.018,7410);
 for(let i=0;i<6;i++){
  const y=foot+.175+i*.208;
  const G=new T.BoxGeometry(width-.144,.075,.203).rotateX(-.31).translate(x,y,-.359);
  d.add('oak',G,tone('#4d4035','#786449',511+i),t,.02,7440+i);
 }
 for(const side of [-1,1])box('oak',.132,height+.061,.405,x+side*(width*.5-.044),foot+height*.5,-.208,oak);
 box('limestone',width+.36,.161,.389,x,foot-.07,.069,ash);
 box('oak',width+.31,.185,.382,x,foot+height+.051,.023,oak);
 return {openingX:x,recess:.578,slats:6};
}
