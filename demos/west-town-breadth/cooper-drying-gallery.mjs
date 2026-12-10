import * as T from 'three';

const c=h=>new T.Color(h),v=(a,b)=>new T.Vector2(a,b);
const seed=n=>{const a=Math.sin(n*47.81+7.69)*41631.83;return a-Math.floor(a);};
const rectangle=([u,y,w,h])=>[[u-w/2,y],[u+w/2,y],[u+w/2,y+h],[u-w/2,y+h]];

export function buildCooperDryingGallery({d,s,w,h,t,frontWall,prism}){
 const split=5.60,oak=c('#534336'),slate=c('#554e47'),plaster=c('#ad9272'),trim=c('#9d8162'),depth=.31;
 // Lower half of original elevation: all openings and the central door
 // are kept at their authored locations. Only the redundant upper bays
 // are replaced by the beam-supported drying floor.
 frontWall(d,w,split,t,{...s,sets:[s.sets[0]]},{doors:true});
 const cuts=[[-w*.30,6.45,2.12,1.85],[-w*.082,6.45,2.12,1.85],[w*.257,6.41,2.70,2.76]];
 const shape=new T.Shape([v(-w/2,split),v(w/2,split),v(w/2,h),v(-w/2,h)]);
 for(const q of cuts)shape.holes.push(new T.Path(rectangle(q).map(([x,y])=>v(x,y))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.45,bevelEnabled:false}).translate(0,0,-.50),plaster,t,.019);
 const box=(m,x,y,z,W,H,D,col)=>d.box(m,W,H,D,x,y,z,col,t);
 const rim=(x0,x1,yt,yu)=>d.add('oak',prism([[x0,yt],[x1,yt],[x1-.027,yu-.012],[x0,yu]],-.075,.269),oak,t,.026);
 // Continuous jetty beam belongs to the floor; under it the stone
 // corbels stop at the plaster, not on top of the lower windows.
 rim(-w/2+.022,w/2-.022,5.54,5.84);
 for(const u of [-.43,-.235,0,.24,.43]){
  const x=u*w;
  d.add('limestone',prism([[x-.105,5.14],[x+.092,5.14],[x+.159,5.58],[x-.166,5.58]],-.036,.247),trim.clone().multiplyScalar(.82+.13*seed(x*615)),t);
 }
 // Lowered inset faces catch real shadows. The left two louvred
 // drying bays are deliberately lower than the loading recess.
 for(const [j,q] of cuts.entries()){
  const [x,y,span,height]=q,a=x-span/2,b=x+span/2;
  d.add('oak',prism(rectangle(q),-.587,-.481),slate.clone().multiplyScalar(.66),t);
  for(const u of [a-.045,b+.045])box('oak',u,y+height*.5,.029,.145,height+.17,.24,oak);
  box('oak',x,y+height+.044,.052,span+.30,.162,.29,oak);
  box('oak',x,y-.046,.061,span+.355,.13,.32,oak.clone().lerp(trim,.27));
  if(j<2){
   for(let i=0;i<11;i++){
    const cy=y+.12+i*(height-.215)/11;
    d.add('oak',new T.BoxGeometry(span-.085,.089,.163).rotateX(-.51).translate(x,cy,-depth+.017),oak.clone().multiplyScalar(.78+.29*seed(i*53+j*101)),t,.023);
   }
   box('oak',x,y+height/2,-.141,.131,height-.047,.149,oak);
  }else{
   for(const side of [-1,1]){
    const ix=x+side*span*.20;
    box('oak',ix,y+height*.50,-.38,span*.397,height-.04,.071,oak.clone().multiplyScalar(.86));
    for(const dy of [.34,1.79])box('iron',ix,y+dy,-.326,span*.337,.047,.035,c('#57564c'));
   }
   box('oak',x,y+.48,.146,span-.11,.115,.14,oak);
   for(let i=0;i<9;i++)box('oak',a+.238+(span-.476)*i/8,y+.246,.146,.069,.49,.105,oak);
   const beam=prism([[x-.16,y+height+.03],[x+.16,y+height+.03],[x+.16,y+height+.28],[x-.16,y+height+.28]],-.14,.344);
   d.add('oak',beam,oak,t);
   box('iron',x,y+height-.084,.267,.069,.29,.062,c('#675742'));
  }
 }
 for(const x of [-w*.477,-w*.409,w*.078,w*.424,w*.477]){
  const high=x===w*.078?9.9:9.85;
  box('oak',x,(5.74+high)/2,.026,.136,high-5.74,.169,oak);
 }
 for(const side of [-1,1]){
  const a=w*side*.47,b=w*side*.391;
  d.bar('oak',[a,5.77,.064],[b,6.57,.064],.125,.105,oak,t);
 }
 rim(-w/2+.05,w/2-.05,9.95,10.15);
 return {upperCuts:cuts.length,doorAxis:[0,0],upperBand:[split,h],maximumProjection:.344,nativeGroundChanged:false};
}
