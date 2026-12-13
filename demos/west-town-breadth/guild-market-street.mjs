import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=h=>new T.Color(h),V=(...p)=>new T.Vector3(...p);
const {lerp:L,clamp}=T.MathUtils;
const R=i=>{const z=Math.sin(i*33.6823+17.1)*41831.537;return z-Math.floor(z);};
const shade=(a,b,i)=>C(a).lerp(C(b),R(i));
const sites=[
 {id:'Rook metalwork',lot:1,x:-68.78,side:-1,w:4.62,out:1.66,k:118,tint:['#6a7560','#ae8c5a'],mode:'metal'},
 {id:'Smith finished wares',lot:2,x:-62.10,side:1,w:4.71,out:1.68,k:312,tint:['#9a4b34','#d3a474'],mode:'metal'},
 {id:'Mercer dye stall',lot:3,x:-84.86,side:-1,w:4.60,out:1.51,k:462,tint:['#315e5c','#b4a866'],mode:'cloth'},
 {id:'Joinery deliveries',lot:4,x:-79.01,side:1,w:4.92,out:1.49,k:971,tint:['#9a693b','#c7ac75'],mode:'cloth'},
 {id:'Weigh House loading',lot:5,x:-113.38,side:1,w:4.92,out:1.57,k:1279,tint:['#705544','#a3946a'],mode:'produce'},
];
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const wood=C('#665045'),iron=C('#554639'),grass=C('#5c6d42');

function pottery(d,t,u,v,z,h,w,k,glaze){
 const line=[[0,0],[.27,0],[.44,.11],[.54,.38],[.50,.64],[.35,.83],[.32,.93],[.37,.98],[.38,1.00],[.32,1.01],[.32,.96],[.27,.91],[.30,.80],[.41,.63],[.45,.38],[.38,.16],[.19,.105],[0,.105]];
 const p=line.map(([a,b])=>new T.Vector2(a*w*(.91+.18*R(k)),b*h));
 const geo=new T.LatheGeometry(p,22).translate(u,v,z);
 d.add('tile',geo,glaze,t,.025,k);
 for(const [i,a] of [.12,.91].entries()){
  const radius=w*(i?.31:.43);
  const ring=new T.TorusGeometry(radius,.014,5,18).rotateX(Math.PI/2).translate(u,v+h*a,z);
  d.add('tile',ring,glaze.clone().multiplyScalar(i?.71:1.21),t,.026,k+i);
 }
}
function basket(d,t,u,y,z,w,k,mode){
 const H=.30+.17*R(k),tone=shade('#8f7650','#bd9a59',k);
 const body=new T.LatheGeometry([[.18,0],[.29,.07],[.39,.36],[.46,.89],[.46,.98],[.42,.99],[.41,.89],[.31,.40],[.27,.11],[.17,.05],[0,.035]].map(([x,y])=>new T.Vector2(x*w,y*H)),19)
  .translate(u,y,z);
 d.add('oak',body,tone,t,.034,k);
 for(let i=0;i<6;i++){
  const h=i/5,r=w*(.275+h*.176);
  d.add('oak',new T.TorusGeometry(r,.015,5,19).rotateX(Math.PI/2).translate(u,y+L(.07,.965,h)*H,z),tone.clone().multiplyScalar(.82+.25*R(k+i)),t,.03,k+i);
 }
 if(mode==='produce'){
  for(let i=0;i<22;i++){
   const a=i*2.39995,s=Math.sqrt(R(k+i*77))*w*.315,x=u+Math.cos(a)*s,zz=z+Math.sin(a)*s;
   const p=new T.SphereGeometry(.053+.035*R(k+i*191),8,6).scale(.92+.22*R(k+2*i),.82+.30*R(k+3*i),1);
   d.add('tile',p.translate(x,y+H*(.83+.13*R(i+k)),zz),shade(i%3?'#794233':'#ac884e',i%3?'#c26542':'#c6a35c',99+i+k),t,.05,k+i);
  }
 }
}
function drape(d,t,q,w,lo,hi,z0,z1,top,drop){
 const nx=27,nz=17,vs=[],ix=[[],[]];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz, x=L(lo,hi,u)+(v*v*.047*Math.sin(u*17+q.k));
  const z=L(z0,z1,v)+.045*Math.sin(u*14+v*4)*v*v;
  const y=top-drop*v+ .10*Math.sin(u*5.1)*Math.sin(v*Math.PI)+
   .081*Math.sin(u*17+q.k+v*2.7)*v+.008*Math.sin(i*1.71+j)*v;
  vs.push(x,y,z);
  if(i&&j){
   const a=vs.length/3-1,b=a-nx-1;
   const stripe=u<.063||u>.95||v>.86||Math.abs(u-.5)*3+Math.abs(v-.53)*2<.24;
   ix[stripe?1:0].push(b-1,b,a-1,b,a,a-1);
  }
 }
 const n=vs.length/3;
 for(let i=0;i<2;i++){
  const s=ix[i],p=[];
  for(let j=0;j<s.length;j+=3)p.push(s[j],s[j+1],s[j+2],s[j]+n,s[j+2]+n,s[j+1]+n);
  d.add('linen',surf([...vs,...vs],p),C(q.tint[i]),t,.022,q.k+31*i);
 }
}
function table(d,t,q,y,x){
 const z=.93,W=q.w*.43;
 d.box('oak',W,.111,.71,x,y+.9,z,shade('#705039','#836145',q.k),t);
 d.box('oak',W+.045,.047,.751,x,y+.963,z,shade('#8d6a4b','#a78b62',q.k+8),t);
 for(const i of [-1,1])for(const j of [-1,1]){
  d.bar('oak',[x+i*W*.423,y+.035,z+j*.27],[x+i*W*.395,y+.861,z+j*.23],.091,.106,wood,t);
 }
 d.bar('oak',[x-W*.44,y+.27,z-.268],[x+W*.44,y+.27,z-.268],.079,.104,wood,t);
}
function clothRack(d,t,q,y){
 for(const x of [-.79,.79])d.bar('oak',[x,y+.13,.43],[x,y+2.56,.32],.093,.103,wood,t);
 d.bar('oak',[-.84,y+2.55,.33],[.85,y+2.55,.33],.071,.1,wood,t);
 for(let i=0;i<4;i++){
  const u=-.75+i*.41,k=q.k+i*57;
  const spec={...q,k,tint:[q.tint[0],i%2?'#c4ae78':'#ac895b']};
  drape(d,t,spec,.30,u,u+.345,.33,.38,y+2.49-(i%2)*.12,1.06+.25*R(k));
 }
}
function goods(d,t,q,y){
 const stack=(u,z,k)=>{
  const w=.37+.13*R(k),h=.4+.04*R(k+1);
  const P=[[-w*.5,0],[w*.48,.011],[w*.52,.069],[w*.47,h],[-w*.42,h+.017],[-w*.51,.097]];
  d.add('oak',prism(P,-.245,.243).translate(u,y+.018,z),shade('#76604a','#987453',k),t,.038,k);
  for(let i=0;i<3;i++){const zed=z+(i-1)*.147;d.bar('oak',[u-w*.46,y+h+.019,zed],[u+w*.46,y+h+.019,zed],.033,.057,wood,t);}
 };
 table(d,t,q,y,q.mode==='cloth'?.46:0);
 if(q.mode==='cloth'){
  clothRack(d,t,q,y);for(let i=0;i<4;i++){
   const p=new T.CylinderGeometry(.104,.107,.36+.08*i,14).rotateZ(Math.PI/2).translate(.43+(i-1.5)*.20,y+1.075,.90);
   d.add('linen',p,shade(q.tint[0],q.tint[1],i+q.k),t,.025,i+q.k);
  }
 }else if(q.mode==='metal'){
  for(let i=0;i<3;i++)pottery(d,t,(i-1)*.46,y+.993,.88,.27+.055*i,.32,q.k+i*71,shade('#697568','#a58962',q.k+i));
  const arc=new T.CatmullRomCurve3([V(-.46,y+1.06,1.11),V(-.18,y+1.13,1.11),V(.08,y+1.03,1.11)]);
  d.add('iron',new T.TubeGeometry(arc,16,.038,8),iron,t,.026,93);
 }else{
  for(let i=0;i<3;i++)basket(d,t,(i-1)*.54,y+.978,.9,.48,q.k+19*i,'produce');
 }
 stack(-q.w*.32,.81,q.k+14);basket(d,t,q.w*.32,.019+y,.83,.63,q.k+23,q.mode);
}
function build(scene,q,floorY,lots){
 const l=lots[q.lot-1];
 const wall=q.side<0?l.z1:l.z0;
 if(q.x-q.w/2<l.x0||q.x+q.w/2>l.x1||Math.abs(wall)!==6)throw Error(q.id+' no longer aligns to its shop');
 const t=new T.Matrix4().makeRotationY(q.side>0?Math.PI:0).setPosition(q.x,0,wall);
 const d=drafter(),g=new T.Group();g.name=q.id;
 const x=q.w*.5;
 const front=z=>q.side>0?wall-z:wall+z;
 const support=[];
 for(const u of [-.84,-.41,0,.41,.84])for(const z of [.52,1.10,q.out-.12]){
  const X=q.x+q.side*u*x,o=front(z),y=floorY(X,o);
  if(y!==null&&y<.25&&y>-.10)support.push(y);
 }
 if(support.length<13)throw Error(q.id+' lost sidewalk support');
 const y=Math.min(...support);
 // Hangs from known wall line, no posts in the through route. Small
 // forebay furniture is bound to the outer 1.5 m of the existing street.
 const arch=y+3.23,lo=-x,hi=x;
 drape(d,t,q,q.w,lo,hi,-.035,q.out,arch,.64);
 for(const u of [-x+.17,0,x-.17]){
  d.bar('oak',[u,arch+.023,-.29],[u,arch-.60,q.out-.064],.115,.144,wood,t);
  d.bar('oak',[u,arch-.86,-.13],[u,arch-.61,q.out-.22],.104,.115,wood,t);
  d.box('limestone',.22,.34,.20,u,arch-.66,-.035,C('#93866d'),t);
 }
 d.bar('iron',[lo+.011,arch-.65,q.out],[hi-.011,arch-.65,q.out],.042,.058,iron,t);
 goods(d,t,q,y);d.attach(g);scene.add(g);
 return {id:q.id,lot:q.lot,width:q.w,reach:q.out,supports:support.length};
}
export function buildGuildMarketStreet({scene,floorY,lots}){
 const root=new T.Group();root.name='Guild Market: five working frontages';scene.add(root);
 const stalls=sites.map(q=>build(root,q,floorY,lots));
 scene.updateMatrixWorld(true);
 let min=Infinity;
 for(const g of root.children){
  const b=new T.Box3().setFromObject(g,true);
  min=Math.min(min,Math.min(Math.abs(b.min.z),Math.abs(b.max.z)));
 }
 if(min<4.24)throw Error('Market furniture enters the street reserve: '+min);
 return {stalls,leftClearance:+min.toFixed(3),useNativeRoute:true,visualOnly:true};
}
