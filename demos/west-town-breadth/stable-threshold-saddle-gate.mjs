import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s),L=T.MathUtils.lerp;
const posts=[[-42.812,-72.08],[-29.224,-72.08]];
const skins=['#475852','#566960','#6a7665','#6f7862','#525a56'].map(C);
const timbers=['#68523e','#72583f','#7e664b','#584d3b'].map(C);
const brass=C('#a38b62'),iron=C('#4e5853');
const R=(i,j)=>{const x=Math.sin(i*55.137+j*87.15+.11)*45873.554;return x-Math.floor(x);};

export function buildStableThresholdSaddleGate(scene,base,floorY) {
 const old=scene.getObjectByName('North Stable gate · two tapered dressed limestone piers');
 const original=base.getObjectByName('WIP_precinct_ground');
 if(!old?.isGroup||!old.visible||!original?.isMesh||typeof floorY!=='function')throw Error('The original stable approach and both dressed piers are required');
 const g=original.geometry;old.updateWorldMatrix(true,true);
 const fitted=new T.Box3().setFromObject(old,true);
 if(fitted.max.y<2.30||fitted.max.y>2.44||fitted.min.x>posts[0][0]-.3||fitted.max.x<posts[1][0]+.3)
  throw Error('Native stable pier seats changed');
 const root=new T.Group();root.name='North Stable · long-span saddle gateway and weathered tiled canopy';
 const d=drafter(),n=40,cx=(posts[0][0]+posts[1][0])/2,z0=posts[0][1];
 const clear=[];
 function beam(a,b,w,h,colour=timbers[0]){d.bar('oak',a,b,w,h,colour);}
 function ring(x,y,z,j) {
  d.box('iron',.43,.12,.54,x,y,z,j%2?iron:brass);
  for(const v of [-.245,.245])for(const u of [-.145,.145])
   d.add('iron',new T.SphereGeometry(.037,7,5).translate(x+u,y,z+v),brass,null,.028,j);
 }
 for(const [i,[x,z]] of posts.entries()){
  const g0=floorY(x,z);
  if(!Number.isFinite(g0)||Math.abs(g0)>.33)throw Error('Original threshold floor marker is missing');
  const p=[x,2.305,z],q=[x+(i?-.08:.07),5.58,z+(i?.045:-.028)];
  d.add('oak',new T.CylinderGeometry(.227,.308,q[1]-p[1],8).translate(x,(q[1]+p[1])/2,z),timbers[i],null,.032,i);
  for(const [v,j] of [[2.42,0],[3.41,1],[5.24,2]])ring(x,v,z,j+i*3);
  // Both knees begin outside the lane. Their curved upper ends stay
  // above a rider or the original approach camera, without new collision.
  for(const d0 of [-1,1]){
   const sign=i===0?1:-1,a=[x,4.23,z+d0*.21],m=[x+sign*.44,4.93,z+d0*.22],b=[x+sign*1.24,5.79,z+d0*.25];
   beam(a,m,.174,.183,timbers[2]);beam(m,b,.171,.192,timbers[2]);
  }
  clear.push({x,z,seatedPierHeight:+fitted.max.y.toFixed(3),originalFloor:+g0.toFixed(3)});
 }
 const width=7.36,backZ=2.38;
 function course(i,f,add=0){
  const u=-1+2*i/n,xx=cx+u*width;
  const bowed=1-u*u;
  const y=5.67+1.63*bowed-.33*Math.abs(f)**1.34+.071*u*f+.072*Math.sin(3.2*u)+add;
  const z=z0+f*(backZ+.15*bowed)+.08*u;
  return [xx,y,z];
 }
 for(let i=0;i<n;i++){
  for(const side of [-1,1]){
   for(let j=0;j<5;j++){
    const a=side*j/5,b=side*Math.min(1,(j+1.049)/5),rise=.039*(5-j),q=[course(i,a,rise),course(i+1,a,rise),course(i+1,b,rise),course(i,b,rise)];
    const c=skins[(i+Math.floor(R(i,j+side)*4))%skins.length].clone().multiplyScalar(.84+.21*R(i+8,j+28));
    const up=side>0?[0,2,1,0,3,2]:[0,1,2,0,2,3],down=side>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
    d.add('tile',surf(q.flat(),up),c,null,.026,i*13+j*11);
    d.add('oak',surf(q.map(([x,y,z])=>[x,y-.104,z]).flat(),down),timbers[(i+j)%3].clone().multiplyScalar(.76+.14*R(i,j)),null,.026,i*5+j*19);
   }
   beam(course(i,side,-.11),course(i+1,side,-.11),.19,.16,timbers[1]);
   if(i%3===0)beam(course(i,.04,-.131),course(i,side,-.137),.115,.139,timbers[0]);
  }
  d.bar('iron',course(i,0,.092),course(i+1,0,.092),.067,.111,iron);
  for(const side of [-1,1]){
   const a=course(i,side,.065),b=course(i+1,side,.065);
   d.bar('iron',a,b,.069,.089,iron.clone().multiplyScalar(.78+.21*R(i,side)));
  }
 }
 // Small inlaid crest plaques, well above the clear original headroom.
 const crest=course(n/2,-1,-.31);
 d.add('iron',new T.CylinderGeometry(.296,.296,.08,12).rotateX(Math.PI/2).translate(crest[0],crest[1],crest[2]-.03),brass);
 d.add('iron',new T.TorusGeometry(.191,.038,8,20).translate(crest[0],crest[1],crest[2]-.091),iron);
 const made=d.attach(root);scene.add(root);
 let minInLane=Infinity;
 for(const m of root.children){
  const a=m.geometry.getAttribute('position');
  for(let i=0;i<a.count;i++){
   if(a.getX(i)>-42&&a.getX(i)<-30)minInLane=Math.min(minInLane,a.getY(i));
  }
 }
 if(minInLane<4.58||original.geometry!==g)throw Error('The modeled arch would narrow the original saddle lane');
 return {root,toggle(on){root.visible=!!on;},receipt:{originalPiersAndNativeGroundRetained:true,headroomOverOriginalLane:+minInLane.toFixed(3),
  nativeLaneBoundaries:[-42,-30],nativePierMarkers:clear,modelledRoofScales:n*10,spanMeters:width*2,addedDrawCalls:Object.keys(made).length,addedColliders:0}};
}
