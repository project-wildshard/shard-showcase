import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(...a)=>new T.Vector3(...a);
const rnd=k=>{const v=Math.sin(k*59.43+.228)*43952.701;return v-Math.floor(v);};
const vec=p=>p.map(v=>new T.Vector2(...v));
const rect=(x,y,a,b)=>[[x,y],[a,y],[a,b],[x,b]];
const tint=(c,k)=>c.clone().multiplyScalar(.80+.31*rnd(k));
const arch=(u,r,y,h,b)=>[[u-r,b],[u+r,b],...Array.from({length:33},(_,i)=>{
 const a=i*Math.PI/32;return [u+r*Math.cos(a),y+h*Math.sin(a)];
})];

// Three true cuts replace the west wall's flat ground storey. The roofs,
// upper windows, south entrance, and collision shell stay where they were.
export function cutServiceVaults({d,t,w,h,s,frontWall}){
 if(s.id!==21||h!==12||Math.abs(w-10.62)>.00001)throw Error('Unexpected service vault parcel');
 const blocks=C('#a89678'),reveal=C('#675c4b'),plaster=C('#a49479'),oak=C('#574638'),ochre=C('#a7885f');
 const thisFloor=3.265,openings=[
  {u:-3.27,r:1.11,sy:1.89,rise:.48,b:.47},
  {u:.018,r:1.19,sy:1.88,rise:.55,b:.39},
  {u:3.26,r:1.12,sy:1.86,rise:.52,b:.50},
 ];
 const piece=(m,p,a,b,c,k)=>d.add(m,prism(p,a,b),tint(c,k),t,.018,k);
 const box=(m,a,b,c,x,y,z,tone,k)=>d.add(m,new T.BoxGeometry(a,b,c).translate(x,y,z),tint(tone,k),t,.019,k);
 frontWall(d,w,h,t,s,{doors:false,short:true,workyardBase:{splitY:thisFloor,build:()=>{
  const out=new T.Shape(vec(rect(-w/2,0,w/2,thisFloor)));
  for(const p of openings)out.holes.push(new T.Path(vec(arch(p.u,p.r,p.sy,p.rise,p.b))));
  d.add('plaster',new T.ExtrudeGeometry(out,{depth:.77,bevelEnabled:false}).translate(0,0,-.777),plaster,t,.020,721);
  let course=0;
  for(let j=0;j<9;j++){
   const y=.034+j*.347,hi=y+.329,segments=[],limits=[];
   for(const p of openings){
    if(hi<p.b||y>p.sy+p.rise+.18)continue;
    const k=Math.max(0,(y-p.sy)/(p.rise+.14)),rx=(p.r+.17)*Math.sqrt(Math.max(0,1-k*k));
    limits.push([p.u-rx-.071,p.u+rx+.071]);
   }
   let a=-w/2+.018;for(const [l,r] of limits){if(l>a)segments.push([a,l]);a=Math.max(a,r);}if(a<w/2-.02)segments.push([a,w/2-.02]);
   for(const [from,to] of segments){
    for(let x=from,k=0;x<to-.07;k++){
     const seed=j*624+k*123+Math.floor(from*456),b=Math.min(to,x+.424+.34*rnd(seed)),c=Math.min(.061,(b-x)*.21);
     if(b-x>.096)piece('limestone',[[x+c,y],[b-c,y+.013],[b,y+.074],[b-c*.44,hi-.017],[x+c,hi],[x,y+.069]],-.033,.055+.033*rnd(seed+11),blocks,seed);
     x=b+.016;course++;
    }
   }
  }
  for(const [i,p] of openings.entries()){
   const {u,r,sy,rise,b}=p;
   const ring=(a,out)=>[u+(r+out)*Math.cos(a),sy+(rise+out)*Math.sin(a)];
   for(let j=0;j<18;j++){
    const a=(j+.044)*Math.PI/18,e=(j+.956)*Math.PI/18,th=.165+.047*rnd(i*79+j*31),seed=i*321+j*17;
    piece('limestone',[ring(a,0),ring(a,th),ring(e,th),ring(e,0)],-.030,.104+.04*rnd(seed+9),blocks,seed);
   }
   for(const side of [-1,1])for(let j=0;j<5;j++){
    const y=b+(sy-b)*j/5,k=b+(sy-b)*(j+1)/5,a=u+side*r;
    piece('limestone',rect(side<0?a-.167:a,y+.008,side<0?a:a+.167,k-.009),-.055,.108,blocks,i*31+j*83+side);
   }
   piece('oak',arch(u,r*.95,sy,rise*.93,b+.065),-.722,-.687,reveal,i*87);
   const s=i===1?C('#536052'):C('#775945');
   for(let j=0;j<12;j++){
    const x=(j-5.5)*r*.154,top=sy+rise*Math.sqrt(Math.max(0,1-(x/r)**2))-.036;
    box('oak',r*.140,top-b-.088,.057,u+x,(top+b+.088)/2,-.63,s,i*517+j*51);
   }
   for(const y of [b+.32,b+.95])box('iron',r*1.68,.064,.057,u,y,-.589,C('#544b3a'),i*171+y);
   box('limestone',r*2+.39,.174,.46,u,b-.082,.042,ochre,i*341);
   box('limestone',r*2+.48,.083,.54,u,b+.013,.057,blocks,i*453);
  }
  box('limestone',w-.022,.132,.249,0,3.211,.055,blocks,718);
  return course;
 }}});
 return {lot:21,side:'west',vaults:openings.length,revealDepth:.69,maximumProjection:.327,nativeGeometryChanged:false};
}

function pipe(d,points,r,t,c,k){
 const curve=new T.CatmullRomCurve3(points.map(x=>V(...x)));
 d.add('iron',new T.TubeGeometry(curve,points.length*6,r,10,false),tint(c,k),t,.022,k);
}
function cisternFoot(d,t,floorY,u,v,w,k){
 const p=V(u,.5,v).applyMatrix4(t),y=floorY(p.x,p.z);
 if(y===null||y<-.07||y>.16)throw Error('Pressure gallery feet lost native support');
 d.add('limestone',prism(rect(u-w/2,y+.014,u+w/2,y+.31),v-.26,v+.26),C('#8c826d'),t,.023,k);
 return [p.x,y,p.z];
}
// A functional pressure station sits in the dead corner, clear of the three
// existing entries. Bronze, verdigris, and tapered stone distinguish it from
// the ashlar warehouse, rather than repeating a second awning.
export function fitPumpPressureGallery({scene,lots,floorY}){
 const l=lots[33];if(l.x1!==-42||l.z1!==32||l.h!==9)throw Error('Unknown pump house corner');
 const d=drafter(),g=new T.Group();g.name='Pump House southeast pressure gallery and wall return';
 const cu=C('#6f5541'),green=C('#566e5d'),bronze=C('#927351'),iron=C('#414743'),stone=C('#8d8670');
 const z=31.6,x=-42.4,a=new T.Matrix4().makeTranslation(-49,0,z),b=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(x,0,26);
 const U=4.81,foot=cisternFoot(d,a,floorY,U,.40,1.28,603);
 const stack=[[.30,.31],[.33,.39],[.38,.48],[.39,.69],[.39,1.65],[.35,1.784],[.25,1.86],[.17,1.94],[.17,2.06],[.106,2.10]];
 const belt=(r,y,h,t,u,v,c,k)=>d.add('iron',new T.CylinderGeometry(r,r,h,24,1).translate(u,y,v),c,t,.028,k);
 d.add('iron',new T.LatheGeometry(stack.map(p=>new T.Vector2(...p)),32).translate(U,0,.47),green,a,.035,798);
 for(const [i,y] of [.48,.67,1.616,1.734].entries())belt(i===3?.383:.407,y,.075,a,U,.47,bronze,i+491);
 belt(.205,1.984,.111,a,U,.47,cu,881);belt(.211,2.061,.076,a,U,.47,bronze,739);
 for(let i=0;i<12;i++){
  const j=i*Math.PI/6;belt(.027,2.109,.033,a,U+.166*Math.cos(j),.47+.166*Math.sin(j),iron,531+i);
 }
 // Pipe radius and bend positions are the same in both design views. No
 // suspension over a playable lane; the line hugs its parent wall.
 pipe(d,[[U,2.08,.47],[U,2.69,.47],[U+.10,2.87,.397],[U+.33,2.93,.223],[6.58,2.93,.223],[6.741,2.93,.188],[6.807,2.93,.026],[6.823,2.93,-.223]],.084,a,cu,973);
 pipe(d,[[-5.377,2.93,.223],[-4.929,2.93,.223],[-4.768,2.80,.281],[-4.73,2.52,.31],[-4.73,1.02,.31],[-4.73,.76,.40],[-4.73,.71,.53]],.084,b,green,711);
 for(const [i,y] of [1.48,2.41].entries()){
  d.box('iron',.31,.14,.17,-4.73,y,.049,iron,b);
  belt(.122,y,.118,b,-4.73,.31,bronze,517+i);
 }
 const wheel=new T.TorusGeometry(.225,.024,9,24).translate(-4.73,1.38,.51);
 d.add('iron',wheel,cu,b,.017,496);
 for(let i=0;i<6;i++){
  const f=i*Math.PI/3;
  d.bar('iron',[-4.73,1.38,.51],[-4.73+.206*Math.cos(f),1.38+.206*Math.sin(f),.51],.031,.028,bronze,b);
 }
 // Wide low stone inspection sill, anchored directly against the quadrant.
 for(let j=0;j<4;j++){
  const u=4.21+j*.41;
  d.add('limestone',prism([[u,.342],[u+.41,.329],[u+.381,.451],[u+.019,.453]],.066,.73),tint(stone,j*37),a,.018,j+736);
 }
 const raw=d.attach(g);scene.add(g);
 return {lot:34,stationFoot:foot,pressureDrum:true,valveReturn:true,triangleCount:Object.values(raw).reduce((a,b)=>a+b,0),maximumProjection:.89,addedCollider:false};
}

// The south entrance is what the archived street camera sees most clearly.
// One continuous cloth canopy unifies the door with its flanking windows.
export function fitServiceCanopy({scene,lots,floorY}){
 const l=lots[20];if(l.x0!==-65||l.z1!==-36)throw Error('Service house south moved');
 const d=drafter(),g=new T.Group();g.name='Service house 21 south mineral-blue cloth canopy';
 const t=new T.Matrix4().makeTranslation(-60,0,-36.44);
 const sky=C('#465a65'),thread=C('#67777b'),wood=C('#574636'),iron=C('#494b42'),unbleached=C('#a3977d');
 const lo=-4.15,hi=3.27,n=25,z0=.07,z1=.98;
 const H=(x,z)=>{
  const q=(z-z0)/(z1-z0);
  return 3.54-.32*q-.094*Math.sin(Math.PI*q)+.045*Math.sin((x-lo)*2.66+q*2.32)*q*q;
 };
 for(let i=0;i<n;i++){
  const x=lo+(hi-lo)*i/n,y=lo+(hi-lo)*(i+1)/n;
  const c=i%7===0?thread:sky;
  for(let j=0;j<7;j++){
   const z=z0+(z1-z0)*j/7,k=z0+(z1-z0)*(j+1)/7;
   const p=[x,H(x,z),z,y,H(y,z),z,x,H(x,k),k,y,H(y,k),k];
   d.add('linen',surf(p,[0,2,1,2,3,1]),tint(c,i*71+j*3),t,.013,i*139+j);
   d.add('linen',surf(p.map((v,k)=>k%3===1?v-.014:v),[0,1,2,2,1,3]),tint(c,i*71+j*3).multiplyScalar(.81),t,.013,1761+i*139+j);
  }
  const mid=(x+y)*.5,h=H(mid,z1),drop=.165+.048*Math.sin(i*.97);
  const hem=[[x,H(x,z1),z1],[y,H(y,z1),z1],[y,H(y,z1)-drop*.77,z1+.019],[mid,h-drop,z1+.043],[x,H(x,z1)-drop*.77,z1+.013]].flat();
  d.add('linen',surf(hem,[0,2,1,0,3,2,0,4,3]),tint(c,i*53+29),t,.019,617+i);
  d.bar('linen',[x,H(x,z1)-drop*.77,z1+.015],[mid,h-drop,z1+.043],.026,.023,unbleached,t);
  d.bar('linen',[mid,h-drop,z1+.043],[y,H(y,z1)-drop*.77,z1+.019],.026,.023,unbleached,t);
 }
 d.bar('oak',[lo-.08,3.531,.072],[hi+.08,3.531,.072],.133,.121,wood,t);
 for(const x of [lo+.16,-1.43,1.23,hi-.15]){
  const y=H(x,z1);
  d.bar('oak',[x,3.530,.085],[x,y-.039,z1],.074,.082,wood,t);
  d.bar('iron',[x,3.015,.061],[x,y-.060,.87],.047,.039,iron,t);
  d.box('iron',.122,.299,.051,x,3.101,.075,iron,t);
 }
 // Flush stone landing pieces remain under the awning, not in the street.
 let steps=0;
 for(let i=0;i<17;i++){
  const west=-63.96+i*.452,east=west+.428,far=-35.581+.060*Math.sin(i*1.73),near=-36.12;
  for(const [j,z] of [near,(near+far)*.5].entries()){
   const k=j===0?(near+far)*.5-.016:far;
   const corners=[[west+.031,z],[east-.021,z],[east,k],[west+.012,k]];
   const h=corners.map(([x,z])=>floorY(x,z));
   if(h.some(y=>y===null||y>.128||y<-.07)||Math.max(...h)-Math.min(...h)>.067)continue;
   const p=corners.flatMap(([x,z],i)=>[x,h[i]+.033,z]);
   d.add('road',surf(p,[0,2,1,0,3,2]),tint(unbleached,i*127+j*19),null,.02,i*71+j);steps++;
  }
 }
 if(steps<20)throw Error('Service landing has fewer than twenty supported slabs: '+steps);
 const draws=d.attach(g);scene.add(g);
 return {lot:21,side:'south',clothSpan:hi-lo,projection:z1,maxLandingLift:.036,standingPosts:0,landingPieces:steps,draws};
}
