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
function dressWorkBay(d,p,x,y,z,lateral){
 const oak=C(p.beam),elm=C('#957a55'),iron=C('#4c4d43'),bronze=C('#a88048');
 const box=(key,xx,Y,zz,w,h,k,color)=>d.box(key,w,h,k,xx,Y,zz,color);
 const bar=(key,a,b,w,depth,color)=>d.bar(key,a,b,w,depth,color);
 const zz=z+lateral*.09;
 if(p.phase===0){
  for(const [i,w,h,k,dx,dz] of [[0,.68,.46,.46,-.13,0],[1,.43,.32,.37,.28,.012],[2,.53,.31,.39,-.18,.042]]){
   const yy=y+(i===2?.46:0);
   box('oak',x+dx,yy+h/2,zz+dz,w,h,k,i===1?oak:elm);
   for(const side of [-1,1])box('iron',x+dx+side*(w/2-.063),yy+h*.53,zz+dz,.055,h*.96,k+.027,iron);
   box('oak',x+dx,yy+h-.071,zz+dz-lateral*k*.5,w-.07,.103,.035,oak);
  }
  const pulley=new T.TorusGeometry(.149,.047,8,28).translate(x,y+2.40,z);
  d.add('iron',pulley,bronze,null,.021,31);
  bar('iron',[x,y+2.52,z],[x,y+2.95,z],.025,.025,iron);
  const coil=new T.TorusGeometry(.105,.029,7,22).rotateX(Math.PI/2).translate(x+.54,y+.105,zz);
  d.add('oak',coil,elm,null,.03,41);
  return 5;
 }
 // Work counters are recessed behind the continuous pedestrian clearance.
 box('oak',x,y+.89,zz,1.06,.109,.61,elm);
 for(const side of [-1,1]){
  box('oak',x+side*.40,y+.44,zz,.11,.87,.505,oak);
  box('oak',x+side*.40,y+.22,zz,.17,.085,.51,oak);
 }
 if(p.phase===1){
  const c=z-lateral*.095,h=y+1.50, span=.37;
  bar('iron',[x,y+.94,c],[x,h,c],.05,.052,bronze);
  bar('iron',[x-span,h-.040,c],[x+span,h+.027,c],.036,.039,bronze);
  for(const side of [-1,1]){
   const xx=x+side*span,k=h+(side>0?.025:-.04);
   for(const e of [-1,1])bar('iron',[xx,k,c],[xx+e*.093,y+1.086,c+e*.057],.013,.013,iron);
   const pan=new T.LatheGeometry([[0,0],[.117,0],[.153,.035],[.161,.059],[.147,.049],[.10,.014],[0,.012]].map(a=>new T.Vector2(...a)),26).translate(xx,y+1.058,c);
   d.add('iron',pan,bronze,null,.024,95+side);
  }
  box('plaster',x+.43,y+.953,zz-.19,.203,.029,.187,C('#c5ae83'));
  return 4;
 }
 if(p.phase===2){
  const dyes=['#945648','#b0a075','#647f72','#72515d'].map(C);
  for(let i=0;i<4;i++){
   const roll=.115+.02*rand(i,12),len=.43+.062*i,zr=zz+lateral*(.202-i*.14);
   const yy=y+1.00+(i===3?.155:0),xx=x+(i%2-.5)*.39;
   const tube=new T.CylinderGeometry(roll,roll*.88,len,22).rotateZ(Math.PI/2).translate(xx,yy,zr);
   d.add('linen',tube,dyes[i],null,.037,p.lot*31+i);
   for(const side of [-1,1]){
    const edge=new T.TorusGeometry(roll*.83,.019,6,20).rotateY(Math.PI/2).translate(xx+side*len*.45,yy,zr);
    d.add('linen',edge,dyes[(i+1)%4],null,.03,79+i);
   }
  }
  return 4;
 }
 for(let i=0;i<4;i++){
  const a=x+(.11*i-.21),h=.84+.139*i;
  bar('oak',[a,y+.1,zz+lateral*.44],[a+.064,y+h,zz+lateral*.16],.104,.07,elm.clone().multiplyScalar(.78+i*.07));
 }
 box('oak',x+.32,y+.973,zz+.054,.34,.084,.275,oak);
 box('iron',x+.35,y+1.026,zz+.10,.12,.031,.18,iron);
 return 6;
}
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
 let roofPanels=0,groundChecks=0,archCount=0,braces=0,stockCount=0,minPath=Infinity;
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
  const at=(u,v)=>{
   const c=Math.min(1,Math.abs(u/half)),d=p.phase;
   const shape=d===0?.09*(1-c*c)+.70*v:d===1?.31*(1-c**2.1)+.49*v:
    d===2?.20*(1-c*c)+.56*v-.16*Math.sin(v*Math.PI)+.054*Math.cos(u*8.7)*(1-v)**2:
    .40*(1-c)+.46*v;
   return [p.x+u,p.h+shape,L(z0,z1,v)];
  };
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
   d.add(['iron','tile','linen','tile'][p.phase],surf([...c.flat(),...c.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),t,null,.037,i*11+p.lot);
   if(p.phase!==2&&i%(p.phase===0?3:5)===0)d.bar('iron',c[0],c[3],.019,.020,seam);
   roofPanels++;
  }
  // True vaulted openings along the eaves, without closing the existing doors.
  for(let q=1;q<lines.length;q++){
   const a=lines[q-1][0],b=lines[q][0],r=(b-a)*.5,mid=(a+b)*.5,h=p.h-.39;
   if(p.phase===1||p.phase===2){
    const tone=p.phase===1?trim:old, rise=p.phase===1?.43:.27;
    for(let i=0;i<16;i++){
     const t=i*Math.PI/16,tt=(i+1)*Math.PI/16;
     d.bar(p.phase===1?'limestone':'oak',[mid+r*Math.cos(t),h+rise*Math.sin(t),z0],[mid+r*Math.cos(tt),h+rise*Math.sin(tt),z0],p.phase===1?.144:.076,.109,tone);
    }
    archCount++;
   }else{
    const A=[a,h-.22,z0],B=[b,h-.22,z0],P=[mid,h+.35,z0];
    for(const from of [A,B])d.bar('oak',from,P,p.phase===3?.134:.091,.098,old);
    braces+=2;
   }
  }
  d.bar('oak',at(-half,0),at(half,0),.157,.153,shadow(old));
  for(const u of [-half*.70,half*.66]){
   const x=p.x+u,z=L(z0,z1,.62),y=baseY(x,z);
   stockCount+=dressWorkBay(d,p,x,y,z,p.side);
  }
  seats.push({lot:p.lot,use:p.use,wall,edge:z0,seats:lines.map(v=>v.map(x=>+x.toFixed(3)))});
 }
 if(seats.length<3||minPath<4.19)throw Error('West trade porches could not sit outside the original walk');
 const batches=d.attach(root);scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sites:seats,groundChecks,roofPanels,archCount,braces,stockCount,
  minimumStreetClearance:+minPath.toFixed(3),drawBatches:Object.keys(batches).length,addedCollision:0,originalStreetRetained:true}};
}
