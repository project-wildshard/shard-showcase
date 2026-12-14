import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),S=T.MathUtils.smoothstep;
const R=(a,b)=>{const x=Math.sin(a*68.73+b*71.571+17.4)*62371.86;return x-Math.floor(x);};
const rock=['#8c8372','#a5977d','#a29882','#827969'].map(C),brass=C('#a18156'),oxide=C('#5e7d75'),black=C('#4d635e'),oak=C('#665541');
const checks=[
 {id:'lower valve bay',opts:[[-178.8,-93.2],[-177.5,-90.1],[-169.8,-92.7]],w:9.3,d:5.4,s:1},
 {id:'silt and filter court',opts:[[-177.1,-115.1],[-183.5,-115.6],[-171.7,-116.7]],w:8.65,d:5.9,s:-1}
];
function surface(p,i){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(i);g.computeVertexNormals();return g;
}
export function buildWestJunctionPressureYards(scene,base,floorY){
 const tank=base.getObjectByName('JUNCTION_|_landmark_tank_shell'),land=base.getObjectByName('WIP_precinct_ground');
 if(!tank?.isMesh||!land?.isMesh)throw Error('Need signed Junction reservoir and its existing ground');
 const layout=new T.Box3().setFromObject(tank,true),centre=layout.getCenter(V(0,0,0)),native=land.geometry;
 if(Math.abs(centre.x+206)>.09||Math.abs(centre.z+104)>.09||Math.abs(layout.max.y-17.7)>.041)
  throw Error('The original tank shape is not the expected landmark');
 const protectedMeshes=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry||o===land||!/(junction|reservoir|road|route|deck|bridge|rig|platform|stair|ground|pipe)/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V(0,0,0));
  if(b.max.x> -200&&b.min.x< -160&&b.max.z> -124&&b.min.z< -80&&b.min.y<5.3&&s.x<33&&s.z<49)
   protectedMeshes.push({o,b,travel:/road|route|step|ramp|landing|stair/i.test(o.name)});
 });
 const ray=new T.Raycaster(),down=V(0,-1,0),d=drafter(),root=new T.Group();
 root.name='West Junction · tandem pressure and filtration courts';
 function foot(x,z){
  if(Math.abs(z+104)<4.95||Math.hypot(x+206,z+104)<17.4||x>-162.5)return null;
  const y=floorY(x,z);if(!Number.isFinite(y)||y<-.17||y>.25)return null;
  const targets=protectedMeshes.filter(({b})=>x>=b.min.x-.06&&x<=b.max.x+.06&&z>=b.min.z-.06&&z<=b.max.z+.06);
  if(targets.some(a=>a.travel))return null;
  ray.set(V(x,5.35,z),down);ray.far=5.56;
  if(ray.intersectObjects(targets.map(o=>o.o),false).some(h=>h.point.y>y+.085))return null;
  return y;
 }
 const seats=[],water=[];
 let tiles=0,clothes=0,headers=0,filterTubs=0,pipeMeters=0;
 for(const [i,q] of checks.entries()){
  let found=null;
  for(const [x,z] of q.opts){
   const sample=[];
   for(const a of [-.52,-.34,-.17,0,.17,.34,.52])for(const b of [-.52,-.26,0,.26,.52]){
    const y=foot(x+a*q.w,z+b*q.d);if(y!==null)sample.push(y);
   }
   if(sample.length===35&&Math.max(...sample)-Math.min(...sample)<.078){
    found={x,z,y:sample.reduce((a,b)=>a+b,0)/35};break;
   }
  }
  if(!found)throw Error('No original service yard available outside all signed traversal: '+q.id);
  const {x,z,y}=found,L=(u,h,z0)=>V(x+u,y+h,z+z0);
  const roof=(u,v)=>2.87+(i?.50:.72)*Math.pow(1-Math.abs(v),.79)+.14*Math.cos(u*2.35+i)-.079*u*u;
  for(const s of [-1,1])for(const j of [-1,0,1]){
   const px=q.w*.46*j,zz=s*q.d*.42,ground=foot(x+px,z+zz);
   d.box('limestone',.43,.29,.43,x+px,ground+.125,z+zz,rock[(j+3)%4]);
   d.bar('oak',[x+px,ground+.24,z+zz],L(px,roof(j,s*.88)-.066,zz).toArray(),.191,.197,oak);
   d.bar('oak',L(px,2.12,zz).toArray(),L(px+q.w*.08*(j===1?-1:1),2.82,zz*.68).toArray(),.115,.142,oak);
  }
  for(let k=0;k<23;k++)for(let j=0;j<10;j++){
   const a=k/23*2-1,b=(k+1)/23*2-1,c=j/10*2-1,g=(j+1)/10*2-1;
   const f=(u,v)=>L(q.w*.526*u,roof(u,v)+.019,q.d*.532*v).toArray();
   const tint=oxide.clone().lerp(brass,S(R(k,j),.36,.92)*.28).multiplyScalar(.79+.29*R(k,j+i*12));
   d.add('tile',surface([...f(a,c),...f(b,c),...f(a,g),...f(b,g)],[0,2,1,1,2,3]),tint,null,.033);tiles++;
  }
  for(const a of [-1,1])for(const b of [-1,0,1]){
   const u=b*.43*q.w,w=a*.40*q.d;
   d.bar('oak',L(u,.1,w).toArray(),L(u,.28,w).toArray(),.32,.31,oak);
  }
  for(let j=0;j<15;j++)for(let k=0;k<7;k++){
   const u=q.w*(j+.48)/15-q.w*.5,v=q.d*(k+.47)/7-q.d*.5;
   const g=foot(x+u,z+v);if(g===null)continue;
   d.box('limestone',q.w/15-.024,.061,q.d/7-.028,x+u,g+.029,z+v,rock[(j+k+i)%4].clone().multiplyScalar(.83+.22*R(j,k)));
  }
  if(i===0){
   // A pair of raised copper headers is visible from the overhead truss,
   // and from both original ground approaches through the open workshop.
   for(const s of [-1,1]){
    const w=s*1.46;
    const points=[L(-4.14,.22,w+.49),L(-3.86,.61,w+.48),L(-2.95,1.15,w+.17),L(-1.80,1.22,w+.035),
     L(.45,1.22,w),L(2.38,1.16,w),L(3.18,.78,w-.19),L(3.76,.32,w-.38)];
    const c=new T.CatmullRomCurve3(points);
    d.add('iron',new T.TubeGeometry(c,53,.151,13,false),i?black:oxide,null,.041);
    pipeMeters+=c.getLength();headers++;
    for(const t of [.19,.39,.58,.76,.91]){
     const a=c.getPointAt(t),n=c.getTangentAt(t),p=new T.TorusGeometry(.176,.056,8,17);
     p.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,0,1),n)).translate(...a.toArray());
     d.add('iron',p,brass,null,.049);
    }
   }
   for(const w of [-1.43,1.45]){
    const valve=L(.24,1.43,w),turn=new T.TorusGeometry(.337,.048,9,28).rotateX(Math.PI*.5).translate(...valve.toArray());
    d.add('iron',turn,brass);
    for(let i=0;i<6;i++){
     const t=i*Math.PI/3;
     d.bar('iron',valve.toArray(),valve.clone().add(V(.321*Math.sin(t),0,.321*Math.cos(t))).toArray(),.045,.056,brass);
    }
    d.box('iron',.153,.247,.135,valve.x,valve.y-.11,valve.z,black);
   }
  }else{
   for(const side of [-1,1]){
    const xx=x+side*2.23,z0=z+.3;
    const r=1.09;
    for(let k=0;k<7;k++)for(let j=0;j<22;j++){
     const yaw=j/22*2*Math.PI;
     const geom=new T.BoxGeometry(.235,.119,.163).rotateY(-yaw).translate(xx+r*Math.sin(yaw),y+.012+k*.128,z0+r*Math.cos(yaw));
     d.add('limestone',geom,rock[(j+k)%4],null,.025);
    }
    const pooled=new T.CircleGeometry(.99,38).rotateX(-Math.PI/2).translate(xx,y+.807,z0);
    water.push(pooled);filterTubs++;
    for(let k=0;k<13;k++){
     const a2=k/13*2*Math.PI;const aa=.848+R(k,side)*.21;
     d.bar('iron',[xx+aa*Math.cos(a2),y+.859,z0+aa*Math.sin(a2)],[xx+aa*Math.cos(a2),y+.938,z0+aa*Math.sin(a2)],.111,.137,black);
    }
    clothes+=13;
   }
  }
  seats.push({use:q.id,center:[rangeRound(x),rangeRound(y),rangeRound(z)],nativeFootings:35,centralBridgeCorridorUnchanged:true});
 }
 if(land.geometry!==native)throw Error('The playable reservoir terrain was modified');
 const part=d.attach(root),tile=root.getObjectByName('Rebuilt block tile');if(tile)tile.material.side=T.DoubleSide;
 const poolMat=new T.MeshStandardMaterial({color:'#446e65',roughness:.77,metalness:0,envMapIntensity:.20});
 poolMat.customProgramCacheKey=()=> 'west-junction-filter-basin-water-v1';
 poolMat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 wjFilter;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwjFilter=position;');
  shader.fragmentShader='varying vec3 wjFilter;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   float y=wjFilter.z,x=wjFilter.x;
   float ribbon=.48+.16*sin(3.9*x+1.17*cos(5.11*y))+.15*sin(5.42*y+2.37*cos(4.29*x));
   diffuseColor.rgb*=.68+.62*ribbon;
  }`);
 };
 const both=new T.Mesh(mergeGeometries(water),poolMat);both.name='Quiet filtered water under the copper roof';both.receiveShadow=true;root.add(both);
 scene.add(root);
 const toggle=enabled=>{root.visible=!!enabled;};toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeTankAndTerrainUnchanged:true,serviceYards:seats,coveredTiles:tiles,
  valveHeaders:headers,filterTubs,headerLength:rangeRound(pipeMeters),drivewaySeats:70,drawBatches:Object.keys(part).length+1,addedColliders:0}};
}
function rangeRound(x){return +x.toFixed(3);}
