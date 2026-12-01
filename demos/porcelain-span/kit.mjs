import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const cast=mat('#536268',.68,.46),deck=mat('#7e7866',.88),black=mat('#252e30',.81,.46);
const seams=mat('#8a6d4b',.65,.65),rust=mat('#7C4933',.72,.37),iron=mat('#3d4547',.55,.68);
const enamel=mat('#478a83',.36,.52),ochre=mat('#cc9858',.65,.33),wire=mat('#464746',.53,.56);
const stone=['#77756b','#878577','#9a927c','#685f52','#7e7666'].map(c=>mat(c,.93));
const tile=['#305a60','#36636a','#3c686b','#34575b','#426c6c'].map(c=>mat(c,.59,.32));
const ceramic=['#eee0b9','#c9bd92','#a7a68d'].map(c=>mat(c,.31,.045));
const glass=mat('#99d7c4',.30,.24);glass.emissive=new T.Color('#78b39f');glass.emissiveIntensity=.79;
const amber=mat('#f3c27c',.35,.31);amber.emissive=new T.Color('#d69960');amber.emissiveIntensity=.90;
function capsule(g,m,a,b,r){return rod(g,m,a,b,r,r,10)}
function arch(g,m,rx,h,zi,wall=.14,depth=.22){
 const a=[];for(let k=0;k<=36;k++){const t=k*Math.PI/36;a.push([Math.cos(t)*rx,2.58+Math.sin(t)*h])}
 a.push([-rx,.30],[-rx+wall,.30]);
 for(let k=36;k>=0;k--){const t=k*Math.PI/36;a.push([Math.cos(t)*(rx-wall),2.58+Math.sin(t)*(h-wall)])}
 a.push([rx-wall,.30],[rx,.30]);const o=extrude(g,m,a,depth,.023);o.position.z=zi;return o;
}
function skin(g){
 const width=3.19, roof=1.75, depth=4.65, ang=20, strips=12;
 for(let i=0;i<ang;i++){
  const l=i*Math.PI/ang,r=(i+1)*Math.PI/ang;
  for(let j=0;j<strips;j++){
   const positions=[],uv=[],ix=[];
   for(let k=0;k<=4;k++){
    const t=l+(r-l)*k/4;
    for(const z of [-.014+j*depth/strips,.009+(j+1)*depth/strips]){
     const rx=width+.007*Math.cos(t*27)*Math.cos(z*21),a=2.603+roof*Math.sin(t)+.009*Math.sin(z*29+i);
     positions.push(Math.cos(t)*rx,a,z-depth/2);uv.push(k/4,(z-.009)*2);
    }
    if(k<4)ix.push(2*k+1,2*k,2*k+2,2*k+1,2*k+2,2*k+3);
   }
   const b=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));b.setIndex(ix);b.computeVertexNormals();
   mesh(g,b,tile[(i*7+j*3)%5]);
  }
 }
 for(let i=0;i<=ang;i++){
  const t=i*Math.PI/ang,x=(width+.025)*Math.cos(t),y=2.619+roof*Math.sin(t);
  capsule(g,cast,[x,y,-2.40],[x,y,2.42],.036);
 }
}
function pane(g,x,y,z){
 const f=extrude(g,black,[[-.68,-.40],[.68,-.40],[.68,.15],[.43,.48],[-.43,.48],[-.68,.15]],.08,.032);f.position.set(x,y,z);
 const r=extrude(g,glass,[[-.49,-.28],[.49,-.28],[.49,.10],[.30,.33],[-.30,.33],[-.49,.10]],.034,.014);r.position.set(x,y,z+.087);
 for(const k of [-1,0,1])box(g,iron,x+k*.235,y+.022,z+.135,.034,.62,.044);
 box(g,iron,x,y-.07,z+.139,1.00,.043,.061);
}
export function house(){
 const g=new T.Group();g.name='WSC-MODULE-073 Porcelain switchhouse';
 box(g,deck,0,.11,0,6.86,.22,5.29);
 for(const x of [-3.06,3.06]){
  for(let i=0;i<6;i++)for(let j=0;j<8;j++){
   const z=(j-3.5)*.55+((i%2)-.5)*.12,y=.31+i*.39, t=.345+seed(i*47+j*21)*.075;
   const part=box(g,stone[Math.floor(seed(i*107+j*19+42)**1.48*5)],x,y,z,t,.377,.531);
   part.rotation.z=(seed(i*41+j*93)-.5)*.030;
  }
  for(const z of [-2.16,0,2.20]){
   box(g,iron,x,1.40,z,.29,2.42,.29);
   box(g,cast,x,.26,z,.43,.16,.43);
   box(g,cast,x,2.61,z,.43,.16,.43);
  }
  box(g,black,x,2.47,0,.35,.17,4.93);
 }
 skin(g);
 // Two saddle blocks fit the crown pads; cut face follows the barrel radius.
 for(const x of [-1.35,1.35]){
  const poly=[[-.34,.022],[.34,.022],[.34,-.09],[0,-.125],[-.34,-.16]];
  const stub=extrude(g,iron,poly,.66,.026);stub.position.set(x,4.24,-.78);
  for(const z of [-.70,-.20])for(const dx of [-.24,.24])capsule(g,seams,[x+dx,4.257,z],[x+dx,4.291,z],.037);
 }
 for(const d of [-2.38,-1.17,.04,1.24,2.31])arch(g,iron,3.22,1.79,d,.17,.16);
 for(const z of [-2.19,2.17]){
  const a=[[-2.94,.2],[2.94,.2],[2.94,2.56]];
  for(let i=22;i>=0;i--){const t=i*Math.PI/22;a.push([Math.cos(t)*2.94,2.55+Math.sin(t)*1.55]);}
  const facade=extrude(g,cast,a,.16,.045);facade.position.z=z;
  for(const [x,count] of [[-2.31,7],[2.31,7]]){
   box(g,iron,x,1.31,z+.21,.94,1.71,.16);
   box(g,black,x,1.31,z+.302,.76,1.48,.067);
   for(let j=0;j<count;j++){const o=box(g,rust,x,.694+j*.202,z+.349,.73,.11,.083);o.rotation.x=-.34}
  }
 }
 for(const x of [-1.17,1.17])pane(g,x,2.66,2.389);
 const front=extrude(g,enamel,[[-1.07,0],[1.07,0],[1.07,1.84],[.74,2.13],[-.74,2.13],[-1.07,1.84]],.095,.035);front.position.set(0,.27,2.395);
 for(const x of [-1.13,1.13])box(g,iron,x,1.30,2.52,.14,2.08,.14);
 box(g,black,0,1.30,2.529,.05,2.06,.08);
 for(const x of [-.21,.21])capsule(g,seams,[x,1.02,2.58],[x,1.30,2.58],.03);
 for(const x of [-.87,.87]){
  for(const y of [.48,.77,1.48,1.80])capsule(g,iron,[x-.07,y,2.55],[x+.07,y,2.55],.023);
 }
 for(const x of [-.87,.87])capsule(g,ochre,[x-.12,2.01,2.56],[x+.12,2.01,2.56],.026);
 box(g,deck,0,.139,2.79,2.76,.266,.66);
 box(g,cast,0,.062,3.104,2.84,.12,.45);
 for(const x of [-1.45,1.45]){
  const e=mesh(g,new T.SphereGeometry(.104,12,8),amber,x,2.01,2.61);e.scale.set(.75,1.6,.75);
  box(g,iron,x,1.83,2.61,.20,.079,.15);box(g,iron,x,2.18,2.61,.20,.079,.15);
 }
 for(const x of [-2.28,2.28])for(let i=0;i<5;i++){
  capsule(g,seams,[x-.39,2.90+i*.103,2.416],[x+.39,2.90+i*.103,2.437],.023);
 }
 return batch(g);
}
export function crown(){
 const g=new T.Group();g.name='WSC-PROP-124 Porcelain insulator crown';
 for(const x of [-1.35,1.35]){
  box(g,cast,x,.12,0,.60,.24,.55);
  for(const side of [-1,1]){
   capsule(g,iron,[x,.20,side*.18],[x*.82,1.59,side*.14],.082);
   capsule(g,iron,[x*.82,1.58,side*.14],[x*.65,3.24,side*.10],.077);
  }
  capsule(g,rust,[x,.32,0],[0,1.61,0],.059);
 }
 for(const y of [.37,1.60,3.18])box(g,cast,0,y,0,y===3.18?4.36:2.66,.16,.39);
 const profile=[[0,0],[.14,0],[.16,.022],[.17,.050],[.315,.066],[.326,.096],[.291,.121],[.17,.15],[.135,.20],[0,.20]].map(x=>new T.Vector2(...x));
 for(const [j,x] of [-1.69,-.56,.56,1.69].entries()){
  const h=4.47+(j%2?.144:0);
  capsule(g,iron,[x,3.18,0],[x,h+.10,0],.127);
  for(let i=0;i<5;i++)mesh(g,new T.LatheGeometry(profile,22),ceramic[(i+j)%3],x,3.345+i*.202,0);
  const cap=mesh(g,new T.SphereGeometry(.104,12,8),seams,x,h+.053,0);cap.scale.set(1.19,.72,1.19);
  const c=new T.CatmullRomCurve3([V(x,h+.08,0),V(x*.94,h+.30,-.45),V(x*.83,h+.12,-.81),V(x*.80,3.35,-1.16)]);
  mesh(g,new T.TubeGeometry(c,20,.027,7),wire);
 }
 return batch(g);
}
