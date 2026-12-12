import * as T from 'three';

const C=h=>new T.Color(h),V=p=>new T.Vector2(...p);
const R=k=>{const n=Math.sin(k*77.217+.23)*35541.623;return n-Math.floor(n);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
export const loftSplit=3.68;

export function buildSailLoft({d,t,w,h,face,prism,surf}){
 const west=face==='west';
 if(Math.abs(w-(west?8.7:10.2))>1e-7||h!==7.5)throw Error('Unsupported sail loft survey');
 const plaster=C('#a9a189'),oak=C('#4d4937'),end=C('#67533e'),stone=C('#928673'),tile=C('#535c54');
 const box=(m,x,y,z,a,b,c,k)=>d.box(m,a,b,c,x,y,z,k,t);
 const panel=(m,xy,a,b,c,k)=>d.add(m,prism(xy,a,b),c,t,.018,k);
 const plane=(m,a,b,c,e,k,i)=>d.add(m,surf([...a,...b,...c,...e],[0,1,2,0,2,3,0,3,2,0,2,1]),k,t,.018,i);
 const openings=west?[
  {left:-3.22,right:-.24,low:4.14,high:6.24,front:.52,cloth:3},
  {left:.13,right:3.37,low:4.14,high:6.24,front:.47,cloth:4},
 ]:[
  {left:-3.79,right:-1.18,low:4.35,high:5.86,front:.13,cloth:2},
  {left:-.76,right:1.45,low:4.35,high:5.86,front:.13,cloth:2},
  {left:1.82,right:3.77,low:4.54,high:5.86,front:.10,cloth:0},
 ];
 const shape=new T.Shape(rect(-w/2,loftSplit,w/2,h).map(V));
 for(const q of openings)shape.holes.push(new T.Path(rect(q.left,q.low,q.right,q.high).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.302,bevelEnabled:false}).translate(0,0,-.315),plaster,t,.019);
 let canvas=0;
 for(const [i,q] of openings.entries()){
  const {left:l,right:r,low,high,front:f}=q,span=r-l,u=(r+l)/2;
  panel('oak',rect(l,low,r,high),-.733,-.690,end.clone().multiplyScalar(.71),i);
  // Set the floor plate into the wall and cant the visible front towards
  // the center of the yard. Pale cloth can be seen through the deep bay.
  const c=west?.32:.06;
  const plan=[[l,-.022],[l+c,f],[r-c,f],[r,-.022]];
  plane('oak',[l,low-.15,-.031],[l+c,low-.15,f],[r-c,low-.15,f],[r,low-.15,-.031],oak,171+i);
  for(let j=0;j<3;j++){
   const [a,b]=[plan[j],plan[j+1]],e=y=>T.MathUtils.lerp(a[1],b[1],y);
   plane('oak',[a[0],low-.17,a[1]],[b[0],low-.17,b[1]],[b[0],low+.065,b[1]],[a[0],low+.065,a[1]],end,100+i*37+j);
   plane('oak',[a[0],high-.23,a[1]],[b[0],high-.23,b[1]],[b[0],high+.08,b[1]],[a[0],high+.08,a[1]],oak,200+i*51+j);
   if(j!==1){
    plane('oak',[a[0],low+.067,a[1]],[b[0],low+.067,b[1]],[b[0],high-.231,b[1]],[a[0],high-.231,a[1]],oak.clone().lerp(plaster,.20),300+i*33+j);
   }else{
    const width=b[0]-a[0],cols=west?4:3;
    for(let k=0;k<=cols;k++){
     const v=k/cols;
     box('oak',a[0]+width*v,(low+high-.17)/2,e(v),.115,high-low-.245,.185,oak);
    }
    box('oak',u,low+.31,f-.026,width,.088,.104,end);
    if(q.cloth===0){
     for(let k=0;k<12;k++)box('oak',u,low+.21+k*.074,f-.113,width-.083,.035,.061,end.clone().multiplyScalar(.85+.26*R(k+i*17)));
    }
   }
   const roof=west?.215:.145,z0=a[1]+roof,z1=b[1]+roof;
   for(let k=0;k<7;k++){
    const f=k/7,g=(k+1.03)/7;
    const ap=[a[0],L(high+.366,high+.058,f),L(-.117,z0,f)],bp=[b[0],L(high+.366,high+.058,f),L(-.117,z1,f)];
    const cp=[b[0],L(high+.366,high+.058,g),L(-.117,z1,g)],ep=[a[0],L(high+.366,high+.058,g),L(-.117,z0,g)];
    plane('tile',ap,bp,cp,ep,tile.clone().multiplyScalar(.86+.26*R(i*97+j*31+k)),391+i*37+k*13+j);
   }
  }
  for(const side of [-1,1]){
   const x=u+side*(span*.5-.33);
   panel('limestone',[[x-.104,low-.435],[x+.103,low-.435],[x+.162,low-.155],[x-.162,low-.155]],-.060,.183,stone,i*127+side);
   d.bar('oak',[x,low-.38,.044],[x,low-.127,f*.89],.111,.104,oak,t);
  }
  const cloth=['#ba9267','#c7ae87','#798e7e','#a7795e','#b8ad93'].map(C);
  const poleY=high-.33,z0=-.288;
  box('oak',u,poleY,z0,span-.35,.063,.087,end);
  for(let j=0;j<q.cloth;j++){
   const step=(span-.36)/q.cloth,x=l+.22+j*step,ww=step*(.77+.17*R(i*71+j)),hh=(high-low)*(.48+.21*R(i*76+j*29)),folds=9,n=10,pos=[],index=[];
   const tone=cloth[(i*2+j)%cloth.length];
   for(let y=0;y<=n;y++)for(let k=0;k<=folds;k++){
    const a=k/folds,b=y/n,f=Math.sin(a*Math.PI),wave=Math.sin(a*Math.PI*5.1+.4*b+j*.885);
    pos.push(x+a*ww+.035*b*Math.cos(a*3+j),poleY-b*(hh+.065*f),z0+.019+.061*f*b+.044*wave*(.25+.75*b));
   }
   for(let y=0;y<n;y++)for(let k=0;k<folds;k++){
    const a=y*(folds+1)+k,b=a+folds+1;index.push(a,b,a+1,a+1,b,b+1);
   }
   d.add('linen',surf(pos,index),tone,t,.025,j*71+i*181);
   d.add('linen',surf(pos,index.slice().reverse()),tone,t,.025,j*71+i*181);
   canvas++;
  }
 }
 // A springing beam and full-height outer jambs unify the face with the
 // old work floor, rather than stacking loose prop boxes on the wall.
 box('oak',0,loftSplit+.002,.053,w,.18,.226,oak);
 for(const x of [-w/2+.169,w/2-.169])box('oak',x,(h+loftSplit)/2,.017,.204,h-loftSplit-.10,.215,oak);
 box('oak',0,h-.113,.024,w,.157,.212,oak);
 return {lot:19,face,bays:openings.length,canvas,low:loftSplit,maxProjection:west?.74:.28,entranceKept:true,collisionChanged:false};
}
const L=T.MathUtils.lerp;
