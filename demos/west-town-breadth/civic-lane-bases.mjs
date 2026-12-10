import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),R=i=>{const r=Math.sin(i*58.371+.12)*42961.77;return r-Math.floor(r);};
const pt=(x,y)=>new T.Vector2(x,y);

const specs={
 8:{kind:'splayed ashlar arch',w:1.88,c:.56,base:.054,spring:1.76,rise:.69,stone:'#9d967e',inset:'#58554a',oak:'#61503f'},
 9:{kind:'timber receiving recess',w:2.25,c:.56,base:.054,spring:2.09,rise:0,stone:'#a49680',inset:'#625b4c',oak:'#59483b'}
};
const loop=({c,w,base,spring,rise})=>[
 [c-w/2,base],[c+w/2,base],...Array.from({length:rise?19:2},(_,i)=>{
  const a=i*Math.PI/(rise?18:1);return [c+w/2*Math.cos(a),spring+rise*Math.sin(a)];
 })];
const lowerOutline=(width,high)=>[[-width/2,0],[width/2,0],[width/2,high],[-width/2,high]];
export function addCivicLaneBase(d,{w,high,id,frame}) {
 const q=specs[id];
 if(!q||Math.abs(w-6.23)>.002||high<3.4||high>3.47)throw Error('Civic lane envelope mismatch');
 const masonry=C(q.stone),inset=C(q.inset),oak=C(q.oak);
 let maxDepth=0,stones=0,nosings=0;
 const piece=(kind,outline,a,b,c)=>{
  maxDepth=Math.max(maxDepth,a,b);
  d.add(kind,prism(outline,a,b),c,frame,.029);
 };
 const box=(kind,x,y,w,h,z,dep,c)=>{
  maxDepth=Math.max(maxDepth,z+dep*.5);
  d.box(kind,w,h,dep,x,y,z,c,frame);
 };
 const outer=new T.Shape(lowerOutline(w,high).map(p=>pt(...p)));
 const face=loop(q);
 outer.holes.push(new T.Path(face.map(p=>pt(...p))));
 // The footing is cut from a new solid face. It does not cover the
 // original aperture with dark decals or intrude into the center lane.
 const backing=new T.ExtrudeGeometry(outer,{depth:.41,bevelEnabled:false}).translate(0,0,-.421);
 d.add('limestone',backing,masonry.clone().lerp(inset,.34),frame,.024);
 const clear=(a,b,y,top)=>{
  if(y>=q.spring+q.rise+.28||top<q.base)return [[a,b]];
  const rad=q.w*.5+.24;
  const xs=q.c-rad,xe=q.c+rad;
  return [[a,Math.min(b,xs)],[Math.max(a,xe),b]].filter(([a,b])=>b-a>.107);
 };
 const course=[0,.263,.534,.834,1.12,1.43,1.746,2.07,2.41,2.75,3.081,high];
 for(let row=0;row<course.length-1;row++){
  const y=course[row],top=course[row+1],seam=.017;
  for(let l=-w/2+.005,i=0;l<w/2-.055;i++){
   const seed=id*113+row*711+i*181,r=Math.min(w/2-.008,l+.42+.61*R(seed)+(i===0&&row%2?.14:0));
   for(const [a,b] of clear(l,r,y,top)){
    if(b-a<.093)continue;
    const chip=.021+.015*R(seed);
    const tone=masonry.clone().lerp(inset,.05+.11*R(seed+71)).multiplyScalar(.88+.19*R(seed+1));
    piece('limestone',[[a+chip,y+seam],[b-chip,y+.012],[b,y+.062],[b-.011,top-.037],[b-chip,top-.014],[a+chip,top-.017],[a,top-.061],[a+.008,y+.074]],
     -.029,.039+.018*R(seed+93)+(row<3?.046:0),tone);
    stones++;
   }
   l=r+.013;
  }
 }
 // Two battered cheeks broaden the footing and taper into the wall; unlike
 // attached cuboids, their lean and outstand both diminish up the elevation.
 for(const side of [-1,1]){
  const x=side*(w*.5-.354);
  const verts=[];
  for(const [y,width,lip] of [[.012,.74,.344],[.33,.70,.31],[1.66,.49,.19],[2.98,.29,.088]]){
   verts.push(x-width*.5,y,-.051,x+width*.5,y,-.051,x+width*.5,y,lip,x-width*.5,y,lip);
  }
  const ix=[0,2,1,0,3,2,12,13,14,12,14,15];
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   const a=j*4+k,b=j*4+(k+1)%4;ix.push(a,b,b+4,a,b+4,a+4);
  }
  const g=surf(verts,ix);g.computeVertexNormals();
  d.add('limestone',g,masonry.clone().lerp(inset,.13+.05*(side===1)),frame,.029);
  maxDepth=Math.max(maxDepth,.344);
 }
 // Seat the door behind the carved reveal. Echo the same stone on the
 // exposed sill, leaving the existing support and door center untouched.
 const door={...q,w:q.w-.17,base:.069};
 piece('oak',loop(door),-.55,-.493,oak.clone().multiplyScalar(.70));
 const n=Math.ceil(door.w/.138);
 for(let j=0;j<n;j++){
  const f=(j+.5)/n,u=(f-.5)*2,top=door.spring+door.rise*Math.sqrt(1-u*u);
  box('oak',door.c+(f-.5)*door.w,(top+door.base)*.5,door.w/n-.012,top-door.base-.018,-.474,.052,
   oak.clone().multiplyScalar(.77+.30*R(j*17+id)));
 }
 for(const y of [.54,1.27])box('iron',q.c,y,door.w-.045,.054,-.429,.032,C('#534f42'));
 box('limestone',q.c,.039,q.w+.28,.075,-.012,.44,masonry.clone().multiplyScalar(.87));
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const n=(q.spring-q.base)/6;
  box('limestone',q.c+s*(q.w/2+.082),q.base+(i+.5)*n,.206,n-.014,-.048,.404,
   masonry.clone().multiplyScalar(.88+.18*R(i*79+s+id)));
 }
 if(q.rise){
  for(let j=0;j<17;j++){
   const a=j*Math.PI/17+.009,b=(j+1)*Math.PI/17-.009,x=.19+(j===8?.07:0);
   const p=(a,t)=>[q.c+(q.w/2+t)*Math.cos(a),q.spring+(q.rise+t)*Math.sin(a)];
   piece('limestone',[p(a,0),p(b,0),p(b,x),p(a,x)],-.14,.145,masonry.clone().multiplyScalar(.81+.25*R(j*109+id)));
   nosings++;
  }
 }else{
  box('oak',q.c,q.spring+.058,q.w+.46,.273,.027,.357,oak.clone().multiplyScalar(.82));
  for(const s of [-1,1]){
   const x=q.c+s*(q.w*.5+.12);
   piece('oak',[[x-.078,q.spring-.41],[x+.082,q.spring-.41],[x+.117,q.spring],[x-.111,q.spring]],-.188,.149,oak);
  }
  box('limestone',q.c,q.spring+.229,q.w+.64,.112,.071,.26,masonry.clone().multiplyScalar(.93));
 }
 for(const [a,b] of [[-w/2,q.c-q.w/2-.245],[q.c+q.w/2+.245,w/2]]){
  if(b-a>.16)box('limestone',(a+b)*.5,1.107,b-a,.118,.035,.206,masonry.clone().multiplyScalar(.89));
 }
 if(maxDepth>.36||stones<45)throw Error('Civic lane footing exceeds guarded space');
 return {kind:q.kind,wallWidth:w,wallHeight:high,closedRecessWidth:q.w,existingDoorCenter:q.c,stones,nosings,
  maximumProjection:maxDepth,lowerFoundationAndJambsRebuilt:true,newEntrances:0,keepsOriginalFloor:true};
}
