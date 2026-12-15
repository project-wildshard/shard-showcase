import * as T from 'three';
import {cloudFallsWayDistance,cloudPostRoadDistance,cloudRootBed,cloudRootSeat} from './cloudroot-vale.mjs';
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
   if(Math.min(cloudPostRoadDistance(s,t),cloudFallsWayDistance(s,t))<3.35||Math.abs(s+1192)<25&&Math.abs(t-cloudRootBed(-1192)-30)<19||Math.abs(t-sb)<21||H(n,5)>th||Math.abs(s+1450)<8.1&&Math.abs(t-cloudRootBed(-1450))<39)continue;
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
function cloudLeafCards(){
 const S=128,D=new Uint8Array(S*S*4),s=[];
 for(let j=0;j<16;j++)for(const side of [-1,1])for(let f=0;f<3;f++){
  const n=j*7+f*2+(side>0?1:0),t=(j+.17*f)/16;
  const w=Math.sin(Math.PI*(.11+.85*t))**.65,root=.16*Math.sin(4.9*t)-.11;
  const x=root+side*w*(.15+.35*H(n,89)+.19*f),y=.91-t*1.86-.11*H(n,90);
  const a=side*(.52+1.09*H(n,91)),l=(.063+.137*H(n,92))*w,h=(.035+.027*H(n,93))*w;
  s.push({x,y,c:Math.cos(a),v:Math.sin(a),l,h,n});
 }
 for(let j=0;j<S;j++)for(let i=0;i<S;i++){
  const x=2*i/(S-1)-1,y=2*j/(S-1)-1;let best=0,ton=0;
  for(const a of s){const dx=x-a.x,dy=y-a.y,u=(dx*a.c+dy*a.v)/a.l,v=(-dx*a.v+dy*a.c)/a.h;
   const e=1-(u*u+v*v*(1+.48*Math.abs(u)))+.075*Math.sin(u*17+v*4);
   if(e<=best)continue;best=e;ton=.77+.15*H(a.n,9)+.12*(v<0?.42:1)+.04*Math.cos(u*13);
  }
  const k=(j*S+i)*4;
  D[k]=Math.min(255,214*ton);D[k+1]=Math.min(255,230*ton);D[k+2]=Math.min(255,184*ton);
  D[k+3]=Math.min(255,Math.max(0,Math.round(best*1350)));
 }
 const map=new T.DataTexture(D,S,S);map.colorSpace=T.SRGBColorSpace;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
 const positions=[],coords=[],idx=[];
 for(const a of [0,Math.PI*.56]){
  const start=positions.length/3,c=Math.cos(a),s=Math.sin(a);
  for(let j=0;j<=6;j++)for(let i=0;i<2;i++){
   const t=j/6,x=i-.5,y=t-.50,skew=.26*Math.sin(t*Math.PI)-.11*zCurve(t),z=.21*Math.sin(t*Math.PI);
   positions.push((x+skew)*c-z*s,y,(x+skew)*s+z*c);coords.push(i,t);
   if(j&&i){const n=start+j*2;idx.push(n-2,n-1,n+1,n-2,n+1,n);}
  }
 }
 function zCurve(t){return (1-t)*(1-t);}
 const shape=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('uv',new T.Float32BufferAttribute(coords,2)).setIndex(idx);
 shape.computeVertexNormals();return {shape,map};
}
export function buildCloudCanopy(){
 const root=new T.Group();root.name='Cloudroot · bent mossed canopies';root.position.set(origin.x,0,origin.z);
 const cards=cloudLeafCards(),crown=cards.shape;
 const organicMat=new T.MeshStandardMaterial({map:cards.map,alphaTest:.445,roughness:.91,side:T.DoubleSide});
 const farCrown=new T.SphereGeometry(1,6,4);
 const trunkShape=new T.CylinderGeometry(.48,1.0,1.0,7,1),trunkMat=new T.MeshStandardMaterial({roughness:.93});
 const canopyMat=new T.MeshStandardMaterial({roughness:.86,side:T.DoubleSide});
 const inst=new T.Object3D(),axis=new T.Vector3(0,1,0),vector=new T.Vector3(),batches=[];
 let trees=0,lobes=0;
 for(const b of cloudCanopyGrounding()){
  const trunks=new T.InstancedMesh(trunkShape,trunkMat,b.items.length),caps=new T.InstancedMesh(crown,organicMat,b.items.length*4);
  const branches=new T.InstancedMesh(trunkShape,trunkMat,b.items.length*3);branches.name='Forked Cloudroot boughs';branches.receiveShadow=true;
  const far=new T.InstancedMesh(farCrown,canopyMat,b.items.length);
  trunks.name='Rooted Cloudroot trunks';caps.name='Cloudroot crowns and boughs';far.name='Cloudroot lower-detail ridges';
  trunks.receiveShadow=true;caps.receiveShadow=true;far.castShadow=false;
  let t=0,q=0,k=0;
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
    inst.scale.set(spread*f*.99,spread*(.75+.46*H(n,j+9))*f,spread*(.89+.21*H(n,j+58))*f);inst.updateMatrix();
    caps.setMatrixAt(q,inst.matrix);caps.setColorAt(q++,leafTones[(n+j)%leafTones.length].clone().multiplyScalar(.94+.31*H(n,j+31)));
    if(j>0){
     const bx=x-origin.x+Math.cos(a)*height*lean*.61,bz=z-origin.z+Math.sin(a)*height*lean*.61,by=y+height*.53,ty=y+height*.73;
     vector.set(xx-bx,ty-by,zz-bz);const len=vector.length();
     inst.position.set((bx+xx)*.5,(by+ty)*.5,(bz+zz)*.5);
     inst.quaternion.setFromUnitVectors(axis,vector.normalize());inst.scale.set(base*.39,len,base*.39);inst.updateMatrix();
     branches.setMatrixAt(k,inst.matrix);branches.setColorAt(k++,barkTones[(n+j)%4]);
    }
   }
   trees++;lobes+=4;
  }
  trunks.computeBoundingSphere();caps.computeBoundingSphere();far.computeBoundingSphere();branches.computeBoundingSphere();
  root.add(trunks,caps,far,branches);batches.push({...b,trunks,caps,far,branches});
 }
 let active=0;
 return {root,receipt:{cloudrootTrees:trees,cloudrootCanopyLobes:lobes,cloudrootForestBatches:batches.length},
  tick(x,z){active=0;for(const b of batches){
    const range=Math.hypot(x-b.x,z-b.z),detail=range<1040,any=range<2220;
    b.trunks.visible=range<1110;b.caps.visible=detail;b.far.visible=any&&!detail;b.branches.visible=range<770;
    b.trunks.castShadow=b.caps.castShadow=b.branches.castShadow=range<480;if(any)active++;
  }},
  state(){return active;},
  dispose(){for(const b of batches){b.trunks.dispose();b.caps.dispose();b.far.dispose();b.branches.dispose();}crown.dispose();cards.map.dispose();organicMat.dispose();farCrown.dispose();trunkShape.dispose();trunkMat.dispose();canopyMat.dispose();}};
}
