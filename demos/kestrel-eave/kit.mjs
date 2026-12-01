import * as T from 'three';
import {mat,mesh,box,rod,batch,seed} from '../bracken-deck/kit.mjs';
const oak=mat('#715447',.88), shade=mat('#462e22',.9), iron=mat('#2b4548',.59,.39);
const sand=['#ad9176','#b49d80','#998774'].map(s=>mat(s,.88));
const tc=['#517575','#3a6669','#487c79','#52827c','#738e81','#62827b'].map(s=>mat(s,.71,.22));
const brass=mat('#a78551',.51,.55), copper=mat('#7f5542',.55,.5);
const pale=mat('#d1ac6f',.65,.32), russet=mat('#a24638',.87),red=mat('#b95b45',.83);
const newMesh=(g,m,p,ix)=>{
 const a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));
 a.setIndex(ix);a.computeVertexNormals();return mergeUV(g,m,a)
};
function mergeUV(g,m,a){
 const p=a.attributes.position,v=[];
 for(let i=0;i<p.count;i++)v.push(p.getX(i),p.getY(i)+.3*p.getZ(i));
 a.setAttribute('uv',new T.Float32BufferAttribute(v,2));
 return mesh(g,a,m)
}
const roof=(x,z)=>2.34+(1.45+x)*.24-(z+.66)**2*.11+.43*Math.exp(-((x-1.64)**2)/.32);
function tile(g,x,z,w,l,m,i) {
 const points=[];
 for(const bottom of [false,true])for(const [a,b] of [[-w*.52,-l*.56],[w*.52,-l*.56],[w*.49,l*.46],[-w*.49,l*.46]]){
  const xx=x+a,zz=z+b;
  points.push([xx,roof(xx,zz)+(bottom?0:.055)+.008*seed(i),zz])
 }
 newMesh(g,m,points,[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7].reverse())
}
export function eave(){
 const g=new T.Group();g.name='WSC-MODULE-076 Kestrel copper-scale eave';
 for(const x of [-1.56,1.55])for(const z of [-1.18,1.11]){
  box(g,sand[x>0?1:0],x,.10,z,.60,.20,.56);
  const h=roof(x,z)-.11;
  box(g,shade,x,h*.5+.08,z,.148,h-.014,.162);
  box(g,brass,x,.34,z,.179,.128,.196);
  box(g,copper,x,h-.045,z,.218,.125,.238);
  rod(g,oak,[x,.31,z],[x+Math.sign(x)*.042,h-.041,z],.075,.066,9);
  for(const f of [-1,1]){
   const xx=x+f*.44,zz=z-Math.sign(z)*.09;
   rod(g,oak,[x,h-.56,z],[xx,roof(xx,zz)-.089,zz],.056,.057,8);
  }
 }
 // Overlapping, individually modeled metal scales form an asymmetric upturned sweep.
 for(let i=0;i<15;i++)for(let j=0;j<10;j++){
  const x=(i-7)*.255,z=(j-4.5)*.25;
  tile(g,x,z,.272,.294,tc[Math.floor(seed(i*57+j*4)*tc.length)],i*57+j)
 }
 for(const z of [-1.25,1.25]){
  for(let i=0;i<24;i++){
   const a=-1.92+i*.16,b=a+.16;
   const top=x=>2.34+(1.45+x)*.24-(z+.66)**2*.11+.43*Math.exp(-((x-1.64)**2)/.32)+.06;
   rod(g,i%8===0?pale:copper,[a,top(a),z],[b,top(b),z],.029,.029,8);
  }
 }
 // Continuous edge rails and transverse timber rafters hug the true profile.
 for(const z of [-1.16,1.11])for(let i=0;i<23;i++){
  const a=-1.84+i*.16,b=a+.16;
  rod(g,oak,[a,roof(a,z)-.087,z],[b,roof(b,z)-.087,z],.073,.073,9);
 }
 for(const x of [-1.56,-.50,.58,1.55])for(let j=0;j<12;j++){
  const a=-1.21+j*.20,b=a+.20;
  rod(g,iron,[x,roof(x,a)-.052,a],[x,roof(x,b)-.052,b],.047,.050,8);
 }
 return batch(g)
}
export function fan(){
 const g=new T.Group();g.name='WSC-PROP-127 Kestrel vane';
 rod(g,iron,[0,0,0],[0,2.28,0],.085,.053,12);
 rod(g,copper,[0,.07,0],[0,.35,0],.138,.103,12);
 rod(g,brass,[0,2.10,0],[0,2.36,0],.070,.034,12);
 rod(g,brass,[-1.17,1.95,0],[1.18,1.95,0],.043,.021,10);
 const wing=[[0,2.05,0],[-.57,2.23,-.31],[-1.00,2.88,-.72],[-.84,2.24,-.67],[-1.25,2.34,-1.07],[-.84,2.06,-.44],[-.31,1.96,-.24],[.53,1.97,0]];
 for(const s of [-1,1]){
  const top=wing.map(([x,y,z])=>[x,y+(.032*s),z*s]);
  const low=top.map(([x,y,z])=>[x,y-.065,z]);
  newMesh(g,s>0?red:russet,[...top,...low],[0,2,1,1,2,3,2,4,3,0,3,5,0,5,6,0,6,7,8,9,10,9,11,10,10,11,12,8,13,11,8,14,13,8,15,14,2,10,12,2,12,4,4,12,13,4,13,5]);
  rod(g,pale,[.25,1.99,0],top[2],.025,.014,8);
  rod(g,brass,top[2],top[4],.020,.014,8);
  rod(g,copper,[-.4,1.98,0],[-1.18,1.65,.32*s],.04,.025,8);
 }
 const nose=new T.ConeGeometry(.083,.27,10), tip=mesh(g,nose,brass,1.19,1.95,0);tip.rotation.z=-Math.PI/2;
 return batch(g)
}
