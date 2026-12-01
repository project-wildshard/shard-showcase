import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const block=['#525b54','#687265','#777464','#566961','#8d8973'].map(c=>mat(c,.94));
const brass=mat('#a18b51',.53,.64), iron=mat('#374744',.62,.51), rust=mat('#8c6249',.66,.42);
const glaze=mat('#6e8e81',.36,.34), light=mat('#ded09a',.59,.29), dark=mat('#282f2c',.85,.46), bronze=mat('#99805c',.52,.61);
const near=mat('#42695d',.40,.29);
function ring(g,outer,inner,n,z,a,b,m,d=.43){
 const u=(r,t)=>[r*Math.cos(t),.43+r*Math.sin(t)];
 return extrude(g,m,[u(inner,a),u(outer,a),u(outer,(a+b)/2),u(outer,b),u(inner,b),u(inner,(a+b)/2)],d,.018);
}
export function headwall(){
 const g=new T.Group();g.name='WSC-MODULE-063 Culvert headwall';
 box(g,block[0],0,.084,0,4.81,.168,1.42);
 box(g,dark,0,.19,-.18,2.64,.16,.82);
 for(const sign of [-1,1]){
  for(let i=0;i<5;i++){
   const w=.91+(i%2)*.15, o=box(g,block[(i+2)%5],sign*(1.69+.08*(i%2)),.36+i*.288,0,w,.281,.93);
   o.rotation.y=(seed(i+sign*91)-.5)*.034;
   const edge=box(g,block[i%5],sign*(2.14-.031*i),.27+i*.227,-.105,.28,.218,1.10);
   edge.rotation.z=-sign*.04;
  }
  box(g,block[3],sign*1.77,1.85,-.02,1.30,.19,1.16);
 }
 for(let r=0;r<14;r++){
  const a=Math.PI*r/14+.008,b=Math.PI*(r+1)/14-.008;
  const o=ring(g,1.515,1.145,14,0,a,b,block[r%5],.74);o.position.z=-.38;
  const q=ring(g,1.181,1.138,14,0,a+.008,b-.008,iron,.16);q.position.z=.37;
 }
 for(const x of [-.95,-.72,-.48,-.24,0,.24,.48,.72,.95]){
  const top=.43+Math.sqrt(1.135**2-x*x);
  box(g,iron,x,(top+.29)/2,.02,.041,top-.29,.075);
 }
 for(const h of [.39,.61,.82])box(g,iron,0,h,.026,2.12-(h-.39)*.35,.062,.088);
 for(const x of [-1.82,-1.48,1.48,1.82])for(const h of [.42,1.61]){
  rod(g,bronze,[x,h,.477],[x,h,.523],.052,.047,7);
 }
 const mark=extrude(g,bronze,[[-.27,0],[.27,0],[.27,.20],[.17,.28],[-.17,.28],[-.27,.2]],.056,.011);
 mark.position.set(0,1.73,.41);
 for(let i=0;i<3;i++)box(g,iron,(i-1)*.114,1.846,.476,.046,.111,.013);
 return batch(g);
}
export function column(){
 const g=new T.Group();g.name='WSC-PROP-112 Watermark float column';
 rod(g,block[0],[0,0,0],[0,.115,0],.42,.46,16);
 rod(g,iron,[0,.101,0],[0,.203,0],.31,.34,18);
 rod(g,rust,[0,.18,0],[0,1.81,0],.149,.164,20);
 for(const y of [.242,.393,1.548,1.763])rod(g,brass,[0,y-.040,0],[0,y+.039,0],.195,.195,20);
 const plate=extrude(g,iron,[[-.23,.32],[.23,.32],[.23,1.56],[.14,1.67],[-.14,1.67],[-.23,1.56]],.063,.022);
 plate.position.z=.147;
 box(g,glaze,0,.975,.226,.115,1.04,.041);
 box(g,near,0,.716,.251,.089,.506,.022);
 for(let k=0;k<13;k++){
  const y=.50+k*.081;
  box(g,k%4?brass:light,-.124,y,.239,k%4?.048:.076,.011,.022);
  if(k%2===0)box(g,light,.124,y,.239,.044,.011,.020);
 }
 for(const x of [-.18,.18])for(const y of [.397,1.54])
  rod(g,bronze,[x,y,.206],[x,y,.254],.026,.028,8);
 for(const x of [-.26,.26])for(const z of [-.17,.17])
  rod(g,iron,[x,.097,z],[x,.158,z],.035,.032,7);
 const profile=[[0,0],[.194,0],[.223,.03],[.219,.065],[.179,.089],[.149,.12],[.081,.169],[0,.177]];
 mesh(g,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),28),brass,0,1.795,0);
 const wheel=mesh(g,new T.TorusGeometry(.134,.017,8,28),iron,.30,.43,0);wheel.rotation.y=Math.PI/2;
 for(let i=0;i<4;i++){const a=i*Math.PI/2;rod(g,bronze,[.30,.43,0],[.3,.43+Math.sin(a)*.116,Math.cos(a)*.116],.011,.011,7)}
 rod(g,rust,[.14,.43,0],[.335,.43,0],.046,.042,12);
 return batch(g);
}
