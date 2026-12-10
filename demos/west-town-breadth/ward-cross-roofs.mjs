import * as T from 'three';
const C=s=>new T.Color(s);
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(n)=>{const z=Math.sin(n*78.233+3.13)*43758.5453;return z-Math.floor(z);};

// An intersecting attic volume replaces a stretch of the primary eave.
// Each course is clipped independently at the true intersection of the
// two roofs. Ground, walls below the existing attic and collision are untouched.
export function crossRoof({d,t,s,y,w,k,radius,lo,hi,ridgeY,ridgeZ,hip,surf,prism,style}){
 const sign=style.side,front=sign*(k*.5+.115),edge=sign===1?hi:lo;
 const half=style.half,peak=y+style.rise,cx=style.center,lowest=y-style.skirt;
 const roof=C(style.roof),oak=C(style.oak),plaster=C(style.plaster);
 const tiles=s=>roof.clone().multiplyScalar(.88+.22*rnd(s));
 const bar=(m,a,b,x,z,c)=>d.bar(m,a,b,x,z,c,t);
 const parent=(x,z)=>y+(ridgeY-y)*Math.min(
   z<ridgeZ?(z-lo)/(ridgeZ-lo):(hi-z)/(hi-ridgeZ),
   hip>0?(radius-Math.abs(x))/hip:1);
 // An eased lower pitch, then a steeper central fold; not a straight box cap.
 const level=u=>peak-style.rise*(u<.66?u*style.shoulder:.66*style.shoulder+(u-.66)*(1-.66*style.shoulder)/.34);
 const join=(x,h)=>{
   const inset=(h-y)/(ridgeY-y)*Math.abs(edge-ridgeZ);
   const z=edge-sign*inset;
   if(h>y&&Math.abs(parent(x,z)-h)>.0001)throw Error('Cross roof intersects an unsupported hip');
   return z;
 };
 const foot=level(1),coords=(hand,u,v,lift=0)=>{
   const x=cx+hand*u*half,h=level(u);
   return [x,h+lift,lerp(front,join(x,h),v)];
 };
 const polygon=(m,a,b,c,e,tone)=>{
   d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3,0,2,1,0,3,2]),tone,t,.019);
 };
 const gableZ=sign*(k*.5+.066);
 if(half+Math.abs(cx)>=w*.5-.08||peak>=ridgeY-.08||style.skirt<.3||![-1,1].includes(sign))throw Error('Cross roof exceeds reserved roof envelope');
 const fold=[0,.33,.66,.83,1];
 let caps=0,shingles=0;
 const roofFront=hand=>fold.map(u=>coords(hand,u,0));
 for(const hand of [-1,1]){
   for(let i=0;i<fold.length-1;i++){
     const a=fold[i],b=fold[i+1];
     polygon('tile',coords(hand,a,0,-.044),coords(hand,b,0,-.044),
         coords(hand,b,1,-.044),coords(hand,a,1,-.044),roof.clone().multiplyScalar(.56));
     bar('oak',coords(hand,a,0,-.074),coords(hand,b,0,-.074),.14,.142,oak);
     const lanes=Math.ceil((b-a)*half/.27);
     for(let j=0;j<lanes;j++){
       const p=lerp(a,b,(j+.014)/lanes),q=lerp(a,b,(j+.984)/lanes);
       const span=Math.max(Math.abs(coords(hand,p,1)[2]-front),Math.abs(coords(hand,q,1)[2]-front));
       const count=Math.max(1,Math.ceil(span/.385));
       for(let c=0;c<count;c++){
         const start=c/count,end=Math.min(1,(c+1.09)/count);
         polygon('tile',coords(hand,p,start,.024),coords(hand,q,start,.024),
            coords(hand,q,end,.014),coords(hand,p,end,.014),tiles(s.id*320+hand*17+i*137+j*43+c*26));
         shingles++;
       }
     }
   }
   for(let i=1;i<fold.length;i++){
     const a=coords(hand,fold[i-1],1,.015),b=coords(hand,fold[i],1,.015);
     bar('iron',a,b,.051,.126,C('#5a574c'));
   }
 }
 const span=Math.abs(coords(1,0,1)[2]-front),n=Math.ceil(span/.36);
 for(let i=0;i<n;i++){
   const a=coords(1,0,i/n,.056),b=coords(1,0,Math.min(1,(i+1.03)/n),.056);
   bar('tile',a,b,.112,.176,tiles(s.id+i*172));caps++;
 }
 // The tall gable settles onto a tapered workshop breast, with a real
 // attic recess cut through the front, rather than a flat painted window.
 const top=[...roofFront(-1).toReversed(),...roofFront(1).slice(1)].map(([x,h])=>[x,h-.062]);
 const flank=style.half*.71,apex=style.half*.42;
 const face=[[cx-flank,lowest],[cx+flank,lowest],...top.toReversed()];
 const v=a=>new T.Vector2(...a);
 const shape=new T.Shape(face.map(v));
 const a0=y+.105,a1=y+style.rise*.47,au=cx-style.half*.025;
 const cut=[[au-apex,a0],[au+apex,a0],[au+apex*.78,a1],[au-apex*.78,a1]];
 shape.holes.push(new T.Path(cut.map(v)));
 const depth=.246,frontZ=Math.min(gableZ,gableZ-sign*depth);
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}).translate(0,0,frontZ),plaster,t,.024);
 const back=gableZ-sign*(depth+.094);
 d.add('oak',prism(cut,back-.03,back+.03),C('#302e2a'),t);
 for(const [x1,y1] of cut.map((q,i)=>[q,cut[(i+1)%4]]))
   bar('oak',[...x1,gableZ+sign*.01],[...y1,gableZ+sign*.01],.107,.12,oak);
 if(style.louver){
   for(let i=0;i<11;i++){
     const f=(i+.5)/11,h=lerp(a0,a1,f);
     d.box('oak',2*apex*(1-.22*f)-.061,.073,.112,au,h,gableZ-sign*.154,
        oak.clone().multiplyScalar(.86+.21*rnd(i+s.id)),t);
   }
 }else{
   for(const sigma of [-1,1]){
     d.box('glazedLoft',apex*.67,(a1-a0)*.79,.034,au+sigma*apex*.42,lerp(a0,a1,.479),gableZ-sign*.166,C('#65746a'),t);
   }
   bar('oak',[au,a0,gableZ-sign*.122],[au,a1,gableZ-sign*.122],.073,.081,oak);
   bar('oak',[au-apex*.77,lerp(a0,a1,.43),gableZ-sign*.123],[au+apex*.77,lerp(a0,a1,.43),gableZ-sign*.123],.061,.073,oak);
 }
 for (const hand of [-1,1]){
   const A=[cx+hand*flank,lowest,gableZ+sign*.011],B=[cx+hand*half,foot-.076,gableZ+sign*.011];
   bar('oak',A,B,.16,.141,oak);
   bar('oak',[cx+hand*(flank-.13),lowest+.08,gableZ+sign*.012],[cx+hand*apex*.97,y-.38,gableZ+sign*.012],.12,.146,oak);
 }
 d.box('oak',flank*2+.18,.16,.24,cx,lowest+.058,gableZ,C(style.oak),t);
 return {lot:s.id,side:sign,span:half*2,lowerY:lowest,primaryRidgeY:ridgeY,crossRidgeY:peak,
   valleyRun:span,depth,shingles,caps,outsideOriginalEave:Math.max(0,Math.abs(front)-Math.abs(edge)),
   frontX:[cx-half,cx+half],closure:'clipped at primary roof slope'};
}

export const wardCrossProfiles=Object.freeze({
 // Dyers' southern court: low broad, glazed, red slate washing loft.
 35:{side:1,center:-.38,half:2.73,rise:2.09,skirt:1.27,shoulder:.72,
   roof:'#766354',oak:'#554436',plaster:'#ad9d85'},
 // Range loft: taller, narrower vented north head above its dry service yard.
 41:{side:-1,center:-1.36,half:2.32,rise:2.63,skirt:1.32,shoulder:1.10,louver:true,
   roof:'#5b6258',oak:'#504533',plaster:'#a99a77'},
});

export function stackBay(w){
 if(w<9.8)throw Error('Warehouse bay too close to surrounding windows');
 return {x:.12,w:3.56,b:3.12,shoulder:9.62,bend:.65};
}
export function shapeStackBay({d,t,q,s,prism,workCut}){
 const shadow=C('#393832'),wood=C('#574c3c'),stone=C('#a4977c'),beam=C('#72604b'),iron=C('#454b44');
 const tone=(c,i)=>c.clone().multiplyScalar(.86+.26*rnd(i*19.27+s.id));
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const r=q.w*.5,spring=q.shoulder;
 const at=(a,k)=>[q.x+(r+k)*Math.cos(a),spring+(q.bend+k)*Math.sin(a)];
 // Solid cheeks frame an actual hole in the wall. The deep floor slabs,
 // recessed shutters and inset masonry close the room off from the demo.
 d.add('limestone',prism(workCut(q),-.963,-.881),shadow,t);
 for(const hand of [-1,1]){
  for(let j=0;j<16;j++){
   const y=q.b+(spring-q.b)*j/16, step=(spring-q.b)/16;
   const lip=(j<4?.312:.26)+(j%3)*.011, u=q.x+hand*r;
   const outline=[[u+hand*.001,y+.007],[u+hand*(lip-.024),y+.014],
    [u+hand*lip,y+.071],[u+hand*(lip-.016),y+step-.011],[u+hand*.011,y+step-.009]];
   d.add('limestone',prism(outline,-.38,.083+(j%2)*.032),tone(stone,798+j*8+hand),t,.021);
  }
  // Thick plaster return out of the outer wall extrusion to the backing.
  box('limestone',.041,spring-q.b,.59,q.x+hand*(r-.012),(spring+q.b)*.5,-.587,tone(stone,5+hand));
  d.bar('oak',[q.x+hand*(r-.19),6.86,-.92],[q.x+hand*(r-.19),7.19,-.185],.139,.21,wood,t);
 }
 for(let j=0;j<19;j++){
  const a=(j+.026)*Math.PI/19,b=(j+.974)*Math.PI/19,l=j===9?.31:.258;
  d.add('limestone',prism([at(a,0),at(a,l),at(b,l),at(b,0)],-.118,.106+(j===9?.052:0)),
   tone(stone,18+j*73),t,.017);
 }
 // Each floor is read in silhouette against the recess. The top has
 // green-gray leaded panes, lower loft closed by slatted timber.
 for(const [i,y] of [q.b+.09,6.22,8.41].entries()){
  box('oak',q.w+.10,.19,.83,q.x,y,-.465,i===0?stone:wood);
  if(i===0)box('limestone',q.w+.62,.16,.41,q.x,q.b-.076,.008,stone);
  else{
   box('oak',q.w+.18,.151,.151,q.x,y+.055,-.081,beam);
   for(let j=0;j<6;j++)
    box('oak',.158,.139,.79,q.x+(j-2.5)*.53,y-.085,-.435,tone(wood,j+i*19));
  }
 }
 for(let i=0;i<21;i++){
  const x=q.x+(i-10)*.149;
  box('oak',.139,2.56,.068,x,4.68,-.701,tone(wood,84+i*5));
 }
 for(const y of [3.92,5.57])box('iron',3.25,.054,.074,q.x,y,-.647,iron);
 for(let j=0;j<5;j++){
  const x=q.x+(j-2)*.612;
  for(let i=0;i<4;i++)
   box('glazedLoft',.565,.360,.047,x,6.65+i*.406,-.676,
       tone(C(i%2===0?'#737668':'#6a756b'),j*7+i*31));
  box('oak',.061,1.78,.098,x-.303,7.25,-.607,wood);
 }
 for(const y of [8.68,8.88,9.08,9.28,9.48])
  box('oak',q.w-.11,.075,.11,q.x,y,-.61,tone(beam,y*8));
 box('oak',q.w-.08,.182,.762,q.x,9.58,-.43,wood);
 return {span:q.w,bottom:q.b,head:q.shoulder+q.bend,recess:.92,maxProjection:.214,
   lowerShuttersKept:true,existingUpperOuterWindowsKept:true,nativeChanged:false};
}
