import * as T from 'three';

const C=h=>new T.Color(h);
const v=([a,b])=>new T.Vector2(a,b);
const r=n=>{const s=Math.sin(n*83.541+.15)*33823.91;return s-Math.floor(s);};
const rect=(a,b,l,h)=>[[a,l],[b,l],[b,h],[a,h]];
function raisedArch(a,b,low,head,rise){
 const c=(a+b)*.5,w=(b-a)*.5;
 return [[a,low],[b,low],[b,head],...Array.from({length:18},(_,i)=>{
  const t=(i+1)*Math.PI/18;return [c+w*Math.cos(t),head+rise*Math.sin(t)];
 })];
}
function cut(d,t,lo,hi,y,h,z,voids,mat,c){
 const shape=new T.Shape(rect(lo,hi,y,h).map(v));
 for(const slot of voids)shape.holes.push(new T.Path(slot.map(v)));
 d.add(mat,new T.ExtrudeGeometry(shape,{depth:.46,bevelEnabled:false}).translate(0,0,z-.46),c,t,.017);
}
function surround(d,t,prism,x,c,L,low,spring,rise,z){
 const band=.137;
 for(let i=0;i<14;i++){
  const a=(i+.03)*Math.PI/14,b=(i+.97)*Math.PI/14;
  const pts=(u,g)=>[x+(L+g)*Math.cos(u),spring+(rise+g)*Math.sin(u)];
  d.add('limestone',prism([pts(a,0),pts(a,band),pts(b,band),pts(b,0)],z-.093,z+.081+(i===6?.014:0)),
   c.clone().multiplyScalar(.83+.26*r(i*23+x*19)),t,.023);
 }
 for(const side of [-1,1])for(let i=0;i<6;i++){
  const m=(spring-low)/6;
  d.box('limestone',band+(i%2)*.047,m-.012,.19,x+side*(L+band*.49),low+(i+.5)*m,z+.018,c.clone().multiplyScalar(.85+.23*r(x*90+i)),t);
 }
}
export function warpDyeHouse({d,t,w,h,face,prism,split}){
 const north=face==='north',c=C('#ad9b83'),ash=C('#aaa087'),sill=C('#847761'),oak=C('#5b4c3d'),shadow=C('#393d35');
 const trim=(m,x,y,z,W,H,D,tone)=>d.box(m,W,H,D,x,y,z,tone,t);
 const ends=north?[-w*.397,w*.397]:[-w*.374,w*.374],half=(ends[1]-ends[0])*.5;
 const len=2*half,base=3.81,shoulder=north?6.24:6.04,crown=north?.66:.53,back=-.544;
 const big=raisedArch(ends[0],ends[1],base,shoulder,crown);
 const vents=[-.32,0,.32].map(x=>rect(x*w-.41,x*w+.41,7.53,8.27));
 cut(d,t,-w*.5,w*.5,split,h,-.023,[big,...vents],'plaster',c);
 d.add('plaster',prism(big,back-.068,back-.021),shadow,t,.018);
 // A real rectangular lintel supports the drying rack under the masonry
 // arch. The linen can be seen from street level, without affecting atrium access.
 surround(d,t,prism,0,ash,half,base,shoulder,crown,-.018);
 trim('limestone',0,base-.08,.055,len+.396,.175,.37,ash);
 trim('oak',0,base+.38,-.064,len-.024,.113,.17,oak);
 trim('oak',0,6.08,-.214,len-.028,.193,.208,oak);
 const n=north?5:4;
 for(let i=0;i<n-1;i++){
  const x=(i+1-n*.5)*len/n;
  trim('oak',x,4.99,-.18,.144,2.45,.197,oak);
  d.bar('oak',[x,5.72,-.172],[x+.30*(i%2?1:-1),6.02,-.172],.098,.091,oak,t);
 }
 const draws=north?3:2;
 for(let i=0;i<draws;i++){
  const x=(i-(draws-1)*.5)*len/n*1.14,z=-.383+(i%2)*.046,w=len/n*(.56+.14*r(i+18)),tint=C((north?['#6d7153','#926849','#7e5040']:['#846d4c','#5f6354'])[i]);
  const roof=5.96-(i%2)*.23,hem=4.34+.34*r(i+142),p=[],inds=[];
  for(let j=0;j<=9;j++)for(let k=0;k<=12;k++){
   const u=k/12,a=j/9,xp=x+(u-.5)*w+.019*Math.sin(a*4+u*7+i);
   const y=roof-(roof-hem)*a+.07*a*Math.sin(u*15+i);
   p.push(xp,y,z+.041*Math.cos(u*25)*(.28+a*.72)+.024*Math.sin(a*4+u*16));
   if(j&&k){const e=j*13+k;inds.push(e,e-13,e-14,e,e-14,e-1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(inds);g.computeVertexNormals();
  d.add('plaster',g,tint,t,.025);
 }
 for(const x of [-.32,0,.32].map(a=>a*w)){
  trim('oak',x,7.9,-.355,.92,.84,.063,shadow);
  for(let j=0;j<6;j++)d.add('oak',new T.BoxGeometry(.754,.051,.099).rotateX(-.44).translate(x,7.60+j*.098,-.245),oak.clone().multiplyScalar(.8+.22*r(x+j)),t);
 }
 for(const y of [split+.047,7.20,h-.12])trim(y===7.20?'limestone':'oak',0,y,.056,w+.009,.141,.225,y===7.20?sill:oak);
 return {face,deepGallery:1,gallerySpans:n,hungCloth:draws,upperVents:3,depth:.544,maxProjection:.24};
}

export function setKilnClerestory({d,t,w,h,s,frontWall,prism,sealTrade=false,lowerWorkbase=null}){
 const split=3.49,oak=C('#634935'),ash=C('#9e8b75'),tile=C('#8f6750'),base=C('#75604e');
 if(lowerWorkbase){
  d.preserveShading(count=>frontWall(count,w,split,t,{...s,sets:[]},{doors:true}),()=>{
   frontWall(d,w,split,t,{...s,sets:[]},{doors:true,serviceFace:lowerWorkbase,foundation:lowerWorkbase.foundation});
  });
 }else frontWall(d,w,split,t,{...s,sets:[]},{doors:true});
 const room=w*.280,rock=C('#a1937d'),shadow=C('#423f35');
 const primary=raisedArch(-room+.33,room-.33,4.13,7.65,.86);
 cut(d,t,-room,room,split,h,.138,[primary],'limestone',rock);
 d.add('plaster',prism(primary,-.442,-.394),shadow,t,.019);
 // The original internal frame leaves a visible lateral gap at grazing
 // angles. Seat an opaque extended back behind the real chamfers.
 if(sealTrade)d.box('oak',2*room+.093,4.98,.141,0,6.513,-.441,shadow,t);
 surround(d,t,prism,0,ash,room-.33,4.13,7.65,.86,.145);
 for(const side of [-1,1]){
  const x=side*(room+w*.5)/2,lo=x-.64,hi=x+.64;
  const holes=[raisedArch(lo,hi,5.02,6.59,.29),raisedArch(lo+.13,hi-.13,8.43,9.49,.19)];
  cut(d,t,side<0?-w*.5:room,side<0?-room:w*.5,split,h,-.067,holes,'plaster',base.clone().lerp(ash,.64));
  for(const [j,p] of holes.entries()){
   d.add('oak',prism(p,-.54,-.51),shadow,t,.014);
   surround(d,t,prism,x,ash,j?.51:.64,j?8.43:5.02,j?9.49:6.59,j?.19:.29,-.057);
   for(let k=0;k<5;k++)d.box('oak',j?.937:1.194,.056,.099,x,(j?8.51:5.16)+k*(j?.176:.292),-.242,oak,t);
  }
  for(const y of [3.58,7.27,10.65])d.box('limestone',w*.22+.015,.128,.21,x,y,-.026,ash,t);
 }
 const sub=(m,x,y,z,W,H,D,c)=>d.box(m,W,H,D,x,y,z,c,t);
 for(let i=0;i<5;i++){
  const x=(i-2)*(room-.35)*.355;
  sub('oak',x,5.63,-.125,.117,2.66,.203,oak);
  for(let j=0;j<4;j++){
   const col=C('#748273').lerp(C('#aba28b'),.21+.33*r(j*11+i*43));
   sub('glass',x,4.53+j*.61,-.256,(room-.35)*.325,.53,.054,col);
  }
 }
 for(const y of [4.15,4.89,5.50,6.12,6.75,7.42])sub('oak',0,y,-.110,2*(room-.40),.089,.114,oak);
 sub('limestone',0,4.05,.169,2*room+.017,.169,.295,ash);
 sub('limestone',0,9.04,.169,2*room-.038,.179,.266,ash);
 for(let j=0;j<11;j++){
  const x=(j-5)*.399,z=.152;
  sub('tile',x,10.39+(j%2)*.039,z,.376,.24,.221,tile.clone().multiplyScalar(.91+.18*r(j)));
 }
 return {lot:37,face:'north',twoStoreyKilnLight:true,openingCount:5,glazedPanels:20,...(sealTrade?{continuousInnerBearing:true}:{}),maxProjection:.32,roofAndLowerDoorKept:true,...(lowerWorkbase?{workbase:d.preserveShading(()=>{},()=>lowerWorkbase.fit())}:{})};
}
