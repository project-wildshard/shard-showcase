import * as T from 'three';
const C=x=>new T.Color(x),P=([a,b])=>new T.Vector2(a,b);
const R=a=>{const t=Math.sin(a*31.51+6.79)*42009.36;return t-Math.floor(t);};
const rect=(a,b,y,h)=>[[a,y],[b,y],[b,h],[a,h]];
function opening(q){
 const {x,y,w,v,arch}=q,half=w/2;
 if(!arch)return rect(x-half,x+half,y,v);
 return [[x-half,y],[x+half,y],[x+half,v],...Array.from({length:20},(_,i)=>{
  const a=(i+1)*Math.PI/20;return [x+half*Math.cos(a),v+arch*Math.sin(a)];
 })];
}
function shell(d,t,a,b,low,high,z,voids,c){
 const p=new T.Shape(rect(a,b,low,high).map(P));
 for(const q of voids)p.holes.push(new T.Path(opening(q).map(P)));
 d.add('plaster',new T.ExtrudeGeometry(p,{depth:.44,bevelEnabled:false}).translate(0,0,z-.44),c,t,.021);
}
export function groundWaterCourtFace({d,t,w,h,s,prism}){
 const fountain=s.id===38;
 if(!fountain&&s.id!==43)throw Error('Unknown public water house');
 const lower=3.56,lim=w/2;
 const rock=C(fountain?'#a5a090':'#a49a81'),plaster=C(fountain?'#aba88b':'#aea18a');
 const oak=C(fountain?'#4f5544':'#524a3c'),damp=C('#667063'),brass=C('#6d624c');
 const box=(m,x,y,z,a,b,c,k)=>d.box(m,a,b,c,x,y,z,k,t);
 const bays=fountain
 ?[{x:-2.55,y:4.08,w:1.11,v:5.51,arch:.44},{x:0,y:3.95,w:2.43,v:5.67,arch:.52},{x:2.55,y:4.08,w:1.11,v:5.51,arch:.44},
   {x:-2.45,y:7.28,w:.88,v:8.28,arch:.29},{x:2.45,y:7.28,w:.88,v:8.28,arch:.29}]
 :[-w*.343,-w*.173,0,w*.173,w*.343].map((x,i)=>({x,y:i===2?4.02:4.26,w:i===2?2.14:1.41,v:i===2?6.77:6.17,arch:i===2?.55:.40}))
  .concat([-w*.345,-w*.172,0,w*.172,w*.345].map(x=>({x,y:7.78,w:.88,v:8.45,arch:.19})));
 const steps=fountain?[[-lim,-1.57,-.079],[-1.57,1.57,.118],[1.57,lim,-.051]]:[[-lim,-w*.254,-.085],[-w*.254,w*.254,.066],[w*.254,lim,-.043]];
 for(const [a,b,z] of steps){
  const voids=bays.filter(q=>q.x>=a&&q.x<b);
  if(voids.some(q=>q.x-q.w*.5<a+.036||q.x+q.w*.5>b-.036))throw Error('Water building reveal crosses a wall break');
  shell(d,t,a,b,lower,h,z,voids,plaster);
 }
 for(const [i,q] of bays.entries()){
  const {x,y,w,v,arch}=q,r=w/2;
  const z=steps.find(([a,b])=>x>=a&&x<b)[2],open=z-.421;
  // The continuous backing closes the whole chamber, including oblique
  // sightlines past the individually cut inner arch ring.
  box('oak',x,(y+v+arch)*.5,open-.113,w+.245,v+arch-y+.239,.071,oak.clone().multiplyScalar(.59+.09*R(i*11)));
  d.add(i>2||!fountain?'oak':'glass',prism(opening(q),open-.068,open-.021),oak.clone().lerp(damp,.16+.27*R(i*12)),t,.016);
  for(const sign of [-1,1])for(let j=0;j<7;j++){
   const k=(v-y)/7;
   const a=x+sign*(r+.061),b=y+(j+.5)*k;
   box('limestone',a,b,z+.029,.134+(j%2)*.032,k-.013,.157,rock.clone().multiplyScalar(.83+.23*R(i*41+j*89+sign)));
  }
  for(let j=0;j<14;j++){
   const a=j*Math.PI/14+.012,b=(j+1)*Math.PI/14-.012,ext=.129+(j===6||j===7?.027:0);
   const p=(u,e)=>[x+(r+e)*Math.cos(u),v+(arch+e)*Math.sin(u)];
   d.add('limestone',prism([p(a,0),p(a,ext),p(b,ext),p(b,0)],z-.083,z+.095+R(i*17+j)*.025),
    rock.clone().multiplyScalar(.83+.24*R(i*99+j)),t,.021);
  }
  box('limestone',x,y-.045,z+.066,w+.30,.108,.254,rock);
  if(fountain&&i<3){
   const n=i===1?5:3;
   for(let j=0;j<n;j++)box('oak',x+((j+.5)/n-.5)*w*.92,(y+v+arch*.48)*.5,z-.258,.053+(i===1?.006:0),v-y+arch*.48,.084,oak);
   for(const a of [.26,.57,.86])box('oak',x,y+(v-y)*a,z-.236,w-.059,.050,.085,oak);
  }else{
   for(let j=0;j<8;j++){
    const H=(v-y),p=y+.061+(H-.10)*j/8;
    d.add('oak',new T.BoxGeometry(w-.073,.044,.113).rotateX(-.51).translate(x,p,z-.252),oak.clone().multiplyScalar(.73+.33*R(i*33+j)),t,.018);
   }
   if(!fountain&&i===2){
    box('iron',x,(y+v)*.5,z-.165,.077,v-y,.085,brass);
    box('iron',x,y+(v-y)*.60,z-.165,w-.041,.066,.069,brass);
   }
  }
 }
 let bases=0;
 for(const [a,b,z] of steps){
  for(const y of [3.51,7.02,8.78])box('limestone',(a+b)/2,y,z+.069,b-a+.021,.124,.247,rock.clone().multiplyScalar(.96));
  for(const f of [a+.122,b-.122])for(let j=0;j<16;j++){
   const y=3.61+j*.317;
   if(bays.some(q=>f>q.x-q.w*.5-.18&&f<q.x+q.w*.5+.18&&y>q.y-.17&&y<q.v+q.arch+.10))continue;
   const w=j%2?.275:.195;
   box('limestone',f,y,z+.044,w,.289,.212,rock.clone().multiplyScalar(.86+.20*R(j*53+f)));
   bases++;
  }
 }
 return {lot:s.id,face:fountain?'east':'west',openings:bays.length,structuralCourses:bases,lowerDoorsRetained:fountain?0:2,roofRetained:true,originalWaterFeatureKept:true,maxProjection:.311};
}
