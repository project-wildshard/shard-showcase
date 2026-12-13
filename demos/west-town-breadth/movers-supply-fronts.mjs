import {fitWheelwrightNorth} from './wheelwright-works.mjs';
import {buildSailmakerScreen} from './reservoir-and-sailworks.mjs';
import {atticOpenings,sceneSailAttic} from './sailhouse-attic.mjs';
import * as T from 'three';
import {prism,surf} from './rebuilt-block.mjs';

const C=h=>new T.Color(h);
const ran=s=>{const t=Math.sin(s*47.739+.75)*27391.87;return t-Math.floor(t);};
const cfg={
 14:{posts:7,oak:'#514e40',stone:'#898475',plaster:'#a3a18e',cloth:'#777667',gate:'#5d5040'},
 19:{posts:6,oak:'#63533d',stone:'#8a7c65',plaster:'#b4a38b',cloth:'#a08b66',gate:'#6e5941'},
};
const poly=coords=>coords.map(([x,y])=>new T.Vector2(x,y));

export function supplyFront(d,t,house,w,h,sailWing=false,sealTrade=false,reservoirAndSailworks=false,wheelwrightWorks=false) {
 const s=cfg[house.id],oak=C(s.oak),stone=C(s.stone),lime=C(s.plaster),gate=C(s.gate);
 const door=[[-.90,.05],[-.90,1.78],[-.60,2.35],[0,2.54],[.60,2.35],[.90,1.78],[.90,.05]];
 const rackW=w*.208,slots=[-w*.305,w*.305].map(u=>[u,rackW]);
 const newLoft=wheelwrightWorks&&house.id===14;
 const slitRows=newLoft?[]:house.sets.slice(1).flatMap(y=>[-w*.28,0,w*.28].map(u=>[u,y]));
 const screen=reservoirAndSailworks&&house.id===19;
 const attic=sailWing&&house.id===19&&!screen?atticOpenings(w):[];
 const outer=new T.Shape(poly([[-w/2,0],[w/2,0],[w/2,newLoft?3.115:screen?3.19:h],[-w/2,newLoft?3.115:screen?3.19:h]]));
 const rack=(u,m)=>[[u-m/2,.72],[u-m/2,2.84],[u+m/2,2.84],[u+m/2,.72]];
 const slit=(u,y)=>[[u-.42,y-.50],[u-.42,y+.50],[u+.42,y+.50],[u+.42,y-.50]];
 for(const p of [door,...slots.map(v=>rack(...v)),...slitRows.map(v=>slit(...v)),...attic.map(q=>q.points)])outer.holes.push(new T.Path(poly(p)));
 d.add('plaster',new T.ExtrudeGeometry(outer,{depth:.34,steps:1,bevelEnabled:false}).translate(0,0,-.34),lime,t,.015);
 for(let row=0;row<3;row++)for(let x=-w/2+.022,k=0;x<w/2-.1;k++){
  const e=Math.min(w/2-.019,x+.38+.43*ran(h+71*k+row*48)),y=.046+row*.216;
  if((x>1.04||e< -1.04)&&e-x>.12)d.add('limestone',prism([[x+.021,y],[e-.021,y+.010],[e,y+.158],[e-.02,y+.202],[x+.009,y+.194]],-.044,.05+.022*ran(k+37*row)),stone.clone().multiplyScalar(.85+.25*ran(k*3+row*7)),t);
  x=e+.014;
 }
 d.add('oak',prism(door,-.67,-.57),gate.clone().multiplyScalar(.61),t);
 for(let i=0;i<11;i++){
  const u=(i-5)*.155,top=2.44-.46*Math.max(0,Math.abs(u)-.14);
  d.box('oak',.148,top-.104,.079,u,(top+.104)*.5,-.43,gate.clone().multiplyScalar(.81+.28*ran(i+house.id)),t);
 }
 for(const x of [-1,1]){
  d.add('limestone',prism([[x*.92,.06],[x*1.13,.06],[x*1.1,1.88],[x*.87,1.84]],-.21,.068),stone,t);
  d.bar('limestone',[x*.98,1.83,-.005],[x*.63,2.47,-.005],.18,.158,stone,t);
  d.bar('limestone',[x*.64,2.47,-.005],[0,2.62,-.005],.18,.158,stone,t);
 }
 d.box('iron',1.52,.064,.055,0,1.56,-.365,C('#554d43'),t);
 for(const [u,m] of slots){
  d.add('oak',prism(rack(u,m),-.71,-.61),oak.clone().multiplyScalar(.52),t);
  for(const x of [-1,1])d.box('oak',.151,2.24,.34,u+x*m/2,1.79,-.07,oak,t);
  for(const y of [.71,1.40,2.86])d.box(y===.71?'limestone':'oak',m+.12,.113,.53,u,y,-.145,y===.71?stone:oak,t);
  d.box('oak',m-.06,.114,.34,u,1.89,-.352,oak,t);
  if(house.id===14){
   for(const shift of [-.38,.39]){
    const x=u+shift,y=1.96+shift*.29,r=.39+shift*.18;
    d.add('oak',new T.TorusGeometry(r,.044,8,28).translate(x,y,-.42),gate,t);
    for(let j=0;j<7;j++){
     const a=j*2*Math.PI/7;
     d.bar('oak',[x,y,-.42],[x+r*Math.cos(a),y+r*Math.sin(a),-.42],.034,.042,oak,t);
    }
   }
  }else for(let i=0;i<5;i++){
   const x=u+(i-2)*m*.16,hh=.86+.43*ran(i+u);
   d.add('linen',new T.CylinderGeometry(.102,.117,hh,12).rotateZ(-.18).translate(x,.78+hh*.5,-.39),C(s.cloth).multiplyScalar(.79+.35*ran(i*79+u)),t);
  }
 }
 if(screen)return {side:'south',lot:19,reveals:slots.length+1,doorU:0,maxProjection:.46,screen:buildSailmakerScreen({d,t,w,h})};
 if(newLoft)return {side:'north',lot:14,reveals:slots.length+1,doorU:0,maxProjection:.389,works:fitWheelwrightNorth({d,t,w,h,prism,surf})};
 const group=house.id===14?[3.15,4.79]:[3.19,4.94];
 const L=group[0],H=group[1],dy=H-L;
 const pitch=(w-.18)/s.posts;
 // Vertical siding has a deep continuous backing: seams render as seams, not holes.
 d.box('oak',w-.027,dy,.071,0,L+dy*.5,.014,oak.clone().multiplyScalar(.67),t);
 for(let i=0;i<s.posts;i++){
  const u=pitch*(i+.5-s.posts*.5);
  for(let j=0;j<Math.ceil(pitch/.193);j++){
   const n=Math.ceil(pitch/.193),q=pitch/n,x=u+q*(j+.5-n*.5),k=i*19+j;
   d.add('oak',prism([[x-q*.48,L+.04],[x+q*.46,L+.055],[x+q*.44,H-.043],[x-q*.47,H-.02]],.023,.06+.024*ran(k+house.id)),oak.clone().lerp(lime,.18).multiplyScalar(.82+.29*ran(k*5)),t);
  }
  const a=u-pitch/2;
  d.bar('oak',[a,L,.073],[a+.022,H,.079],.121,.123,oak,t);
 }
 for(const [u,y] of slitRows){
  d.box('glass',.90,1.06,.062,u,y,-.30,C('#31352e'),t);
  d.box('oak',1.11,.107,.214,u,y-.55,.029,oak,t);
  d.box('oak',.08,.98,.064,u,y,-.181,oak,t);
 }
 // Sloped drip flashing is kept within the stock facade's eave projection.
 for(const y of [L,H]){
  d.box('oak',w+.02,.142,.232,0,y,.038,oak,t);
  d.add('tile',surf([-w/2,y+.13,0,w/2,y+.13,0,-w/2,y+.068,.218,w/2,y+.068,.218],[0,2,1,1,2,3]),C(house.roof),t,.035);
 }
 const wing=attic.length?sceneSailAttic(d,t,w,attic,sealTrade):null;
 return {...(wing?{wing}:{}),side:house.id===14?'north':'south',lot:house.id,reveals:slots.length+slitRows.length+1,doorU:0,maxProjection:.218};
}
