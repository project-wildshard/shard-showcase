import * as T from 'three';
import {mat,mesh,box,rod,batch,seed} from '../bracken-deck/kit.mjs';
const ink=mat('#293b42',.51,.56),zinc=mat('#a3a5a2',.44,.69),concrete=mat('#a3998b',.91);
const ochre=mat('#bd6d30',.61,.31),azure=mat('#60858a',.62,.31),muted=mat('#536b73',.81,.31);
const sheet=['#667e83','#657780','#738188','#879296','#596d75','#748a8f'].map(c=>mat(c,.57,.41));
const amber=mat('#ffbf71',.60);amber.emissive.set('#d4863c');amber.emissiveIntensity=.48;
const cyan=mat('#aae1de',.6);cyan.emissive.set('#4bd0d3');cyan.emissiveIntensity=.48;
function rolledSheet(){
 const c=document.createElement('canvas');c.width=c.height=96;const ctx=c.getContext('2d'),p=ctx.createImageData(96,96);
 for(let y=0;y<96;y++)for(let x=0;x<96;x++){
  const v=220+13*Math.sin(x*.27+Math.sin(y*.13)*.26)+15*(seed(x+96*y)-.5)+(x<2?-20:0);
  p.data.set([v,v+2,v+3,255],(x+y*96)*4);
 }
 ctx.putImageData(p,0,0);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;for(const m of sheet)m.map=t;
}
function roofY(x,z){return 4.57+.036*x+.052*x*x-.31*z+.064*z*z;}
function panel(g,m,x0,x1,z0,z1,thick=.068,lift=0){
 const pts=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],p=[];
 for(const u of [-thick,0])for(const [x,z] of pts)p.push(x,roofY(x,z)+u+lift,z);
 const t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute(p,3));
 t.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],2));
 t.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]);t.computeVertexNormals();return mesh(g,t,m);
}
export function loom(){
 rolledSheet();
 const g=new T.Group();g.name='WSC-MODULE-079 Signal Loom folded-steel shelter';
 for(const x of [-4.08,-1.49,1.49,4.08]){
  box(g,concrete,x,.136,1.48,.79,.272,.84);
  box(g,ink,x,1.87,1.48,.204,3.28,.227);
  box(g,zinc,x,3.15,1.48,.278,.22,.34);
  box(g,ochre,x,.53,1.48,.258,.225,.264);
  for(const s of [-1,1])rod(g,zinc,[x+s*.214,.25,1.48],[x+s*.214,.31,1.48],.038,.037,8);
  const P=[1.47,.48,-.64,-1.78,-2.48];
  const y=z=>roofY(x,z)-.139;
  for(let j=0;j<P.length-1;j++){
   const a=P[j],b=P[j+1];
   rod(g,ink,[x,y(a),a],[x,y(b),b],.094,.094,9);
   rod(g,muted,[x,y(a)-.39,a],[x,y(b)-.39,b],.048,.036,8);
   rod(g,zinc,[x,y(a)-.37,a],[x,y(b),b],.032,.026,8);
  }
  rod(g,ink,[x,3.28,1.48],[x,y(1.47),1.47],.13,.13,10);
  rod(g,ink,[x,3.10,1.48],[x,y(-.64)-.39,-.64],.071,.084,8);
 }
 for(let i=0;i<24;i++)for(let j=0;j<9;j++){
  const x=-5.04+i*.42,z=-2.48+j*.459;
  panel(g,sheet[Math.floor(seed(i*31+j*7)*6)],x,x+.412,z,z+.455);
  if(j===0||j===8)panel(g,i<12?ochre:azure,x+.017,x+.403,z+.035,z+.131,.039,.012);
 }
 for(const z of [-2.49,1.66]){
  for(let i=0;i<26;i++){
   const x=-5.05+i*.388,u=x+.388;
   rod(g,ink,[x,roofY(x,z)-.089,z],[u,roofY(u,z)-.089,z],.061,.061,9);
   if(i%4===1)rod(g,zinc,[x,roofY(x,z)-.089,z-.08],[x,roofY(x,z)-.089,z+.074],.027,.027,7);
  }
 }
 for(const s of [-1,1]){
  const x=s*3.75,z=-2.48,y=roofY(x,z)-.22;
  box(g,ink,x,y,z,.83,.13,.18);box(g,s<0?amber:cyan,x,y,z-.091,.63,.046,.023);
 }
 return batch(g)
}
function arrow(g,s){
 const m=s<0?amber:cyan;
 const shape=new T.Shape([[-.49,-.083],[.042,-.083],[.042,-.198],[.44,0],[.042,.198],[.042,.083],[-.49,.083]].map(([x,y])=>new T.Vector2(-x*s,y)));
 const o=mesh(g,new T.ExtrudeGeometry(shape,{depth:.026,bevelEnabled:true,bevelSegments:1,bevelThickness:.008,bevelSize:.009}),m,s*.57,1.24,-.164);
 o.rotation.y=Math.PI;
}
export function plate(){
 const g=new T.Group();g.name='WSC-PROP-130 Split route enamel plate';
 box(g,concrete,0,.10,0,2.47,.20,.61);
 for(const x of [-.89,.89]){
  box(g,ink,x,.628,.02,.095,1.08,.112);box(g,zinc,x,.27,.025,.18,.06,.25);
 }
 box(g,ink,0,1.24,0,2.46,.59,.23);
 box(g,ochre,-.595,1.24,-.120,1.14,.44,.072);
 box(g,azure,.595,1.24,-.120,1.14,.44,.072);
 arrow(g,-1);arrow(g,1);
 return batch(g)
}
