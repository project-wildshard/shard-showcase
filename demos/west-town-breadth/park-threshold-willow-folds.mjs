// Open willow belts guide the Park vista beyond the last built walls.
// Shaped branches and hanging leaf clusters are anchored to the original meadow.
import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
import {checkTownWalk} from './town-walk.mjs';
const C=x=>new T.Color(x),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const fruit=[C('#627746'),C('#788d4c'),C('#607951'),C('#81924f'),C('#566846'),C('#949954')];
function hash(i,j,n=0){const v=Math.sin(i*43.8+j*137.23+n*17.13)*44905.814;return v-Math.floor(v);}
const sites=[
 [-106.7,68.9,5.8],[-110.2,74.8,7.3],[-108.9,82.4,6.1],[-113.3,87.6,8.1],[-107.9,94.5,5.4],
 [-82.8,70.2,6.3],[-81.4,76.2,5.5],[-84.4,81.0,7.6],[-77.9,86.6,6.4],[-79.4,93.6,7.4],
];
function ribbon(){
 const points=[[0,0,0],[.18,.034,-.115],[.36,.058,-.166],[.59,.054,-.148],[.78,.014,-.10],
 [1,-.064,-.016],[.83,.015,.113],[.59,.042,.154],[.35,.041,.171],[.148,.03,.112],[.46,.087,0]];
 const indices=[];for(let j=0;j<10;j++)indices.push(j,(j+1)%10,10);
 const geo=new T.BufferGeometry().setIndex(indices).setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  .setAttribute('color',new T.Float32BufferAttribute(points.flatMap((_,i)=>i===10?[1.05,1.08,1.04]:[.82,.91,.77]),3));
 geo.computeVertexNormals();return geo;
}
function limb(a,b,r0,r1,mid=.55){
 const c=a.clone().lerp(b,mid).add(V(.045*(b.x-a.x),.12*Math.abs(b.y-a.y),.038));
 const line=new T.CatmullRomCurve3([a,c,b],false,'centripetal');
 const g=new T.TubeGeometry(line,5,r0,7,false),pos=g.getAttribute('position');
 for(let k=0;k<=5;k++){
  const v=k/5,p=line.getPointAt(v),q=T.MathUtils.lerp(1,r1/r0,v);
  for(let j=0;j<=7;j++){
   const n=k*8+j;pos.setXYZ(n,p.x+(pos.getX(n)-p.x)*q,p.y+(pos.getY(n)-p.y)*q,p.z+(pos.getZ(n)-p.z)*q);
  }
 }
 g.computeVertexNormals();return g;
}
export function buildParkThresholdWillows(scene,base,floorY){
 const route=checkTownWalk(floorY).routes.find(r=>r.key==='moversPark');
 if(route.length!==142||route.samples!==693)throw Error('Original Park approach route is required');
 const path=/walking_route|station|footpath|road|gravel_threshold|gate_route|observation/i;
 scene.updateMatrixWorld(true);
 const solids=[],guards=[],ray=new T.Raycaster();
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.x>-74||b.max.x<-118||b.min.z>98||b.max.z<62||b.min.y>8.5||b.max.y<-.08)return;
  if(path.test(o.name+' '+o.parent?.name)&&b.min.y<.35)guards.push([o,b]);
  if(b.max.y<.42||(b.max.x-b.min.x>30&&b.max.z-b.min.z>31))return;
  solids.push([o,b]);
 });
 if(guards.length<1||!base)throw Error('Path guard and native scene must be available');
 const group=new T.Group(),d=drafter(),flakes=[],seats=[];
 group.name='Beyond Park Gate · hanging willows and grass folds';
 function exact(x,y,z,height,targets){
  ray.set(V(x,y+height,z),V(0,-1,0));ray.far=height+.17;
  return ray.intersectObjects(targets.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(q=>q[0]),false);
 }
 let checks=0,limbs=0,shaper=0,pathGap=Infinity;
 for(const [k,[x0,z0,h]] of sites.entries()){
  let good=null;
  for(const [dx,dz] of [[0,0],[.73,-.18],[-.65,.47],[1.03,.71],[-1.20,-.79],[.49,1.28]]){
   const x=x0+dx,z=z0+dz,y=floorY(x,z);
   if(!Number.isFinite(y)||y<-.09||y>.28||Math.abs(x+95)<8.75||seats.some(s=>Math.hypot(s.x-x,s.z-z)<3.7))continue;
   let valid=true;
   for(const [offX,offZ] of [[0,0],[-.43,.12],[.41,-.13],[.13,.43],[-.12,-.40]]){
    const xx=x+offX,zz=z+offZ,foot=floorY(xx,zz);checks++;
    if(!Number.isFinite(foot)||Math.abs(foot-y)>.23||exact(xx,foot,zz,.40,guards).length||exact(xx,foot,zz,h+.24,solids).some(q=>q.point.y>foot+.30)){valid=false;break;}
   }
   if(valid){good={x,y,z,h};break;}
  }
  if(!good)continue;
  const {x,y,z}=good,N=8+(k%3),b=C('#6d5c4e').lerp(C('#605847'),hash(k,42)*.6);
  const trunk=V(x,y-.052,z),crook=V(x+.3*(hash(k,1)-.5),y+h*.48,z-.25),upper=V(x+.49*(hash(k,3)-.5),y+h*.83,z+.24*Math.sin(k));
  d.add('oak',limb(trunk,crook,.156+h*.010,.09),b,null,.041,k);d.add('oak',limb(crook,upper,.091,.035),b,null,.033,k+4);limbs+=2;
  for(let j=0;j<N;j++){
   const a=j*2.399963+hash(k,7)*TAU,bearing=V(Math.cos(a),0,Math.sin(a));
   const reach=h*(.236+.161*hash(j,k,1));
   const root=crook.clone().lerp(upper,.17+.68*hash(j,k,3));
   const crest=root.clone().addScaledVector(bearing,reach*.71).add(V(0,h*(.135+.17*hash(j,k,4)),0));
   const tip=crest.clone().addScaledVector(bearing,reach*.42).add(V(0,-h*.076,0));
   d.add('oak',limb(root,crest,.059,.026),b,null,.031,j+k*24);d.add('oak',limb(crest,tip,.025,.009),b,null,.033,j+k*24+7);limbs+=2;
   for(let i=0;i<9;i++){
    const n=crest.clone().lerp(tip,hash(i,j,k)),theta=a+(i-4)*.19,where=V(Math.cos(theta),.2,Math.sin(theta));
    const fall=h*(.19+.16*hash(j,i,k)),tail=n.clone().addScaledVector(where,.32+.72*hash(i,k,7)).add(V(0,-fall,0));
    if(tail.y-y<1.97)tail.y=y+1.97;
    d.add('oak',limb(n,tail,.012,.0034),b,null,.036,k*39+j*17+i);limbs++;
    for(let l=0;l<10;l++){
     const r=(l+.5)/10,weight=.10+.31*hash(l,j,i+k),p=n.clone().lerp(tail,r);
     const t=l*2.399963+i*.73+j*.24,orient=V(Math.cos(t),-.59-.29*hash(l,k,j),Math.sin(t)).normalize();
     p.addScaledVector(orient,.05+.16*hash(i,l,k));
     flakes.push([p,new T.Quaternion().setFromUnitVectors(V(1,0,0),orient),V(weight,weight*.62,weight*.84),fruit[(i+j+l+k)%fruit.length].clone().multiplyScalar(.91+.21*hash(l,j,k+14))]);shaper++;
    }
   }
  }
  seats.push({x:+x.toFixed(3),z:+z.toFixed(3),floor:+y.toFixed(3),height:h});
  pathGap=Math.min(pathGap,Math.abs(x+95));
 }
 if(seats.length<6||!seats.some(s=>s.x< -95)||!seats.some(s=>s.x> -95))throw Error('Both Park Gate willow belts need original signed footing '+seats.length);
 d.attach(group);
 const leaves=new T.InstancedMesh(ribbon(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87}),shaper),m=new T.Matrix4();
 leaves.name='Long carved willow leaf instances';leaves.receiveShadow=true;leaves.castShadow=true;
 for(const [n,[p,q,s,c]] of flakes.entries()){m.compose(p,q,s);leaves.setMatrixAt(n,m);leaves.setColorAt(n,c);}
 leaves.computeBoundingBox();leaves.computeBoundingSphere();group.add(leaves);scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{treeSeats:seats,limbs,leaves:shaper,originalFloorChecks:checks,nativePathGuards:guards.length,
  minTrunkClearance:+pathGap.toFixed(3),route,geometryUnchanged:true,addedCollision:0}};
}
const TAU=2*Math.PI;
