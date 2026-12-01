import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const M=(c,r,m,n)=>Object.assign(mat(c,r,m),{name:n});
const brick=['#6f5144','#806456','#8d6b56','#967864','#70574e','#826853'].map((c,i)=>M(c,.96,0,'Clinker '+i));
const mortar=M('#4d4b42',.99,0,'Recessed joint'), stone=M('#8d8573',.95,0,'Cast base'), tar=M('#303937',.87,.14,'Tar black'), iron=M('#53615a',.62,.42,'Enameled iron');
const copper=['#8b745f','#8c8772','#53776c','#998270','#65877b'].map((c,i)=>M(c,.69,.48,'Weathered seam copper '+i));
const trim=M('#37534c',.75,.31,'Oxidized fascia'), brass=M('#ad8855',.54,.55,'Brass fasteners');
const glass=new T.MeshStandardMaterial({name:'Amber glass, studio glow',color:'#d69244',emissive:'#fb983f',emissiveIntensity:1.55,roughness:.36});
const opal=new T.MeshStandardMaterial({name:'Opaline glass',color:'#ffe3a6',emissive:'#ffbb61',emissiveIntensity:1.9,roughness:.35});
const stud=(g,x,y,z)=>rod(g,brass,[x,y,z],[x,y,z-.017],.020,.017,8);
const bevel=(g,m,x,y,z,w,h,d,size=.025)=>{
 const o=extrude(g,m,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],d,size);
 o.position.set(x,y,z-d*.5);return o;
};
export function watch(){
 const g=new T.Group();g.name='WSC-MODULE-081 | Copper Watch gatehouse';
 box(g,stone,0,.115,0,6.16,.23,4.51);
 bevel(g,stone,0,.262,0,5.96,.117,4.28,.022);
 const zz=1.99,ww=2.80;
 box(g,mortar,0,1.66,0,5.60,2.85,3.96);
 for(let row=0;row<15;row++){
  const y=.42+row*.176;
  for(let i=0;i<18;i++){
   const x=-ww+(i+.5)*.318-(row%2?.159:0);
   if(Math.abs(x)>ww-.105)continue;
   for(const z of [-zz,zz]){
    if(z<0&&((x>-.62&&x<.62&&y<2.43)||(x<-1.03&&x>-2.20&&y>1.38&&y<2.37)||(x>1.12&&x<2.15&&y>1.33&&y<2.38)))continue;
    box(g,brick[Math.floor(seed(i*21+row*117+(z>0?19:7))*6)],x,y,z,Math.min(.306,(ww-Math.abs(x))*2),.159,.092);
   }
  }
  for(let i=0;i<13;i++){
   const z=-zz+(i+.5)*.316-(row%2?.158:0);
   if(Math.abs(z)>zz-.093)continue;
   for(const x of [-ww,ww])box(g,brick[Math.floor(seed(i*181+row*73+x*6)*6)],x,y,z,.093,.159,Math.min(.304,(zz-Math.abs(z))*2));
  }
 }
 for(const x of [-2.80,2.80])for(const z of [-2.00,2.00])for(let i=0;i<8;i++)
  bevel(g,stone,x,.43+i*.352,z,i%2?.25:.38,.305,i%2?.38:.25,.015);
 const xDoor=0;
 bevel(g,tar,xDoor,1.33,-2.053,1.10,2.02,.069,.022);
 for(let i=0;i<5;i++)bevel(g,iron,-.402+i*.201,1.33,-2.129,.186,1.95,.025,.011);
 for(const y of [.62,1.64,2.19]){
  box(g,tar,0,y,-2.156,1.065,.086,.051);
  for(const x of [-.39,0,.39])stud(g,x,y,-2.185);
 }
 const knob=mesh(g,new T.TorusGeometry(.091,.018,8,22),brass,.31,1.23,-2.204);
 box(g,stone,0,.23,-2.206,1.32,.108,.36);
 for(const x of [-.625,.625])bevel(g,stone,x,1.33,-2.075,.102,2.10,.19,.018);
 bevel(g,stone,0,2.428,-2.09,1.36,.159,.20,.023);
 for(const x of [-1.61,1.62]){
  bevel(g,stone,x,1.826,-2.042,1.04,.91,.17,.019);
  box(g,glass,x,1.826,-2.148,.867,.736,.034);
  for(const dx of [-.46,-.22,0,.22,.46])box(g,iron,x+dx,1.826,-2.178,.045,.78,.064);
  for(const dy of [-.377,0,.377])box(g,tar,x,1.826+dy,-2.172,.943,.040,.064);
  bevel(g,stone,x,1.38,-2.19,1.185,.088,.39,.017);
 }
 // Roof is asymmetrical, with a raised copper clerestory and visible standing seams.
 const points=[[-2.36,3.02],[-.36,4.10],[.56,4.10],[2.37,3.08],[2.37,2.94],[-2.36,2.94]];
 const infill=extrude(g,tar,points,5.76,0);
 infill.rotation.y=-Math.PI/2;infill.position.set(2.88,0,0);
 const planes=[[-2.45,3.05,-.36,4.19],[-.36,4.19,.56,4.19],[.56,4.19,2.45,3.11]];
 for(const [a,A,b,B] of planes){
  const ang=Math.atan2(B-A,b-a),cx=(a+b)*.5,cy=(A+B)*.5,s=Math.hypot(b-a,B-A);
  for(let i=0;i<19;i++){
   const x=(i-9)*.331;
   const p=box(g,copper[Math.floor(seed(i*41+a*12)*5)],x,cy,cx,.333,.064,s+.052);p.rotation.x=-ang;
   rod(g,trim,[x-.165,A+.036,a],[x-.165,B+.036,b],.012,.012,6);
  }
  for(const x of [-3.16,3.16])rod(g,trim,[x,A-.035,a],[x,B-.035,b],.048,.048,8);
 }
 for(const z of [-2.47,2.46]){
  rod(g,trim,[-3.2,3.02+(z>0?.052:0),z],[3.20,3.02+(z>0?.052:0),z],.048,.048,10);
  for(const x of [-2.74,2.73]){
   rod(g,copper[2],[x,2.96,z],[x,2.72,z*.81],.037,.037,10);
   rod(g,copper[2],[x,2.72,z*.81],[x,.36,z*.81],.036,.036,10);
  }
 }
 for(const x of [-2.42,2.42]){
  bevel(g,iron,x,2.71,-2.08,.391,.202,.10,.021);
  for(let j=0;j<4;j++)box(g,tar,x,2.647+j*.041,-2.146,.347,.017,.018);
 }
 // Chimney collar joins the ridge, with open louver stack and blown copper cap.
 rod(g,stone,[1.78,3.95,.46],[1.78,4.23,.46],.28,.25,12);
 rod(g,iron,[1.78,4.19,.46],[1.78,4.97,.46],.157,.14,16);
 for(let i=0;i<5;i++)rod(g,tar,[1.78,4.63+i*.069,.46],[1.78,4.656+i*.069,.46],.193,.181,16);
 rod(g,copper[1],[1.78,4.99,.46],[1.78,5.12,.46],.30,.10,16);
 return batch(g);
}
export function lantern(){
 const g=new T.Group();g.name='WSC-PROP-138 | Greyglass Watch Lantern';
 const center=[0,0,-.203];
 bevel(g,tar,0,0,0,.223,.382,.063,.020);
 for(const y of [-.141,.141])stud(g,0,y,-.05);
 rod(g,iron,[0,.065,-.040],[0,.138,-.175],.033,.022,10);
 rod(g,iron,[0,-.135,-.061],[0,-.202,-.198],.029,.038,10);
 const [x,,z]=center;
 rod(g,brass,[x,-.244,z],[x,-.198,z],.091,.129,8);
 rod(g,tar,[x,-.21,z],[x,-.17,z],.140,.145,8);
 rod(g,opal,[x,-.179,z],[x,.071,z],.114,.111,8);
 for(let i=0;i<8;i++){
  const a=(i+.5)*Math.PI/4,c=Math.sin(a),s=Math.cos(a);
  rod(g,iron,[x+c*.131,-.173,z+s*.131],[x+c*.127,.105,z+s*.127],.013,.012,7);
 }
 rod(g,brass,[x,.070,z],[x,.102,z],.139,.139,8);
 rod(g,trim,[x,.100,z],[x,.137,z],.161,.151,8);
 rod(g,copper[2],[x,.137,z],[x,.227,z],.151,.046,8);
 rod(g,brass,[x,.202,z],[x,.264,z],.024,.016,12);
 mesh(g,new T.SphereGeometry(.026,12,8),brass,x,.273,z);
 return batch(g);
}
