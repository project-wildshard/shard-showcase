// Place a visible public water-work sequence in the vacant middle of the rail.
// Vary the silhouette from a low north well to an open crescent canopy south.
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {checkTownWalk} from './town-walk.mjs';
const C=x=>new T.Color(x),V=(...v)=>new T.Vector3(...v),M=T.MathUtils.lerp,TAU=2*Math.PI;
const hash=(a,b)=>{const w=Math.sin(a*71.83+b*139.77+53.628)*55199.26;return w-Math.floor(w);};
const plan=[
 {name:'North rain well',x:-100.13,z:-26.37,rx:1.39,rz:1.42,height:3.35,shape:0,surface:'#566757',tone:'#9d8b68'},
 {name:'Trade court fountain seat',x:-91.05,z:-12.84,rx:1.42,rz:1.63,height:3.13,shape:1,surface:'#775b48',tone:'#a19177'},
 {name:'Dyers wash pavilion',x:-100.16,z:12.3,rx:1.43,rz:1.45,height:3.74,shape:2,surface:'#5e7568',tone:'#97866a'}
];
function stoneRing(d,x,y,z,p,key){
 const tone=C(p.tone),edge=1.02+key*.08;
 function pt(a,k,r,h){return [x+Math.cos(a)*r,y+h,z+Math.sin(a)*r*(p.rz/p.rx)];}
 for(let i=0;i<26;i++){
  const t=i*TAU/26,k=(i+.96)*TAU/26,h=.53+.031*hash(i,key),f=.28+.01*Math.sin(i);
  const q=[pt(t,0,edge+.16,.09),pt(k,0,edge+.16,.09),pt(k,0,edge+.13,h),pt(t,0,edge+.13,h),
   pt(t,0,edge-.13,h+.019),pt(k,0,edge-.13,h+.019),pt(k,0,edge-.11,f),pt(t,0,edge-.11,f)];
  d.add('limestone',surf(q.flat(),[0,1,2,0,2,3,3,2,5,3,5,4,4,5,6,4,6,7]),tone.clone().multiplyScalar(.77+.34*hash(i,3+key)),null,.032,i+key*29);
 }
 return [edge,edge*(p.rz/p.rx)];
}
function waterInside(group,x,y,z,rx,rz,id){
 const geo=new T.CircleGeometry(1,56).rotateX(-Math.PI/2).scale(rx,1,rz).translate(x,y+.46,z);
 const m=new T.MeshStandardMaterial({color:'#46625c', roughness:.25,metalness:.18, transparent:false});
 m.customProgramCacheKey=()=> 'town-still-water-stops-2026-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 cisternWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncisternWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  const shade='vec2 w=cisternWorld.xz; float curl=.026*sin(w.x*36.+w.y*13.+sin(w.y*31.)*3.0)+.018*cos(w.y*53.+w.x*17.); diffuseColor.rgb*=.89+4.4*curl;roughnessFactor=clamp(roughnessFactor+curl*2.4,.12,.42);';
  s.fragmentShader='varying vec3 cisternWorld;\n'+s.fragmentShader.replace('#include <metalnessmap_fragment>','{'+shade+'}\n#include <metalnessmap_fragment>');
 };
 const o=new T.Mesh(geo,m);o.name='Quiet reflecting court water '+id;o.receiveShadow=true;group.add(o);
}
export function buildCrossTownWaterStops(scene,lots,floorY){
 const tube=checkTownWalk(floorY),route=tube.routes.find(q=>q.key==='moversPark');
 if(route?.length!==142||route.samples!==693)throw Error('Unexpected original town rail');
 const d=drafter(),root=new T.Group(),source=[];
 root.name='Middle Cross-town · three public rain-water courtyards';
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster();
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x>-88||b.max.x<-105||b.min.z>17||b.max.z<-32||b.min.y>4||b.max.y<.41)return;
  if(b.max.x-b.min.x>38&&b.max.z-b.min.z>30)return;
  source.push([o,b]);
 });
 let tests=0,footage=Infinity,horizons=0,tiles=0,plazas=[];
 for(const [id,p] of plan.entries()){
  const sign=Math.sign(p.x+95);
  let have=null;
  for(const [dx,dz] of [[0,0],[.52,0],[.85,-1.36],[1.21,1.1],[1.76,0],[0,-1.64],[.70,1.95],[1.28,-2.2]]){
   const x=p.x+sign*dx,z=p.z+dz;
   if(Math.abs(x+95)-p.rx<2.50||Math.abs(z)<7.25||lots.some(l=>x+p.rx>l.x0&&x-p.rx<l.x1&&z+p.rz>l.z0&&z-p.rz<l.z1))continue;
   let y=floorY(x,z);if(!Number.isFinite(y)||y<-.08||y>.33)continue;
   const q=[];
   for(const [u,w] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[.64,.64],[-.64,.64],[-.64,-.64]]){
    const sx=x+p.rx*.81*u, sz=z+p.rz*.82*w, f=floorY(sx,sz);tests++;
    if(!Number.isFinite(f)||Math.abs(f-y)>.29){q.length=0;break;}
    const fxs=source.filter(([,b])=>sx>=b.min.x&&sx<=b.max.x&&sz>=b.min.z&&sz<=b.max.z).map(q=>q[0]);
    ray.set(V(sx,y+p.height+.08,sz),V(0,-1,0));ray.far=p.height;
    if(ray.intersectObjects(fxs,false).some(h=>h.point.y>y+.25)){q.length=0;break;}
    q.push(f);
   }
   if(q.length===8){have={x,z,y};break;}
  }
  if(!have)continue;
  const {x,y,z}=have;
  footage=Math.min(footage,Math.abs(x+95)-p.rx);
  const [a,b]=stoneRing(d,x,y,z,p,id);waterInside(root,x,y,z,a-.115,b-.115,id);
  const earth=C(p.tone),oak=C('#695240'),metal=C('#806846'),roof=C(p.surface);
  d.box('limestone',.61,.23,.70,x,y+.115,z+1.43,earth);
  // Keep the viewing side open. Stone footings sit outside the pool, not the path.
  const angles=id===0?[.34,3.18,5.13]:[.74,2.7,4.66];
  for(const [j,t] of angles.entries()){
   const h=p.height-.66-.12*Math.sin(j+p.shape),xp=x+Math.cos(t)*p.rx*.84,zp=z+Math.sin(t)*p.rz*.84;
   d.add('limestone',new T.CylinderGeometry(.158,.23,.37,10).translate(xp,y+.185,zp),earth,null,.034,id*12+j);
   const lean=.078*Math.sin(t+id);
   d.bar('oak',[xp,y+.34,zp],[xp+lean,y+h,zp-.059],.142,.141,oak.clone().multiplyScalar(.82+j*.09));
   d.bar('oak',[xp+lean,y+h-.49,zp-.059],[M(xp,x,.38),y+h+.08,M(zp,z,.38)],.082,.095,oak);
   d.box('iron',.192,.061,.196,xp,y+.35,zp,metal);
  }
  function pt(theta,v){
   const open=id===1?.58:0,t=theta*(TAU-open)+open*.55;
   const ripple=id===2?.22*Math.cos(t*2.96)-.09*Math.sin(t):id===1?.22*Math.sin(t):.08*Math.sin(t*3.0);
   const tip=(1-v**1.51)*(.79+id*.10);
   const off=id===1?.12*(1-v):0;
   return [x+off+p.rx*v*Math.cos(t),y+p.height-.81+tip+ripple*v*.92,z+p.rz*v*Math.sin(t)];
  }
  for(let i=0;i<36;i++)for(let j=0;j<5;j++){
   const t=i/36,q=(i+.966)/36,v=.07+.93*j/5,w=Math.min(1.02,.07+.93*(j+1.10)/5);
   const f=[pt(t,v),pt(q,v),pt(q,w),pt(t,w)];
   const color=roof.clone().lerp(earth,.29*hash(i,j)).multiplyScalar(.81+.36*hash(i+id,j));
   d.add(id===1?'linen':'tile',surf([...f.flat(),...f.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),color,null,.031,i+j*42);
   tiles++;
  }
  for(let i=0;i<14;i++)d.bar('oak',pt(i/14,1),pt((i+1)/14,1),.069,.075,oak);
  const fin=id===0?.27:.41;
  d.add('iron',new T.LatheGeometry([[.0,0],[.14,.025],[.105,.039],[.067,.19],[.052,.31],[.004,fin]].map(t=>new T.Vector2(...t)),20).translate(x,y+p.height,z),
   metal,null,.029,id+41);
  // Approach frames and benches fold toward the pool instead of forming solid round walls.
  for(const side of [-1,1]){
   const xa=x+side*.84,za=z+1.10*side;
   d.bar('oak',[xa-.25,y+.47,za],[xa+.36,y+.49,za+.12],.122,.34,oak.clone().multiplyScalar(.89+.14*hash(side,id)));
   for(const dx of [-.24,.33])d.box('limestone',.093,.38,.16,xa+dx,y+.20,za,earth);
  }
  plazas.push({name:p.name,z:+z.toFixed(3),x:+x.toFixed(3),foot:+y.toFixed(3),height:p.height,wallPavilion:true});
  horizons+=angles.length;
 }
 if(plazas.length<2||!plazas.some(p=>p.z< -15)||!plazas.some(p=>p.z>6))throw Error('Need at least one middle street court on each side of Main Street');
 const n=d.attach(root);scene.add(root);
 return {root,toggle:on=>root.visible=!!on,receipt:{courts:plazas,shapeSurfaces:tiles,columns:horizons,castProofs:tests,
  minStreetSetback:+footage.toFixed(3),retainedRoute:route,noFloorEditing:true,addedColliderCount:0,drawBatches:Object.keys(n).length}};
}
