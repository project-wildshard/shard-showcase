import * as T from 'three';
import {batch,box,mat,mesh,rod,extrude,seed} from '../bracken-deck/kit.mjs';
const lime=['#c0a582','#b29a7a','#bea78d','#a88b73'].map((c,i)=>{const m=mat(c,.94);m.name='Vellum limestone '+i;return m});
const oak=['#442c25','#694632','#8f6144','#ac7753'].map(c=>mat(c,.80));
const blue=['#21605e','#366b64','#4f8074'].map(c=>mat(c,.78));
const slate=['#374e50','#41595c','#526968','#485d5b'].map(c=>mat(c,.82));
const copper=mat('#a16a40',.64,.52), brass=mat('#be9c5c',.56,.54),
 wine=mat('#853e38',.84),ink=mat('#302d32'),parch=mat('#c8ac78',.88);
const glass=new T.MeshStandardMaterial({color:'#67817b',roughness:.21,metalness:.05,transparent:true,opacity:.16,depthWrite:false});
const warm=new T.MeshStandardMaterial({color:'#b79362',emissive:'#845130',emissiveIntensity:.26,roughness:.84});
export const lot=Object.freeze([-89,-75,6,18]);
export const placement=Object.freeze([-82,.021,6]);
const pick=(a,i)=>a[Math.abs(i)%a.length];

function masonry(g,y0,y1,x0,x1,z){
 box(g,lime[1],(x0+x1)/2,(y0+y1)/2,z+.158,x1-x0,y1-y0,.32);
 for(let row=0;row<(y1-y0)/.272;row++){
  const lo=y0+row*.272,hi=Math.min(y1,lo+.268), shift=(row%2)*.37;
  for(let x=x0-shift;x<x1;x+=.741){
   const a=Math.max(x,x0),b=Math.min(x+.727,x1);if(b-a<.032)continue;
   const rr=Math.floor(seed(row*244+x*39)*4);
   box(g,lime[rr],(a+b)/2,(lo+hi)/2,z-.009,b-a,hi-lo,.047+seed(row*7+x)*.009);
  }
 }
}
function pane(g,x,y,z,w,h,backed=true){
 if(backed)box(g,ink,x,y,z+.144,w+.13,h+.14,.147);
 if(backed)box(g,warm,x,y,z+.056,w-.04,h-.03,.018);
 for(const u of [-1,1])box(g,oak[2],x+u*w*.5,y,z,.068,h+.084,.103);
 for(const u of [-1,1])box(g,oak[2],x,y+u*h*.5,z,w+.087,.068,.103);
 box(g,glass,x,y,z-.055,w-.082,h-.087,.033);
}
function book(g,x,y,z,w,h,d,i){
 const c=[wine,blue[i%3],oak[2],ink][i%4];
 box(g,c,x,y,z,w,h,d);
 box(g,parch,x,y,z,w*.85,h*.91,d*.94);
 box(g,c,x,y,z-d*.482,w,h,.024);
 for(const m of [.21,.69])box(g,brass,x,y+(m-.5)*h,z-d*.52,w*.88,.016,.008);
}
export function handpress(){
 const g=new T.Group();g.name='WSC-PROP-150 · Bookbinder’s screw press';
 const bed=blue[0];
 box(g,oak[2],0,.12,0,1.215,.24,.715);
 for(const s of [-1,1]){
  box(g,ink,s*.47,.489,0,.215,.53,.20);
  box(g,bed,s*.47,.40,0,.118,.82,.227);
  for(const dz of [-.242,.242])rod(g,brass,[s*.46,.24,dz],[s*.46,.269,dz],.031,.031,8);
 }
 box(g,bed,0,.818,0,1.15,.162,.26);
 box(g,oak[0],0,.454,0,.838,.087,.498);
 for(let i=0;i<22;i++){
  const a=i*Math.PI/5,y=.455+i*.023;
  rod(g,i%4===0?brass:copper,[.097*Math.cos(a),y,.097*Math.sin(a)],
    [.097*Math.cos(a+Math.PI/5),y+.023,.097*Math.sin(a+Math.PI/5)],.029,.029,8);
 }
 rod(g,ink,[0,.459,0],[0,1.02,0],.075,.075,14);
 rod(g,brass,[-.55,1.01,0],[.55,1.01,0],.027,.027,10);
 for(const x of [-.55,.55])mesh(g,new T.SphereGeometry(.058,9,7),oak[3],x,1.01,0);
 book(g,.013,.306,-.005,.55,.077,.34,0);book(g,0,.367,.013,.61,.068,.395,2);
 return batch(g);
}

export function bindery(){
 const g=new T.Group();g.name='WSC-MODULE-091 · Vellum Bindery shop and loft';
 // The three-bay facade sits behind the front apron. The rest of the mass stays within the To Let lot.
 box(g,lime[0],0,.084,5.96,13.42,.168,10.25);
 box(g,ink,0,.113,5.94,12.9,.20,9.86);
 for(const x of [-6.40,6.40]){
  box(g,lime[1],x,3.35,6.12,.58,6.68,10.45);
  for(let j=0;j<8;j++)for(let i=0;i<5;i++){
   const y=3.62+i*.601,z=1.77+j*1.20;
   box(g,pick(lime,j+i),x+Math.sign(x)*.295,y,z,.032,.586,1.174);
  }
 }
 box(g,lime[1],0,3.35,11.27,12.55,6.68,.44);
 for(const [a,b] of [[-6.5,-5.35],[-2.28,-1.46],[1.46,2.28],[5.35,6.5]])masonry(g,.12,3.57,a,b,1.02);
 masonry(g,3.51,6.51,-6.52,6.52,1.02);
 box(g,lime[2],0,3.59,.899,13.27,.186,.26);
 box(g,lime[3],0,6.56,.94,13.31,.212,.34);
 for(const x of [-3.80,0,3.80]){
  const trim=extrude(g,lime[0],[[-1.19,0],[-1.19,1.87],[-.92,2.07],[.92,2.07],[1.19,1.87],[1.19,0]],.09,.022);
  trim.position.set(x,3.89,.888);
  pane(g,x,4.86,.839,1.73,1.57);
  for(let s of [-1,1]){
   const shutter=box(g,blue[1],x+s*1.18,4.84,.81,.38,1.62,.128);shutter.rotation.y=s*.18;
   for(let i=0;i<13;i++)box(g,pick(blue,i),x+s*1.177,4.09+i*.122,.718,.30,.093,.044).rotation.x=-.17;
  }
  for(const [w,y] of [[2.17,3.94],[2.31,3.88]])box(g,lime[2],x,y,.84,w,.083,.42);
  box(g,oak[0],x,4.88,.754,1.73,.067,.092);box(g,oak[0],x,4.86,.751,.068,1.57,.107);
 }
 for(const x of [-3.81,3.81]){
  box(g,warm,x,1.54,2.59,2.96,2.65,.12);
  for(let i=0;i<3;i++){
   box(g,oak[0],x,.89+i*.66,1.96,2.93,.067,.53);
   for(let j=0;j<11;j++){
    const w=.108+seed(i*77+j)*.11,h=.17+seed(i*33+j*9)*.20;
    book(g,x-1.23+j*.236,.924+i*.66+h/2,1.91,w,h,.315,j+i);
   }
  }
  pane(g,x,1.99,.885,2.89,2.12,false);
  for(const u of (x>0?[-.95,.95]:[-.95,0,.95]))box(g,oak[1],x+u,2.0,.778,.082,2.19,.12);
  box(g,oak[1],x,2.68,.769,3.03,.075,.128);
  box(g,oak[2],x,.765,.79,3.13,.137,.394);
  box(g,blue[0],x,.431,.94,3.11,.521,.258);
  for(let j=0;j<7;j++)box(g,blue[j%3],x+(j-3)*.431,.423,.797,.387,.347,.035);
 }
 // Recessed entry and side pilasters; no interaction or enclosed attic is authored.
 box(g,lime[3],0,.108,1.71,2.77,.215,1.54);
 box(g,oak[0],0,1.58,2.33,2.54,2.83,.183);
 for(const [s,z] of [[-1,2.217],[1,2.217]]){
  box(g,blue[0],s*.607,1.48,z,1.19,2.52,.098);
  pane(g,s*.60,1.96,z-.099,.77,1.20);
  box(g,blue[2],s*.60,.67,z-.064,.81,.63,.055);
  rod(g,brass,[s*.128,1.33,z-.088],[s*.128,1.33,z-.168],.033,.033,9);
 }
 for(const x of [-1.55,1.55,-6.37,6.37]){
  box(g,oak[1],x,1.65,.82,.19,3.06,.258);
  box(g,lime[3],x,.233,.809,.35,.394,.42);
  rod(g,oak[2],[x,.84,.835],[x,2.78,.626],.041,.046,7);
 }
 // Lean copper visor between shop windows and sign-band.
 for(let i=0;i<34;i++){
  const x=(i-16.5)*.371,a=box(g,pick(blue,i),x,3.317,.536,.385,.051,.90);
  a.rotation.x=-.213;
  rod(g,copper,[x+.175,3.264,.095],[x+.175,3.458,.994],.012,.012,6);
 }
 for(const x of [-5.43,-2.16,2.16,5.43])rod(g,oak[1],[x,2.80,.976],[x,3.263,.160],.065,.058,7);
 box(g,oak[0],0,3.74,.775,7.09,.523,.114);box(g,brass,0,3.74,.702,6.91,.453,.039);
 box(g,blue[0],0,3.74,.674,6.80,.397,.030);
 // Hipped roof: four pitches meet at a short ridge. The slate courses are kinked at each hip.
 const top=(x,z)=>6.63+Math.min((6.78-Math.abs(x))*.464,(5.43-Math.abs(z-6.15))*.356);
 function roofStrip(side,row){
  const near=.72+row*.34,far=near+.334,z0=side===1?near:12.30-near,z1=side===1?far:12.30-far;
  const cap=z=>Math.min(6.78,(6.63+6.78*.464-top(0,z))/.464);
  for(let j=0;j<37;j++){
   const x=-6.76+j*.366+(row%2)*.17,x1=x+.347;const lo=Math.max(-cap(z0),x),hi=Math.min(cap(z0),x1);
   const lo1=Math.max(-cap(z1),x),hi1=Math.min(cap(z1),x1);
   if(lo1>=hi1||lo>=hi||hi>6.78)continue;
   const p=[lo,top(lo,z0)+.025,z0,hi,top(hi,z0)+.025,z0,hi1,top(hi1,z1)+.025,z1,lo1,top(lo1,z1)+.025,z1];
   const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
   geo.setIndex(side===1?[0,2,1,0,3,2]:[0,1,2,0,2,3]);geo.computeVertexNormals();mesh(g,geo,pick(slate,j*3+row));
  }
 }
 for(const side of [-1,1]){
  const z=side===1?.72:11.58,p=[-6.78,6.63,z,6.78,6.63,z,2.60,8.56,6.15,-2.60,8.56,6.15];
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.7,1,.3,1],2));
  geom.setIndex(side===1?[0,2,1,0,3,2]:[0,1,2,0,2,3]);geom.computeVertexNormals();mesh(g,geom,slate[0]);
  for(let row=0;row<16;row++)roofStrip(side,row);
 }
 for(const s of [-1,1]){
  // Close both hip slopes with actual sloped faces from eave to ridge.
  const p=[s*6.78,6.63,.72,s*6.78,6.63,11.58,s*2.60,8.56,6.15];
  const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));
  geom.setIndex(s>0?[0,2,1]:[0,1,2]);geom.computeVertexNormals();mesh(g,geom,slate[2]);
  for(const z of [.72,11.58])rod(g,slate[0],[s*6.78,6.655,z],[s*2.60,8.59,6.15],.072,.064,9);
 }
 rod(g,slate[0],[-2.6,8.584,6.15],[2.6,8.584,6.15],.088,.083,12);
 for(const z of [.716,11.584])box(g,oak[1],0,6.595,z,13.61,.175,.169);
 const out=batch(g);out.add(shopSign());return out;
}

export function shopSign(){
 const c=document.createElement('canvas');c.width=1024;c.height=96;
 const x=c.getContext('2d');x.fillStyle='#1d514b';x.fillRect(0,0,1024,96);
 x.fillStyle='#f3d6a0';x.font='bold 64px Georgia, serif';x.textAlign='center';x.textBaseline='middle';
 x.fillText('VELLUM BINDERY',512,50);
 x.strokeStyle='#b99561';x.lineWidth=2;x.strokeRect(8,8,1008,80);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const g=new T.Group(),m=new T.MeshStandardMaterial({map:tex,roughness:.78,side:T.DoubleSide});
 const sign=mesh(g,new T.PlaneGeometry(6.77,.382),m,0,3.74,.656);
 sign.rotation.y=Math.PI;return g;
}
