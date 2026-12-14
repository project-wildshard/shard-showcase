// Restore actual three-dimensional frontage relief on the signed blank Zip wall.
// Leave the rebuilt East lease donor, doors, collision and route alone.
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {checkTownWalk} from './town-walk.mjs';
const C=x=>new T.Color(x),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const hash=(i,j)=>{const r=Math.sin(i*129.6+j*29.65)*43911.4;return r-Math.floor(r);};
const plans=[
 {name:'Zip east freight wall',id:6,x:-106,side:1,z0:-25.9,z1:-7.31,height:9.5,family:'oak',bays:[-23.0,-19.42,-15.89,-12.21,-9.16],stone:'#998b71',oak:'#755b46',roof:'#576d65'},
];
function archXY(h,w,cap,t){
 return [Math.cos(t)*w,h+Math.sin(t)*cap];
}
export function rebuildCrossTownWarehouseFronts(scene,lots,floorY){
 const route=checkTownWalk(floorY).routes.find(x=>x.key==='moversPark');
 if(route.length!==142||route.samples!==693)throw Error('Signed west Cross-town walk required');
 scene.updateMatrixWorld(true);
 const d=drafter(),group=new T.Group(),candidates=[],facts=[],ray=new T.Raycaster();
 group.name='Middle Cross-town · signed Zip freight elevation';
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x< -107||b.min.x> -87||b.max.z< -26||b.min.z> -6.1||b.max.y<1.2||b.min.y>9)return;
  if(b.max.x-b.min.x>30&&b.max.z-b.min.z>31)return;
  candidates.push([o,b]);
 });
 let pillars=0,archBlocks=0,glass=0,tiles=0,rays=0,minimum=Infinity;
 for(const [ix,p] of plans.entries()){
  const lot=lots[p.id-1];
  if(!lot||p.z0<lot.z0||p.z1>lot.z1||p.height>lot.h)throw Error('Unexpected core warehouse dimensions for '+p.name);
  function face(z,y,reach=2.05){
   const start=p.x+p.side*reach;
   const obs=candidates.filter(([,b])=>b.min.y<=y&&b.max.y>=y&&b.min.z<=z&&b.max.z>=z&&b.max.x>=p.x-.85&&b.min.x<=p.x+.85).map(([o])=>o);
   ray.set(V(start,y,z),V(-p.side,0,0));ray.far=reach+.68;rays++;
   return ray.intersectObjects(obs,false)[0]?.point??null;
  }
  const cast=p.bays.flatMap(z=>[2.17,3.44,4.98,Math.min(6.8,p.height-.30)].map(y=>face(z,y))).filter(q=>q&&Math.abs(q.x-p.x)<.64);
  if(cast.length<8)continue;
  const h=p.x+p.side*Math.max(0,...cast.map(q=>p.side*(q.x-p.x)))+p.side*.024,frame=C(p.oak),wall=C(p.stone),roof=C(p.roof);
  const x=depth=>h+p.side*depth, point=(u,v,w)=>[x(w),v,u];
  const bent=(a,b,w,k,col,type=p.family)=>d.bar(type,a,b,w,k,col);
  const limestone=(w,k,t,z,y,dep,color)=>d.box('limestone',t,k,w,x(dep),y,z,color);
  const timber=(w,k,t,z,y,dep,color=frame)=>d.box('oak',t,k,w,x(dep),y,z,color);
  const width=p.z1-p.z0,zmid=(p.z0+p.z1)*.5;
  // Nearly 19 m of buffered masonry has multiple deep reveals rather than a flat painted plane.
  for(const layer of [.19,.49,1.04]){
   const n=Math.ceil(width/.71);
   for(let i=0;i<n;i++){
    const s=(i+.5+.16*Math.sin(layer*29+i*.73))/n,z=T.MathUtils.lerp(p.z0,p.z1,s);
    const y=floorY(x(.46),z);if(!Number.isFinite(y)||y<-.12||y>.38)continue;
    limestone(.66+.077*hash(i,ix),.155+.050*hash(i,8),.29+.037*hash(i,5),z,y+layer,.19,wall.clone().multiplyScalar(.71+.41*hash(i+ix,layer)));
   }
  }
  for(const z of [p.z0+.35,p.z1-.33]){
   const y=floorY(x(.38),z);
   if(!Number.isFinite(y)||y<-.11||y>.34)continue;
   limestone(.62,1.10,.54,z,y+.55,.37,wall);
   d.add('limestone',new T.CylinderGeometry(.175,.20,Math.min(4.65,p.height-1.07),9)
    .translate(x(.33),y+1.10+Math.min(4.65,p.height-1.07)*.5,z),wall,null,.035,ix+23);
  }
  for(const [i,z] of p.bays.entries()){
   // Native wall outside original portals stays solid. Leaded windows are surface relief,
   // with a stepped stone casing that reads at walking height and survives wide crops.
   const openingY=ix===0?2.60:2.30,r=ix===0?.91:.82,c=ix===0?.56:.44;
   const top=openingY+c,low=ix===0?1.20:.88,weather=wall.clone().multiplyScalar(.86+.18*hash(i,ix));
   const P=[point(z-r,low,.069),point(z+r,low,.069)];
   for(let j=0;j<=17;j++){const [u,v]=archXY(openingY,r,c,j*Math.PI/17);P.push(point(z+u,v,.069));}
   const tri=[];for(let j=1;j<P.length-1;j++)tri.push(0,j,j+1,0,j+1,j);
   d.add('glass',surf(P.flat(),tri),C(ix===0?'#383e3a':'#333c37'),null,.029,ix+i*24);glass++;
   for(const [k,t] of [-1,1].entries()){
    const yy=(low+openingY)/2;
    limestone(.24,openingY-low,.22,z+t*(r+.15),yy,.15,weather);
    limestone(.31,.15,.39,z+t*(r+.14),low+.061,.21,weather);
    for(let q=0;q<2;q++)timber(.079,.923,.097,z+t*(.23+.24*q),low+.53,.129);
   }
   for(let q=0;q<19;q++){
    const a=q*Math.PI/19,b=(q+1)*Math.PI/19, A=archXY(openingY,r+.114,c+.100,a),B=archXY(openingY,r+.114,c+.100,b);
    bent(point(z+A[0],A[1],.18),point(z+B[0],B[1],.18),.151,.207,weather.clone().multiplyScalar(.81+.19*hash(q,i)),'limestone');
    archBlocks++;
   }
   timber(.086,top-low,.115,z, (low+top)*.5,.151);
   timber(r*1.97,.065,.121,z,low+.44,.142);
   timber(r*1.97,.065,.121,z,low+.91,.142);
   limestone(r*2.45,.155,.302,z,low-.09,.20,weather);
   const upperY=ix===0?5.83:4.36,rad=ix===0?.72:.57;
   d.box('glass',.061,.97,rad*2,x(.085),upperY,z,C('#536063'));
   timber(.068,1.02,.102,z,upperY,.17);
   for(const side of [-1,1]){
    timber(.101,1.16,.145,z+side*(rad+.10),upperY,.134);
    d.bar('oak',point(z+side*(rad+.14),upperY-.65,.23),point(z+side*(rad+.14),upperY+.51,.11),.051,.069,frame);
   }
   limestone(rad*2+.36,.14,.45,z,upperY-.60,.24,weather);
   limestone(rad*2+.38,.113,.37,z,upperY+.59,.186,weather);
   glass++;
   if(i%2===0){
    const y=floorY(x(1.01),z-.68);
    if(Number.isFinite(y)&&y>=-.08&&y<=.34){
     timber(.22,1.87,.24,z-.68,y+1.16,1.01,frame);
     limestone(.35,.29,.375,z-.68,y+.163,1.01,weather);
     bent(point(z-.68,y+1.74,1.01),point(z-.36,y+2.25,.68),.104,.108,frame,'oak');pillars++;
    }
   }
  }
  // Sweep an irregular, lapped shelter over the lower freight windows.
  for(let i=0;i<Math.ceil(width/.24);i++)for(let b=0;b<4;b++){
   const N=Math.ceil(width/.24),z=T.MathUtils.lerp(p.z0,p.z1,(i+.02)/N),zz=T.MathUtils.lerp(p.z0,p.z1,(i+.98)/N);
   const at=(u,v)=>point(u,(ix===0?3.67:3.20)+(.43-(.42*v)**1.21)+.12*Math.sin(u*.60)*v**1.6,
    v*1.18+.105);
   const q=[at(z,b/4),at(zz,b/4),at(zz,Math.min(1.016,(b+1.04)/4)),at(z,Math.min(1.016,(b+1.04)/4))];
   const tc=roof.clone().lerp(wall,.20*hash(i,b)).multiplyScalar(.82+.29*hash(b,i));
   d.add('tile',surf([...q.flat(),...q.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),tc,null,.039,i*11+b);
   tiles++;
  }
  timber(width,.162,.186,zmid,ix===0?3.54:3.11,1.23);
  timber(width,.114,.187,zmid,ix===0?6.61:5.26,.50,frame);
  const relief=Math.abs(x(1.36)+95);minimum=Math.min(minimum,relief);
  facts.push({name:p.name,span:+width.toFixed(2),exactSightlineContacts:cast.length,finalWallX:+h.toFixed(3),bays:p.bays.length,originalLot:p.id});
 }
 if(facts.length!==1||minimum<4.75)throw Error('The native Zip freight elevation cannot be mounted safely');
 d.attach(group);scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{facades:facts,structuralRoofTiles:tiles,sculptedArchBlocks:archBlocks,
  windowReliefs:glass,signedGroundPosts:pillars,contactRays:rays,unchangedRoute:route,minStreetCenterDistance:+minimum.toFixed(2),originalHostGeometry:true,addedCollision:0}};
}
