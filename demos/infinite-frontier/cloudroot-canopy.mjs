import * as T from 'three';
import {cloudRootBed,cloudRootSeat} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const origin=cloudRootSeat(0,0),seed=401992,M=Math.PI*2;
const leafTones=['#34492e','#456037','#4e6840','#35533b','#56714a','#666d46','#6e7949'].map(c=>new T.Color(c));
const barkTones=['#584e36','#534a3c','#6d563d','#49453a'].map(c=>new T.Color(c));
const H=(i,j)=>hash(i,j,seed);
export const cloudCanopyNear=(x,z)=>Math.hypot(x-origin.x,z-origin.z)<5200;
let cached;
export function cloudCanopyGrounding(){
 if(cached)return cached;
 const batches=[];
 for(let i=0;i<12;i++){
  const items=[],from=-3820+i*635,span=635;
  const key=cloudRootSeat(from+span*.5,cloudRootBed(from+span*.5));
  for(let j=0;j<415;j++){
   const n=i*487+j,s=from+span*H(n,11),sb=cloudRootBed(s);
   const side=j%2?1:-1,edge=13+1570*H(n,23)**3.35,t=sb+145+side*edge;
   const th=.54+.22*Math.sin(s*.0061+side*.4)+.16*Math.sin(edge*.025+s*.00744);
   if(Math.abs(t-sb)<21||H(n,5)>th||Math.abs(s+1450)<8.1&&Math.abs(t-cloudRootBed(-1450))<39)continue;
   const p=cloudRootSeat(s,t),y=groundAtWalk(p.x,p.z);
   const grade=Math.hypot(groundAtWalk(p.x+1,p.z)-y,groundAtWalk(p.x,p.z+1)-y);
   if(y<65||y>630||grade>.61)continue;
   const height=5.4+H(n,7)**1.24*17.2,spread=2.8+height*.27;
   items.push({n,...p,y,height,spread,base:.20+.021*height,side,s,edge});
  }
  batches.push({...key,items});
 }
 cached=batches;
 return batches;
}
export function cloudCanopyWalkClear(x,z){
 for(const q of cloudCanopyGrounding()){
  if(Math.hypot(q.x-x,q.z-z)>1760)continue;
  if(q.items.some(s=>(x-s.x)**2+(z-s.z)**2<(s.base+.24)**2))return false;
 }
 return true;
}
export function buildCloudCanopy(){
 const root=new T.Group();root.name='Cloudroot · bent mossed canopies';root.position.set(origin.x,0,origin.z);
 const crown=new T.SphereGeometry(1,8,5),pos=crown.getAttribute('position');
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),f=.89+.14*Math.sin(7*x-2*y)*Math.sin(7*z+y)+.08*Math.cos((x+y-z)*8.3);
  pos.setXYZ(i,x*f,y*f,z*f);
 }
 crown.computeVertexNormals();
 const farCrown=new T.SphereGeometry(1,6,4);
 const trunkShape=new T.CylinderGeometry(.48,1.0,1.0,7,1),trunkMat=new T.MeshStandardMaterial({roughness:.93});
 const canopyMat=new T.MeshStandardMaterial({roughness:.86,side:T.DoubleSide});
 const inst=new T.Object3D(),batches=[];
 let trees=0,lobes=0;
 for(const b of cloudCanopyGrounding()){
  const trunks=new T.InstancedMesh(trunkShape,trunkMat,b.items.length),caps=new T.InstancedMesh(crown,canopyMat,b.items.length*4);
  const far=new T.InstancedMesh(farCrown,canopyMat,b.items.length);
  trunks.name='Rooted Cloudroot trunks';caps.name='Cloudroot crowns and boughs';far.name='Cloudroot lower-detail ridges';
  trunks.receiveShadow=true;caps.receiveShadow=true;far.castShadow=false;
  let t=0,q=0;
  for(const p of b.items){
   const {n,x,z,y,height,spread,base}=p,a=M*H(n,19),lean=.063+H(n,44)*.059;
   inst.position.set(x-origin.x+Math.cos(a)*height*lean*.50,y+height*.44,z-origin.z+Math.sin(a)*height*lean*.50);
   inst.rotation.set(Math.sin(a)*lean, a, -Math.cos(a)*lean);inst.scale.set(base,height*.91,base*.89);inst.updateMatrix();
   trunks.setMatrixAt(t,inst.matrix);trunks.setColorAt(t,barkTones[n%4].clone().multiplyScalar(.84+H(n,38)*.22));
   inst.position.set(x-origin.x+Math.cos(a)*height*lean,y+height*.82,z-origin.z+Math.sin(a)*height*lean);
   inst.rotation.set(.083,a,.04);inst.scale.set(spread*1.09,spread*.59,spread*.87);inst.updateMatrix();
   far.setMatrixAt(t,inst.matrix);far.setColorAt(t++,leafTones[n%leafTones.length].clone());
   for(let j=0;j<4;j++){
    const theta=a+j*2.402,offset=j===0?.10:.27+.27*H(n,j+22);
    const xx=x-origin.x+Math.cos(theta)*spread*offset+Math.cos(a)*height*lean,
       zz=z-origin.z+Math.sin(theta)*spread*offset+Math.sin(a)*height*lean;
    inst.position.set(xx,y+height*(j===0?.95:.68+H(n,j+41)*.22),zz);
    inst.rotation.set(.20*Math.sin(theta),theta,.14*Math.cos(theta));const f=(j===0?1.13:.61+H(n,j+73)*.31);
    inst.scale.set(spread*f,spread*(.34+.29*H(n,j+9))*f,spread*(.70+.21*H(n,j+58))*f);inst.updateMatrix();
    caps.setMatrixAt(q,inst.matrix);caps.setColorAt(q++,leafTones[(n+j)%leafTones.length].clone().multiplyScalar(.80+.32*H(n,j+31)));
   }
   trees++;lobes+=4;
  }
  trunks.computeBoundingSphere();caps.computeBoundingSphere();far.computeBoundingSphere();
  root.add(trunks,caps,far);batches.push({...b,trunks,caps,far});
 }
 let active=0;
 return {root,receipt:{cloudrootTrees:trees,cloudrootCanopyLobes:lobes,cloudrootForestBatches:batches.length},
  tick(x,z){active=0;for(const b of batches){
    const range=Math.hypot(x-b.x,z-b.z),detail=range<1040,any=range<2220;
    b.trunks.visible=range<1110;b.caps.visible=detail;b.far.visible=any&&!detail;
    b.trunks.castShadow=b.caps.castShadow=range<480;if(any)active++;
  }},
  state(){return active;},
  dispose(){for(const b of batches){b.trunks.dispose();b.caps.dispose();b.far.dispose();}crown.dispose();farCrown.dispose();trunkShape.dispose();trunkMat.dispose();canopyMat.dispose();}};
}
