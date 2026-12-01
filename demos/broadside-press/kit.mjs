import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const oak=['#664531','#73523b','#79523a','#77593f'].map(x=>mat(x,.87));
const dark=mat('#354139',.72,.43),brass=mat('#a7774f',.54,.61),lead=mat('#606666',.61,.61),red=mat('#955441',.87),line=mat('#c7a879',.94);
const sheets=['#d3bc8e','#e3cb9d','#d0b181','#bca679'].map(x=>{const a=mat(x,.98);a.side=T.DoubleSide;return a});
function screw(g,y0,y1){
 rod(g,dark,[0,y0,0],[0,y1,0],.096,.096,14);
 const pts=[];for(let i=0;i<=196;i++){
  const t=i/196,a=t*14*Math.PI;pts.push(new T.Vector3(.102*Math.cos(a),y0+.035+(y1-y0-.06)*t,.102*Math.sin(a)));
 }
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),175,.013,5,false),lead);
}
export function press(){
 const g=new T.Group();g.name='WSC-PROP-121 Town broadside screw press';
 for(const x of [-.76,.76])for(const z of [-.35,.35]){
  const foot=box(g,oak[1],x,.445,z,.132,.89,.145);foot.rotation.z=Math.sign(x)*.045;
  box(g,dark,x,.081,z,.163,.162,.169);
 }
 box(g,oak[0],0,.78,.0,1.61,.117,.79);
 for(let i=0;i<7;i++)box(g,oak[i%4],0,.886,(i-3)*.141,1.94,.11,.140);
 for(const x of [-.59,.59]){
  box(g,dark,x,1.022,-.039,.263,.19,.56);
  box(g,oak[1],x,1.529,-.055,.162,1.15,.184);
  for(const y of [1.09,1.88])box(g,dark,x,y,-.061,.189,.073,.214);
  for(const z of [-.16,.065])rod(g,brass,[x,1.89,z],[x,1.906,z],.026,.020,8);
 }
 box(g,oak[2],0,2.072,-.055,1.51,.224,.26);
 for(const x of [-.59,.59])box(g,dark,x,2.064,-.052,.202,.272,.288);
 rod(g,brass,[0,1.965,-.034],[0,2.216,-.034],.166,.166,14);
 screw(g,1.226,2.379);
 rod(g,brass,[-.64,2.34,0],[.65,2.34,0],.031,.031,10);
 for(const x of [-.634,.629])mesh(g,new T.SphereGeometry(.066,12,8),oak[2],x,2.34,0);
 box(g,dark,0,1.202,.02,.89,.14,.61);
 box(g,lead,0,1.02,.13,.99,.102,.66);
 for(const x of [-.465,.465])box(g,brass,x,1.08,.13,.031,.031,.62);
 box(g,sheets[1].clone(),.018,1.084,.197,.62,.016,.44);
 for(let z=0;z<7;z++)box(g,oak[1],.047,1.095,.307-z*.041,.27+(z%4)*.044,.002,.009);
 for(let i=0;i<4;i++)box(g,sheets[i].clone(),-.746,.942+i*.014,.263,.31,.015,.37).rotation.y=.024-i*.015;
 rod(g,brass,[.68,.948,.344],[.824,.984,.206],.022,.024,8);
 return batch(g);
}
function page(g,x,y,z,w,h,k){
 const v=[],ix=[];
 for(let j=0;j<=12;j++){
  const t=j/12;
  for(let i=0;i<2;i++)v.push((i-.5)*w+.015*Math.sin(t*3+k),-h*t,.042*t*Math.sin(t*3.86+k*.32)+(i-.5)*t*.033);
  if(j){const a=j*2-2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();
 const o=mesh(g,geo,sheets[k%4],x,y,z);
 for(let j=0;j<3;j++){
  const yp=-(.14+j*.10)*h,t=-yp/h;
  box(g,j===0?red:oak[0],x,y+yp,z+.010+.042*t*Math.sin(t*3.86+k*.32),w*(.46+seed(k*21+j)*.29),h*.017,.005);
 }
}
export function rack(){
 const g=new T.Group();g.name='WSC-MODULE-071 Town broadside drying rack';
 for(const x of [-1.03,1.03]){
  box(g,oak[0],x,.09,0,.199,.18,.93);
  box(g,oak[2],x,1.194,0,.115,2.34,.138);
  for(const z of [-.39,.39])rod(g,oak[1],[x,.17,z],[x,.80,0],.046,.052,8);
  box(g,brass,x,2.309,0,.15,.071,.178);
 }
 for(const y of [2.111,1.445,.78]) {
  rod(g,line,[-1.02,y,0],[0,y-.055,0],.013,.013,7);
  rod(g,line,[0,y-.055,0],[1.02,y,0],.013,.013,7);
  for(let i=0;i<4;i++){
   const k=i+Math.round(y*10),x=-.731+i*.487,p=y-.055*(1-Math.abs(x));
   if(k%7===5)continue;
   page(g,x,p,.012,.34+seed(k*29)*.068,.43+seed(k*89)*.098,k);
   for(const a of [-.093,.094])box(g,oak[k%4],x+a,p-.017,.026,.034,.084,.019).rotation.z=k%2?.072:-.05;
  }
 }
 return batch(g);
}
