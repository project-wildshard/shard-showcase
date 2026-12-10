import * as T from 'three';

const plans={
 26:{lime:'#a59b80',stone:'#a49b85',frame:'#625849',glaze:'#5e6a61',roof:'#5d6053',depth:.32},
 27:{lime:'#b7a98e',stone:'#ab9d82',frame:'#665b44',glaze:'#586965',roof:'#5c6256',depth:.38},
};
const C=(s,i=0)=>new T.Color(s).multiplyScalar(.90+.17*(.5+.5*Math.sin(i*17.1+.17)));
const rect=(u,w,b,h)=>[[u-w/2,b],[u+w/2,b],[u+w/2,h],[u-w/2,h]];
const arc=(u,w,b,h,r)=>{
 const a=w/2;
 return [[u-a,b],[u+a,b],...Array.from({length:15},(_,j)=>[u+a*Math.cos(j*Math.PI/14),h-r+r*Math.sin(j*Math.PI/14)])];
};
// Section dimensions are local to the existing shell. Choose one shallow
// boarded weighing loft for the stable and two arched northern cloth bays.
// Both have splayed returns and actual cavities behind the lintel.
export function buildRearTradeUpper({d,t,w,h,split,face,prism,surf,id}){
 const p=plans[id],low=h<6.1;
 if(!p||h<5.9||w<9.8||h-split<2.5)throw Error('Trade loft bounds changed');
 const bays=id===26?
  (face==='south'?[[-w*.26,3.32,3.82,5.54,0],[w*.205,5.04,3.72,5.61,0]]:[[0,4.79,3.74,5.58,0]]):
  [[-w*.214,3.68,3.57,6.81,.55],[w*.204,3.92,3.48,6.86,.63]];
 const maps=bays.map(([u,s,b,y,r])=>r?arc(u,s,b,y,r):rect(u,s,b,y));
 const vec=q=>q.map(v=>new T.Vector2(...v));
 const wall=new T.Shape(vec(rect(0,w,split,h)));
 wall.holes=maps.map(v=>new T.Path(vec(v)));
 d.add('plaster',new T.ExtrudeGeometry(wall,{depth:.42,bevelEnabled:false}).translate(0,0,-.423),C(p.lime),t,.021);
 const box=(m,x,y,z,W,H,D,c)=>d.box(m,W,H,D,x,y,z,C(c),t);
 const cell=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.022);
 const quad=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.022);
 for(const [i,[u,s,b,y,r]] of bays.entries()){
  const q=maps[i],l=u-s/2,f=u+s/2,z=p.depth*(i%2?.92:1);
  cell('oak',q,-.606,-.565,C('#3d4238',i));
  // Expose jamb, soffit and sill thickness around the cut.
  for(let j=0;j<q.length;j++){
   const A=q[j],B=q[(j+1)%q.length];
   quad(id===26?'oak':'limestone',[...A,z],[...B,z],[...B,-.50],[...A,-.50],C(id===26?p.frame:p.stone,j+17*i));
  }
  if(id===26){
   const columns=s>4?5:3;
   for(let j=0;j<columns;j++){
    const a=l+.11+j*(s-.22)/columns,bx=l+.11+(j+1)*(s-.22)/columns;
    cell('glazedLoft',[[a+.05,b+.11],[bx-.04,b+.11],[bx-.04,y-.13],[a+.05,y-.13]],-.490,-.443,C(p.glaze,j*9+i));
    box('oak',a+.010,(b+y)/2,-.315,.114,y-b-.09,.18,p.frame);
   }
   box('oak',u,(b+y)/2-.11,-.294,s-.055,.084,.155,p.frame);
   for(const x of [l-.023,f+.023])box('oak',x,(b+y)/2,.095,.18,y-b+.12,.38,p.frame);
   box('oak',u,y+.055,.093,s+.25,.197,.48,p.frame);
  }else{
   const Y=x=>y-r+r*Math.sqrt(Math.max(0,1-((x-u)/(s*.5))**2));
   for(let j=0;j<4;j++){
    const left=l+.12+j*(s-.24)/4,right=l+.12+(j+1)*(s-.24)/4,mid=(left+right)/2;
    const pane=[[left+.06,b+.14],[right-.047,b+.14],[right-.047,Y(right-.047)-.105],[mid,Y(mid)-.10],[left+.06,Y(left+.06)-.10]];
    cell('glazedLoft',pane,-.508,-.462,C(p.glaze,j*31+i));
    box('oak',left+.016,(b+.10+Y(left))/2,-.319,.122,Y(left)-b-.07,.15,p.frame);
   }
   box('oak',u,b+.94,-.303,s-.14,.106,.152,p.frame);
   for(const x of [l-.075,f+.075])for(let j=0;j<7;j++){
    const ht=(y-r-b)/7;
    box('limestone',x,b+(j+.5)*ht,.060,.185,ht-.016,.31,p.stone);
   }
   for(let j=0;j<14;j++){
    const a=(j+.012)*Math.PI/14,bx=(j+.988)*Math.PI/14;
    const A=(tf,o)=>[u+(s/2+o)*Math.cos(tf),y-r+(r+o)*Math.sin(tf)];
    cell('limestone',[A(a,0),A(bx,0),A(bx,.18),A(a,.18)],-.10,z+.041,C(p.stone,j+i*37));
   }
  }
  box('limestone',u,b-.058,.08,s+.27,.138,.56,p.stone);
  for(const off of [-.35,.35]){
   const x=u+s*off;
   cell('limestone',[[x-.14,b-.20],[x+.14,b-.20],[x+.117,b-.35],[x+.061,b-.47],[x-.114,b-.43]],-.032,.22,C(p.stone,i+5));
  }
 }
 // Join the new structure to the original lintels and roof with two
 // continuous plates and a visibly thick bearing instead of shelf brackets.
 box('oak',0,h-.138,.033,w+.035,.159,.25,p.frame);
 box(id===26?'oak':'limestone',0,split+.035,.027,w+.032,low?.112:.139,.19,id===26?p.frame:p.stone);
 return {lot:id,face,apertures:bays,minimumSill:Math.min(...bays.map(q=>q[2])),insetDepth:.443,maximumProjection:p.depth+.041,split,keptRoof:true,keptLowerDoors:true};
}
