import {buildParkCornerAttic} from './park-corner-attic.mjs';
import * as T from 'three';

// The Park lane is bookended by a limewashed tall house with a shallow
// canted oriel and the lower stone return of the neighboring loggia.
const C=t=>new T.Color(t);
const rand=k=>{const v=Math.sin(k*32.396+8.4)*38593.594;return v-Math.floor(v);};
const rect=(x,b,w,h)=>[[x-w/2,b],[x+w/2,b],[x+w/2,b+h],[x-w/2,b+h]];
const vec=ps=>ps.map(p=>new T.Vector2(...p));
function opening(x,b,half,y,rise){
 const pts=[[x-half,b],[x+half,b]];
 for(let j=0;j<=24;j++){const a=Math.PI*j/24;pts.push([x+half*Math.cos(a),y+rise*Math.sin(a)]);}
 return pts;
}
export function parkLaneWall({d,t,l,s,side,w,prism,surf,cornerAttic=false}){
 const tall=s.id===30,h=l.h,expected=tall?'east':'north';
 if(side!==expected||Math.abs(w-(tall?10.7:12.2))>1e-7)throw Error('Park lane wall changed lot');
 const wall=C(tall?'#aba283':'#ab997d'),stone=C(tall?'#85846f':'#948570'),
  dress=C(tall?'#aaa890':'#b8a489'),oak=C(tall?'#515b4a':'#594638'),
  dark=C('#31342b'),glass=C('#333b37');
 const peak=tall&&cornerAttic?9.24:h,base=tall?3.15:3.28,upper=tall?(cornerAttic?[4.47,7.14]:[4.47,7.14,9.62]):[5.32],holes=[];
 if(!tall)holes.push({x:0,b:.048,a:.90,y:1.74,r:.90,door:true});
 for(const x of tall?[-3.17,0,3.17]:[-4.02,4.02])
  holes.push({x,b:.97,a:tall?.78:.81,y:2.24,r:tall?.30:.40,close:true});
 for(const cy of upper)for(const x of tall?[-3.21,0,3.21]:[-3.67,0,3.67]){
  if(tall&&x===0&&cy!==9.62)continue; // real canted bay, built below
  holes.push({x,b:cy-.77,a:.58,y:cy+.60,r:.145});
 }
 const shape=new T.Shape(vec(rect(0,0,w,peak)));
 for(const q of holes)shape.holes.push(new T.Path(vec(opening(q.x,q.b,q.a,q.y,q.r))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.31,bevelEnabled:false}).translate(0,0,-.313),wall,t,.013);
 let stones=0;
 const box=(m,w,h,d0,x,y,z,c)=>d.box(m,w,h,d0,x,y,z,c,t);
 const p=(m,ps,b,f,c)=>d.add(m,prism(ps,b,f),c,t,.018);
 // The face joints follow the actual windows, not a stone texture pasted over them.
 for(let row=0;row<10;row++){
  const y0=row*base/10,y1=(row+1)*base/10;
  const cuts=holes.filter(q=>q.b<y1+.012&&q.y+q.r>y0-.012).map(q=>[q.x-q.a-.136,q.x+q.a+.136]);
  const edges=[-w*.5+.014,...cuts.flat(),w*.5-.014].sort((a,b)=>a-b);
  for(let gap=0;gap<edges.length-1;gap+=2){
   const edge=edges[gap+1];
   for(let x=edges[gap],j=0;x<edge-.04;j++){
    const r=rand(s.id*47+row*511+gap*31+j*81),a=y0+.014,b=y1-.013;
    const end=Math.min(edge,x+.39+.61*r);
    const lo=x+.009,hi=end-.009,ch=.023+r*.031;
    if(hi-lo>.052){
     p('limestone',[[lo+ch,a],[hi-ch,a+.006],[hi,a+.054],[hi-.027,b],[lo+.019,b-.008],[lo,a+.062]],-.030,.047+r*.045,stone.clone().multiplyScalar(.78+.31*r));stones++;
    }
    x=end;
   }
  }
 }
 // Stepped cornice wraps the masonry, with a tucked shadow at both reveals.
 for(const [y,dy,z,d0,tone] of [[base-.016,.19,.065,.15,stone],[base+.132,.11,.088,.23,dress],[h-.143,.228,.031,.115,stone]])
  box('limestone',w+.008,dy,d0,0,y,z,tone);
 let arches=0;
 for(const [i,q] of holes.entries()){
  const {x,b,a,y,r,door,close}=q;
  const path=opening(x,b,a,y,r);
  p(door||close?'oak':'glass',path,-.351,-.268,door?C(s.door):close?oak:glass);
  const d0=door?.193:.148,edge=door?.132:.109;
  for(const side of [-1,1]){
   const n=door?6:4;
   for(let j=0;j<n;j++){
    const y0=b+(y-b)*j/n,y1=b+(y-b)*(j+1)/n,cx=x+side*(a+d0*.5);
    box('limestone',d0,y1-y0-.013,.191,cx,(y0+y1)*.5,.024,dress.clone().multiplyScalar(.82+.18*rand(i*71+j*41+side)));
   }
  }
  for(let j=0;j<11;j++){
   const f=Math.PI*j/11+.013,g=Math.PI*(j+1)/11-.013;
   const pos=(u,k)=>[x+(a+k)*Math.cos(u),y+(r+k)*Math.sin(u)];
   p('limestone',[pos(g,0),pos(f,0),pos(f,d0),pos(g,d0)],-.044,edge+(j===5?.023:0),
    dress.clone().multiplyScalar(.82+.21*rand(17+i*81+j*57)));
  }
  arches++;
  if(door)box('limestone',2.23,.078,.53,x,.049,-.015,dress);
  else box('limestone',2*a+.38,.132,.36,x,b-.028,.018,dress);
  if(door||close){
   const n=door?15:12;
   for(let j=0;j<n;j++){
    const u=((j+.5)/n*2-1)*a,top=y+r*Math.sqrt(1-u*u/(a*a))-.041;
    box('oak',a*2/n-.010,top-b-.039,.034,x+u,(b+.039+top)*.5,-.214,oak.clone().lerp(C(s.door),door?.82:.07).multiplyScalar(.80+.28*rand(i*101+j*49)));
   }
   for(const k of [.37,.76])box('iron',2*a-.082,.051,.026,x,b+(y-b)*k,-.189,dark);
  }else{
   box('oak',.061,y+r-b,.062,x,(b+y+r)*.5,-.197,oak);
   box('oak',2*a,.050,.080,x,b+(y-b)*.52,-.197,oak);
  }
 }
 if(tall){
  // Faceted projecting oriel, not a rectangular box. Closed glazed
  // sections form the primary street-side rhythm; no walkable ledge.
  const outline=[[-1.23,-.021],[-.83,.269],[.83,.269],[1.23,-.021]];
  const strip=(kind,a,b,h0,h1,c)=>{
   d.add(kind,surf([a[0],h0,a[1],b[0],h0,b[1],b[0],h1,b[1],a[0],h1,a[1]],[0,1,2,0,2,3]),c,t,.012);
  };
  for(let j=0;j<3;j++){
   const a=outline[j],b=outline[j+1],mid=(f)=>[T.MathUtils.lerp(a[0],b[0],f),T.MathUtils.lerp(a[1],b[1],f)];
   for(const [lo,hi] of [[3.60,3.93],[5.43,6.39],[7.97,8.19]])strip('oak',a,b,lo,hi,oak);
   for(const [lo,hi] of [[3.93,5.43],[6.39,7.97]]){
    strip('glass',a,b,lo,hi,glass);
    d.bar('oak',[a[0],lo,a[1]+.015],[a[0],hi,a[1]+.015],.073,.063,oak,t);
    const c=mid(.52),y=lo+(hi-lo)*.55;
    d.bar('oak',[c[0],lo,c[1]+.019],[c[0],hi,c[1]+.019],.053,.047,oak,t);
    d.bar('oak',[a[0],y,a[1]+.019],[b[0],y,b[1]+.019],.059,.068,oak,t);
   }
   const c=[a[0]*1.052,.073+a[1]],e=[b[0]*1.052,.073+b[1]];
   // The top flashing is a closed slope back to the wall.
   d.add('iron',surf([c[0],8.05,c[1],e[0],8.05,e[1],e[0],8.43,-.074,c[0],8.43,-.074],[0,1,2,0,2,3]),C('#5c6559'),t);
  }
  const soffit=outline.flatMap(([x,z])=>[x,3.60,z]);
  d.add('oak',surf(soffit,[0,2,1,0,3,2]),oak,t);
  for(const x of [-.83,.83])d.bar('oak',[x,3.11,.022],[x,3.61,.248],.124,.16,oak,t);
  for(const x of [-w*.5+.15,w*.5-.15])for(let j=0;j<17;j++)
   box('limestone',j%2?.23:.29,.235,.12,x,3.42+j*.48,.017,stone.clone().multiplyScalar(.96+.14*rand(j*67+x)));
 }
 const attic=tall&&cornerAttic?buildParkCornerAttic({d,t,w,h,lower:peak,side,prism,surf}):null;
 return {id:s.id,side,stones,arches,...(attic?{attic}:{}),cantedOriel:tall,nativeCollisionChanged:false,existingDoorKept:!tall,
  doorAxis:!tall?[t.elements[12],t.elements[14]]:null};
}
