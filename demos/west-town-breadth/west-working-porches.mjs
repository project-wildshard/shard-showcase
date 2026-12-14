import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), C=x=>new T.Color(x), L=T.MathUtils.lerp;
const profiles=[
 {lot:6,use:'Zip loading porch',side:-1,x:-114.3,w:7.15,h:3.27,edge:5.48,depth:1.31,roof:'#465d55',metal:'#86745b',beam:'#5e4939',phase:0},
 {lot:5,use:'Weigh House receipt arcade',side:1,x:-114.38,w:6.77,h:3.14,edge:4.54,depth:1.28,roof:'#745146',metal:'#b38d6b',beam:'#584137',phase:1},
 {lot:3,use:'Mercer rolls veranda',side:-1,x:-85.05,w:5.17,h:3.01,edge:4.66,depth:1.17,roof:'#4f6662',metal:'#8d9474',beam:'#514436',phase:2},
 {lot:4,use:'Joinery sorting porch',side:1,x:-83.30,w:5.48,h:3.02,edge:4.65,depth:1.24,roof:'#775448',metal:'#aa8b5d',beam:'#514335',phase:3}
];
const rand=(a,b)=>{const x=Math.sin(a*37.117+b*59.157+.73)*41491.3;return x-Math.floor(x);};
export function buildWestWorkingPorches(scene,lots,floorY){
 if(!Array.isArray(lots)||typeof floorY!=='function')throw Error('The native West lots and grade are required');
 scene.updateMatrixWorld(true);
 const d=drafter(),root=new T.Group(),seats=[];
 root.name='West Gate trade street · signed working porch sequence';
 const obstacles=[], ray=new T.Raycaster(V(0,5,0),V(0,-1,0),0,4.96);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x<-122||b.min.x>-76||b.max.z<-7.4||b.min.z>7.4||b.max.y<.28||b.min.y>3.3)return;
  if(/ground|setts|paving|road|soil|plant|grass/i.test(o.name)&&b.max.y<.6)return;
  obstacles.push([o,b]);
 });
 const shadow=v=>v.clone().multiplyScalar(.82);
 let roofPanels=0,groundChecks=0,archCount=0,stockCount=0,minPath=Infinity;
 for(const p of profiles){
  const lot=lots[p.lot-1],wall=p.side<0?lot?.z1:lot?.z0;
  if(!lot||Math.abs(wall)!==(p.lot===6?7:6)||p.x-p.w/2<lot.x0||p.x+p.w/2>lot.x1)throw Error('Unexpected West working bay datum '+p.use);
  const z0=p.side*p.edge,z1=wall+p.side*.085,lines=[],half=p.w*.5;
  const old=C(p.beam),trim=C('#a68e74'), roof=C(p.roof),seam=C(p.metal);
  const baseY=(x,z)=>{
   const y=floorY(x,z);groundChecks++;
   if(!Number.isFinite(y)||y<-.08||y>.32)throw Error('Missing original trade floor: '+[x,z,y]);
   return y;
  };
  const at=(u,v)=>[p.x+u,p.h+.64*v+.18*(1-(u/half)**2)+(p.phase%2?.11:-.04)*Math.sin(v*Math.PI),L(z0,z1,v)];
  for(let k=0;k<4;k++){
   const u=L(-half+.23,half-.23,k/3);
   let seat=null;
   for(const du of [0,.17,-.17,.38,-.38,.59,-.59]){
    const x=p.x+u+du,y=baseY(x,z0);
    const list=obstacles.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z0>=b.min.z&&z0<=b.max.z).map(q=>q[0]);
    ray.ray.origin.set(x,4.3,z0);ray.far=4.28-y;
    if(!ray.intersectObjects(list,false).some(q=>q.point.y>y+.20&&q.point.y<p.h+.08)){seat={x,y};break;}
   }
   if(!seat)continue;
   lines.push([seat.x,seat.y,z0]);
  }
  if(lines.length<3)continue;
  for(const [k,[x,y]] of lines.entries()){
   const local=x-p.x,u=local,top=at(local,0)[1]-.08;
   d.add('limestone',new T.CylinderGeometry(.212,.251,.38,9).translate(x,y+.19,z0),trim,null,.027,p.lot*17+k);
   d.add('oak',new T.CylinderGeometry(.083,.129,top-y-.32,9).translate(x,(top+y+.32)*.5,z0),old,null,.027,p.lot*19+k);
   d.box('oak',.25,.155,.25,x,top-.07,z0,shadow(old));
   d.bar('oak',[x,top-.68,z0],[x+Math.sign(u||1)*-.37,top-.04,L(z0,z1,.30)],.107,.109,old);
   const b=at(local,.93);
   d.bar('oak',[x,top+.003,z0],[b[0],b[1]-.09,b[2]],.112,.143,shadow(old));
   minPath=Math.min(minPath,Math.abs(z0)-.251);
  }
  for(let j=0;j<3;j++)for(let i=0;i<Math.ceil(p.w/.19);i++){
   const n=Math.ceil(p.w/.19),u=L(-half,half,(i+.04)/n),v=L(-half,half,(i+.96)/n);
   const a=j/3,b=(j+1)/3+.017*(j<2),c=[at(u,a),at(v,a),at(v,b),at(u,b)].map(w=>[w[0],w[1]+.023*j,w[2]]);
   const t=roof.clone().lerp(seam,.17*rand(i,j+p.lot)).multiplyScalar(.80+.38*rand(i,j));
   d.add(p.phase%2?'tile':'iron',surf([...c.flat(),...c.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),t,null,.037,i*11+p.lot);
   if(i%3===0)d.bar('iron',c[0],c[3],.019,.020,seam);
   roofPanels++;
  }
  // True vaulted openings along the eaves, without closing the existing doors.
  for(let q=1;q<lines.length;q++){
   const a=lines[q-1][0],b=lines[q][0],r=(b-a)*.5,mid=(a+b)*.5,h=p.h-.39;
   for(let i=0;i<16;i++){
    const t=i*Math.PI/16,tt=(i+1)*Math.PI/16;
    d.bar('oak',[mid+r*Math.cos(t),h+.42*Math.sin(t),z0],[mid+r*Math.cos(tt),h+.42*Math.sin(tt),z0],.115,.109,old);
   }
   archCount++;
  }
  d.bar('oak',at(-half,0),at(half,0),.157,.153,shadow(old));
  // Keep only stock tucked behind the post line, leaving the main route untouched.
  for(const [i,u] of [-half*.75,half*.67].entries()){
   const x=p.x+u,z=L(z0,z1,.59),y=baseY(x,z);
   d.box('oak',.87,.12,.56,x,y+.67,z,old);
   for(const s of [-1,1])d.box('oak',.112,.65,.48,x+s*.33,y+.33,z,shadow(old));
   for(let n=0;n<4;n++){
    const H=.15+.22*rand(n,i+p.lot),radius=.10+.04*rand(n,3);
    const rim=[[0,0],[radius*.77,0],[radius,H*.24],[radius*.88,H*.65],[radius*.65,H*.9],[radius*.67,H],[radius*.48,H]].map(q=>new T.Vector2(...q));
    const color=C(['#865441','#617770','#9b9668','#b69371'][n]);
    d.add('tile',new T.LatheGeometry(rim,14).translate(x+(n%2-.5)*.32,y+.74,z+(n<2?-.135:.135)),color,null,.024,120+i*14+n);
    stockCount++;
   }
  }
  seats.push({lot:p.lot,use:p.use,wall,edge:z0,seats:lines.map(v=>v.map(x=>+x.toFixed(3)))});
 }
 if(seats.length<3||minPath<4.19)throw Error('West trade porches could not sit outside the original walk');
 const batches=d.attach(root);scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sites:seats,groundChecks,roofPanels,archCount,stockCount,
  minimumStreetClearance:+minPath.toFixed(3),drawBatches:Object.keys(batches).length,addedCollision:0,originalStreetRetained:true}};
}
