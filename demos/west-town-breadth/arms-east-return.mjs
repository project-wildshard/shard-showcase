import * as T from 'three';
import {drafter,prism,tag} from './rebuilt-block.mjs';
import {buildTradePlinth} from './trade-plinths.mjs';

const C=c=>new T.Color(c),V=(...v)=>new T.Vector3(...v);
const X=-57.4,Z=13,W=13.2,H=9;
const r=k=>{const n=Math.sin(k*71.31+8.3)*68343.29;return n-Math.floor(n);};
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const bays=[
 {x:-3.25,b:1.31,w:2.26,h:1.41,cargo:true},
 {x:2.94,b:1.28,w:2.19,h:1.31,cargo:true},
 {x:-4.37,b:4.22,w:1.22,h:1.40},{x:0,b:4.17,w:1.56,h:1.44},{x:4.15,b:4.29,w:1.19,h:1.34},
 {x:-4.37,b:6.61,w:1.09,h:1.31},{x:4.15,b:6.55,w:1.18,h:1.39},
];
const polygon=q=>{
 const {x,b,w,h}=q,a=x-w/2,c=x+w/2,y=b+h,d=q.cargo?.28:.103;
 return [[a,b],[c,b],[c,y-d],[c-d,y],[a+d,y],[a,y-d]];
};
export function renovateArmsEast({scene,base,lots,floorY}){
 const p=lots[1];
 if(p.label!=='WEAPONS'||p.x1!==-57||p.z0!==6||p.z1!==20)throw Error('Arms east original footprint moved');
 const meshes=[];
 base.traverse(o=>{if(o.isMesh&&tag(o,base)===2)meshes.push(o);});
 const shell=meshes.find(o=>o.geometry.attributes.position.count===24&&/w0b lime/i.test(o.material.name));
 if(!shell)throw Error('Arms east wall source missing');
 const ray=new T.Raycaster(),measured=[],feet=[];
 for(const z of [7.55,10.5,13,16.1,18.65]){
  for(const y of [.86,2.72,8.11]){
   ray.set(V(X+1.56,y,z),V(-1,0,0));ray.far=1.71;
   const hit=ray.intersectObject(shell,false)[0];
   if(!hit||Math.abs(hit.point.x-X)>.013)throw Error('Arms east face no longer survey-correct');
   measured.push([hit.point.x,y,z]);
  }
  for(const x of [X+.45,X+1.02]){
   const y=floorY(x,z);if(y===null||y<-.09||y>.215)throw Error('Arms service footway lacks original support');feet.push([x,y,z]);
  }
 }
 let wall=0,trimmed=0;
 for(const o of meshes){
  const g=o.geometry,p=g.attributes.position,ix=g.index;
  if(o!==shell&&![408,720,600,504].includes(p.count))continue;
  const keep=[];let removed=0;
  for(let j=0;j<(ix?.count??p.count);j+=3){
   const ids=[0,1,2].map(i=>ix?ix.getX(j+i):j+i);
   const v=ids.map(i=>V(0,0,0).fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
   const c=v.reduce((a,b)=>a.addScaledVector(b,1/3),V(0,0,0));
   if(o===shell&&v.every(a=>Math.abs(a.x-X)<.016)){wall++;removed++;continue;}
   if(o!==shell&&c.x>X-.025&&Math.abs(c.z-Z)<6.11&&c.y<8.889){trimmed++;removed++;continue;}
   keep.push(...ids);
  }
  if(removed){o.geometry=g.clone();o.geometry.setIndex(keep);}
 }
 if(wall!==2||trimmed<55)throw Error('Arms east reserved surface mismatch '+[wall,trimmed]);
 const t=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(X+.037,0,Z),d=drafter(),g=new T.Group();
 g.name='East Arms workshop, half-timbered upper room and recessed closed stock windows';
 const oak=C('#504335'),light=C('#765943'),lime=C('#9e9a83'),stone=C('#7e7d6f'),dress=C('#9f9981'),iron=C('#56564d'),green=C('#465648');
 const outline=new T.Shape(rect(0,0,W,H).map(x=>new T.Vector2(...x)));
 for(const q of bays)outline.holes.push(new T.Path(polygon(q).map(x=>new T.Vector2(...x))));
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.388,bevelEnabled:false}).translate(0,0,-.388),lime,t,.023);
 const face=(m,p,b,c,tone)=>d.add(m,prism(p,b,c),tone,t,.025);
 const box=(m,w,h,k,x,y,z,tone)=>d.box(m,w,h,k,x,y,z,tone,t);
 const baseWall=buildTradePlinth(d,t,W,bays.filter(x=>x.cargo).map(q=>[q.x-q.w*.5-.18,q.x+q.w*.5+.18]),stone,21071,1.625);
 const frameY=[3.192,5.968,8.743];
 for(const [i,y] of frameY.entries()){
  face('oak',[[-6.57,y-.084],[6.57,y-.083],[6.59,y+.064],[5.68,y+.101],[-6.60,y+.097]],-.047,.108+i*.009,oak.clone().lerp(light,.09+i*.08));
 }
 for(let j=0;j<3;j++){
  const lo=frameY[j],hi=frameY[j+1];
  if(hi===undefined)break;
  for(const x of [-6.40,-2.26,2.14,6.40]){
   box('oak',.165,hi-lo-.03,.194,x,(hi+lo)*.5,.016,oak);
  }
  for(const s of [-1,1]){
   const x=s*6.39;
   d.bar('oak',[x,lo+.66,.064],[x-s*.91,lo+.024,.066],.126,.14,light,t);
   d.bar('oak',[x,hi-.66,.065],[x-s*.96,hi-.022,.067],.105,.124,oak,t);
  }
 }
 for(const [i,q] of bays.entries()){
  const {x,b,w,h,cargo}=q;
  face('oak',polygon(q),-.375,-.324,oak.clone().multiplyScalar(.51));
  for(const side of [-1,1]){
   box('oak',cargo?.202:.125,h+.105,.274,x+side*(w*.5+.070),b+h*.5,.019,oak.clone().lerp(light,.14));
  }
  box('oak',w+.39,cargo?.206:.124,.277,x,b+h+.038,.032,oak);
  box('limestone',w+.39,.108,.324,x,b-.05,.046,dress);
  if(cargo){
   const n=15;
   for(let j=0;j<n;j++){
    const u=x+(j-(n-1)*.5)*w/n;
    box('oak',w/n-.012,h*.82,.064,u,b+h*.43,-.204,green.clone().lerp(oak,.19*r(i*891+j*29)).multiplyScalar(.82+.24*r(j*751+i)));
   }
   for(const y of [b+.30,b+h*.67])box('iron',w*.91,.054,.046,x,y,-.168,iron);
  }else{
   for(const side of [-1,1])box('glass',w*.435,h*.86,.048,x+side*w*.234,b+h*.46,-.27,C('#333a33'));
   box('oak',.061,h*.96,.049,x,b+h*.489,-.216,light);
   box('oak',w*.9,.064,.046,x,b+h*.48,-.218,light);
  }
 }
 const batches=d.attach(g),bounds=new T.Box3().setFromObject(g,true);
 if(bounds.max.x-X>.26||bounds.min.z<Z-6.63||bounds.max.z>Z+6.63||baseWall.stones<44)throw Error('Arms east stage breaks preserved boundary '+[bounds.max.x-X,bounds.min.z,bounds.max.z,baseWall.stones]);
 scene.add(g);
 return {lot:2,projected:bounds.max.x-X,wall,trimmed,bays:bays.length,stockWindows:2,baseWall,feet,measured,batches,visualOnly:true,roofKept:true,nativeCollisionChanged:false,doorAdded:false};
}
