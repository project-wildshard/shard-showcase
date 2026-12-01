import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
export {batch,box,extrude,mat,mesh,rod,seed};
const cast=mat('#3a4440',.65,.57),moss=mat('#72857a',.57,.46);
const zinc=mat('#81877d',.49,.60),ochre=mat('#9f6636',.56,.54);
const slips=['#365755','#426361','#456767','#3a5e5e','#4b6b65'].map(c=>mat(c,.59,.47));
const grit=mat('#8d8670',.94), cream=mat('#dec89a',.57,.14);
export function awning(){
 const g=new T.Group();g.name='WSC-MODULE-065 Copperleaf rain awning';
 const y=z=>2.75-z*.114;
 for(const x of [-1.77,1.77]){
  for(const z of [-1.09,1.08]){
   box(g,grit,x,.10,z,.38,.20,.40);
   rod(g,cast,[x,.20,z],[x,y(z)-.047,z],.078,.098,10);
   rod(g,ochre,[x,1.26,z],[x,1.50,z],.09,.09,10);
   for(const dx of [-.108,.108])rod(g,zinc,[x+dx,.198,z],[x+dx,.228,z],.028,.026,6);
  }
  for(const z of [-.7,.73]){
   rod(g,moss,[x,y(z)-.35,z],[x,y(z)-.075,z+Math.sign(z)*.31],.040,.047,9);
   rod(g,cast,[x,y(z)-.09,z-.39],[x,y(z)-.182,z+.39],.058,.057,8);
  }
 }
 for(const z of [-1.16,-.39,.40,1.31])box(g,cast,0,y(z)-.083,z,3.91,.137,.094);
 for(let i=0;i<18;i++){
  const x=(i-8.5)*.222;
  const o=box(g,slips[i%5],x,y(.02),.02,.217,.045,2.89);
  o.rotation.x=.113;
  rod(g,zinc,[x-.103,y(-1.418)+.047,-1.418],[x-.103,y(1.447)+.047,1.447],.019,.02,8);
 }
 box(g,ochre,0,2.563,1.49,4.14,.103,.117);
 for(const s of [-1,1])box(g,cast,s*2.052,2.565,1.50,.081,.102,.14);
 const pts=[[1.92,2.567,1.49],[2.065,2.48,1.49],[2.09,2.33,1.43],[2.09,.31,1.43],[2.12,.195,1.51],[2.12,.189,1.68]];
 mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),26,.034,8,false),zinc);
 for(const q of [.48,1.33,2.23])rod(g,ochre,[2.045,q,1.44],[2.141,q,1.44],.071,.071,7);
 return batch(g);
}
const enamel=mat('#284d4b',.35,.31),old=mat('#9e7846',.52,.54);
export function placard(){
 const g=new T.Group();g.name='WSC-PROP-114 E5 enamel service placard';
 const p=[[-.46,-.255],[.46,-.255],[.515,-.198],[.515,.198],[.46,.255],[-.46,.255],[-.515,.198],[-.515,-.198]];
 const back=extrude(g,cast,p,.032,.018);back.position.y=.274;
 const border=extrude(g,old,p.map(([x,y])=>[x*.97,y*.94]),.025,.013);border.position.set(0,.274,.027);
 const face=extrude(g,enamel,p.map(([x,y])=>[x*.89,y*.79]),.016,.012);face.position.set(0,.274,.049);
 for(const sx of [-1,1])for(const sy of [-1,1]){
  rod(g,zinc,[sx*.458,.274+sy*.188,.063],[sx*.458,.274+sy*.188,.095],.025,.021,8);
 }
 const digit=(cx, active)=>{
  const pieces=[[0,.142,.158,.035],[0,.0,.158,.029],[0,-.142,.158,.035],[-.077,.072,.034,.118],[.077,.072,.034,.118],[-.077,-.072,.034,.118],[.077,-.072,.034,.118]];
  for(let i of active){const [x,y,w,h]=pieces[i];box(g,cream,cx+x,y+.276,.087,w,h,.014)}
 };
 digit(-.125,[0,1,2,3,5]);digit(.125,[0,1,2,3,6]);
 for(let i=0;i<7;i++)box(g,i%3?zinc:old,.29+i*.021,.108+(i%2)*.006,.084,.010+seed(i+645)*.011,.007,.010);
 for(const sx of [-1,1])box(g,cast,sx*.33,.267,-.034,.105,.21,.074);
 return batch(g);
}
