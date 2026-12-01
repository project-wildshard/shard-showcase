import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
export {batch,box,extrude,mat,mesh,rod,seed};
const stone=['#727969','#6e7568','#828678','#59675f','#8a8974'].map(c=>mat(c,.92));
const cap=mat('#939080',.89), earth=mat('#55584c',.95), moss=mat('#566648',.98);
const iron=mat('#364a46',.57,.61), bronze=mat('#9a7f55',.52,.55), ash=mat('#c6ba95',.72,.18);
const glaze=mat('#3c6964',.45,.37),dark=mat('#34443e',.79,.47);
export function verge(){
 const g=new T.Group();g.name='WSC-MODULE-066 Mossline raised verge';
 const L=3.96,D=1.69;
 box(g,earth,0,.15,-.08,L,.30,D);
 for(let j=0;j<3;j++)for(const s of [-1,1]){
  for(let i=0;i<8;i++){
   const x=(i-3.5)*.48+(j%2?.018:-.031);
   const b=box(g,stone[(i*2+j+(s>0?2:0))%5],x,.105+j*.184,s*(.79-j*.034),.469+(seed(i*j+27)-.5)*.027,.177,.24);
   b.rotation.y=(seed(i*43+j+353)-.5)*.047;
  }
  for(const side of [-1,1])for(const z of [-.49,0,.49])
   box(g,stone[(j+side+7)%5],side*(1.83-j*.02),.105+j*.182,z,.235,.172,.461);
 }
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const x=(i-3)*.55;
  const a=extrude(g,i%3?cap:stone[1],[[-.264,-.128],[.241,-.128],[.264,-.087],[.264,.13],[-.233,.132],[-.264,.095]],.076,.018);
  a.rotation.x=-Math.PI/2;a.position.set(x,.574,s*.714);
 }
 for(const s of [-1,1])box(g,cap,s*1.835,.612,0,.278,.105,1.184);
 const top=box(g,moss,0,.499,0,3.55,.100,1.21);top.rotation.y=.027;
 // Three forged weep mouths without a collision purpose.
 for(const x of [-1.09,0,1.09]){
  box(g,iron,x,.225,.915,.204,.120,.034);
  box(g,dark,x,.219,.936,.132,.052,.017);
 }
 return batch(g);
}
export function direction(){
 const g=new T.Group();g.name='WSC-PROP-115 Mossline cast guidepost';
 rod(g,stone[2],[0,0,0],[0,.15,0],.40,.45,9);
 rod(g,iron,[0,.14,0],[0,.26,0],.177,.229,10);
 rod(g,iron,[0,.233,0],[0,2.12,0],.073,.105,12);
 for(const y of [.37,1.19,1.38,2.05])rod(g,bronze,[0,y-.031,0],[0,y+.031,0],.102,.109,12);
 const p=[[-.51,-.15],[.301,-.15],[.53,0],[.301,.15],[-.51,.15],[-.55,.09],[-.55,-.09]];
 const plaque=extrude(g,bronze,p,.055,.018);plaque.position.set(0,1.55,.033);
 const inset=extrude(g,glaze,p.map(([x,y])=>[x*.925,y*.79]),.019,.010);
 inset.position.set(0,1.55,.09);
 for(const x of [-.439,.275])rod(g,ash,[x,1.55,.106],[x,1.55,.13],.021,.020,8);
 const mark=extrude(g,ash,[[-.255,-.019],[.133,-.019],[.133,-.071],[.270,0],[.133,.071],[.133,.021],[-.255,.021]],.013,.004);
 mark.position.set(-.03,1.55,.121);
 for(const s of [-1,1])rod(g,iron,[s*.25,1.43,.016],[s*.08,1.22,0],.024,.028,8);
 const compass=mesh(g,new T.TorusGeometry(.152,.025,8,20),bronze,0,2.193,0);
 box(g,ash,0,2.193,.005,.033,.216,.019).rotation.z=Math.PI*.25;
 box(g,iron,0,2.193,.005,.022,.216,.017).rotation.z=-Math.PI*.25;
 return batch(g);
}
