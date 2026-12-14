// Garden masonry and leaf profiles for the two ends of the Movers–Park rail.
// Authored against signed street-facing walls, not imported or scattered over doors.
import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
import {checkTownWalk} from './town-walk.mjs';
const V=(a,b,c)=>new T.Vector3(a,b,c);
const C=(s)=>new T.Color(s);
const range=(a,b,t)=>T.MathUtils.lerp(a,b,t);
const rand=(i,j)=>{const t=Math.sin((i+6)*23.59+(j+4)*137.17)*41241.77;return t-Math.floor(t);};
const specs=[
 // [ward, wall plane, street-facing normal, start along wall, facade length, height, spread]
 ['Movers',-99,1,-54.2,4.3,4.8,.94],['Movers',-91,-1,-51.6,3.6,3.8,.87],
 ['Movers',-99,1,-41.7,4.6,5.9,1.08],['Movers',-91,-1,-39.8,4.6,4.7,.96],
 ['Dyers',-99,1,25.8,4.5,4.55,.93],['Dyers',-91,-1,27.9,4.7,3.6,.70],
 ['Dyers',-99,1,41.9,4.3,5.28,1.08],['Dyers',-91,-1,43.5,3.9,4.71,.98],
];
const leafNames=['#556147','#5d723d','#798145','#436249','#758849','#929759','#77684c'];
function leaf(){
 const xy=[[0,0,0],[.18,.018,-.23],[.40,.04,-.39],[.65,.038,-.32],[.85,.011,-.16],
 [1,-.039,0],[.86,.019,.17],[.62,.034,.31],[.39,.037,.40],[.17,.026,.22],[.48,.103,0]];
 const rg=xy.flatMap((_,i)=>i===10?[1.10,1.10,1.02]:[.78+.15*rand(i,63),.87+.09*rand(i,31),.68+.13*rand(i,9)]);
 const index=[];for(let i=0;i<10;i++)index.push(i,(i+1)%10,10);
 const g=new T.BufferGeometry().setIndex(index).setAttribute('position',new T.Float32BufferAttribute(xy.flat(),3)).setAttribute('color',new T.Float32BufferAttribute(rg,3));
 g.computeVertexNormals();return g;
}
export function fitGreenStreet(scene,lots,floorY){
 const trace=checkTownWalk(floorY),route=trace.routes.find(p=>p.key==='moversPark');
 if(route.length!==142||route.samples!==693)throw Error('Unexpected native Movers to Park rail');
 scene.updateMatrixWorld(true);
 const root=new T.Group(),d=drafter(),leaves=[],flowers=[],seats=[];
 root.name='Movers and Dyers terraced climbing gardens';
 const stem=C('#554533'), bed=C('#82796a'), lip=C('#ada38a'), clay=C('#635044');
 const stone=new T.DodecahedronGeometry(1,1);
 const boxes=[],ray=new T.Raycaster();
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x<-99.8||b.min.x>-90.2||b.max.y<.40||b.min.y>6.5||b.max.z<-62||b.min.z>51)return;
  if(b.max.x-b.min.x>35&&b.max.z-b.min.z>34)return;
  boxes.push([o,b]);
 });
 let probes=0,minSetback=Infinity;
 for(const [j,[ward,wall,side,start,len,height,spread]] of specs.entries()){
  const lot=lots.find(p=>(side===1?p.x1:p.x0)===wall&&start-len*.51>=p.z0&&start+len*.51<=p.z1);
  if(!lot)throw Error('Missing signed street elevation '+ward+' '+start);
  const within=(x,y,z)=>boxes.filter(([,b])=>b.min.y<=y&&b.max.y>=y&&b.min.x<=x+.7&&b.max.x>=x-.7&&b.min.z<=z&&b.max.z>=z).map(([o])=>o);
  let ground=[];
  for(const u of [-.44,-.15,.15,.44]){
   const z=start+len*u,x=wall+side*.51,y=floorY(x,z);
   probes++;
   if(!Number.isFinite(y)||y<-.085||y>.30){ground=[];break;}
   // These rays allow the host limestone at wall x, but reject a wall extension, occupied shelf or prop in front.
   const minY=y+.50, hits=[];
   for(const h of [minY,y+1.18,y+Math.min(height-1,2.72)]){
    ray.set(V(wall+side*(spread+.52),h,z),V(-side,0,0));
    ray.near=0;ray.far=spread+.36;
    hits.push(...ray.intersectObjects(within(wall+side*.62,h,z),false));
   }
   if(hits.length){ground=[];break;}
   ground.push(y);
  }
  if(ground.length!==4||Math.max(...ground)-Math.min(...ground)>.32)continue;
  const floor=ground.reduce((s,x)=>s+x)/4,a=wall+side*.49;
  const setback=Math.abs(a+side*.59+95);
  if(setback<2.85)continue;
  for(let i=0;i<12;i++){
   const l=len/12,s=start+(i+.5)*l-len*.5;
   d.add('limestone',stone.clone().scale(.43,.24+rand(i,j)*.078,l*.56).rotateY(.32*rand(j,i)).translate(a,floor+.21,s),
    bed.clone().lerp(lip,.29*rand(i,j*5)),null,.034,i+j*37);
   if(i<11)d.add('limestone',stone.clone().scale(.414,.112,l*.51).translate(a,floor+.47,s+.17*l),
    lip.clone().multiplyScalar(.83+.23*rand(i,j)),null,.031,j*19+i);
  }
  d.box('bed',.67,.064,len*.955,a,floor+.434,start,clay);
  for(let i=0;i<3;i++){
   const z=start+len*(i-1)*.37,top=floor+height*(.73+.14*rand(j,i));
   d.bar('oak',[wall+side*.26,floor+.43,z],[wall+side*.27,top,z+.071],.077,.07,stem);
  }
  d.bar('oak',[wall+side*.255,floor+height*.73,start-len*.43],[wall+side*.28,floor+height*.80,start+len*.44],.082,.065,stem);
  for(let i=0;i<11;i++){
   const head=floor+height*(.37+.63*rand(i,j+7)),z0=start+len*range(-.43,.44,i/10);
   const stemPoints=[];
   for(let k=0;k<9;k++){
    const s=k/8, off=.26*Math.sin(7*s+i*.73)+.20*s*Math.sin(i*51.3);
    stemPoints.push(V(wall+side*(.24+.25*s+.12*Math.sin(5*s+i)),range(floor+.48,head,s),z0+off));
    if(k)d.bar('oak',stemPoints[k-1].toArray(),stemPoints[k].toArray(),.058-.038*s,.043-.027*s,stem);
   }
   for(let q=0;q<81;q++){
    const u=.18+.82*rand(q+i,j+11), idx=u*(stemPoints.length-1),a=stemPoints[Math.floor(idx)],b=stemPoints[Math.min(stemPoints.length-1,Math.floor(idx)+1)];
    const pos=a.clone().lerp(b,idx%1).add(V(side*rand(q,j+i)*(.15+spread*.29),.44*(rand(q,i+921)-.41),.74*(rand(q,i+j+4)-.50)));
    const phi=q*2.39996+i*.28, v=V(.47*side+.28*Math.cos(phi),.38*Math.sin(phi),.86*Math.cos(phi)).normalize();
    const scale=(.18+rand(i+q,j+144)*.23)*(u>.79?.88:1),rot=new T.Quaternion().setFromUnitVectors(V(1,0,0),v);
    leaves.push([pos,rot,V(scale,scale*.77,scale*.80),C(leafNames[(i+q+j)%leafNames.length]).multiplyScalar(.88+.18*rand(q,i+12))]);
    if(ward==='Dyers'&&q%15===2&&u>.70)flowers.push([pos.clone().add(V(side*.095,.045,.024)),.045+.034*rand(q,i),j]);
   }
  }
  minSetback=Math.min(minSetback,setback);
  seats.push({ward,wall,start,len,height,floor:+floor.toFixed(3),setback:+setback.toFixed(3)});
 }
 for(const ward of ['Movers','Dyers'])if(seats.filter(x=>x.ward===ward).length<2)throw Error('Climbing street needs at least two clear walls in '+ward);
 d.attach(root);
 const m=new T.Matrix4(), leavesMesh=new T.InstancedMesh(leaf(),new T.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T.DoubleSide}),leaves.length);
 leavesMesh.name='Asymmetric sculpted climbing leaves';leavesMesh.castShadow=true; leavesMesh.receiveShadow=true;
 for(const [i,[p,r,s,col]] of leaves.entries()){m.compose(p,r,s);leavesMesh.setMatrixAt(i,m);leavesMesh.setColorAt(i,col);}
 leavesMesh.computeBoundingBox();leavesMesh.computeBoundingSphere();
 root.add(leavesMesh);
 if(flowers.length){
  const bloom=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.99}),flowers.length);
  const q=new T.Quaternion();
  for(const [i,[p,r,j]] of flowers.entries()){
   m.compose(p,q,V(r*.8,r,r));bloom.setMatrixAt(i,m);bloom.setColorAt(i,C(j%2?'#a86c61':'#b59a69'));
  }
  bloom.computeBoundingBox();bloom.computeBoundingSphere();root.add(bloom);
 }
 scene.add(root);
 return {root,receipt:{seats,probes,minSetback:+minSetback.toFixed(3),route,allOriginalTownFloorSamples:trace.totalSamples,
 leafInstances:leaves.length,bloomInstances:flowers.length,addedCollision:0,routeUnchanged:true},
 toggle:on=>root.visible=!!on};
}
