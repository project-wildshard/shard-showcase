import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),L=T.MathUtils.lerp;
function J(i,j){const a=Math.sin((i+.83)*73.927+(j+.63)*137.642)*48258.5453;return a-Math.floor(a);}
const hues=['#40523a','#5d7048','#687754','#7e8756','#8d8957','#5a6244'].map(C);
const groups=[[-80,11.7,14,12],[-57,8.1,10,13],[-39.5,6.3,6.4,17],[-28.3,17.2,8.0,15],[-21.0,5.9,9.5,13],[16.2,8.4,6.2,15],[23.4,19.7,9.1,18],[44.4,14.3,13.1,17],[67.6,9.6,12.7,14]];
const aperture=[[-51,23,6.7,5.6],[-26,31.5,10.2,8.1],[9,28.2,5.3,5.4],[32,35.5,7.6,6.2]];
function clear(y,z){
 if(y<1.7||y>33)return false;
 if(Math.abs(z-1)<11.3&&y<15.3)return false;
 if(aperture.some(([v,w,a,b])=>Math.abs(v-z)<a*.5+2.29&&y>w-3.25&&y<w+b+3.1))return false;
 const dis=Math.min(Math.abs(z-(-38.1+.31*Math.sin(y*.45)+.21*Math.sin(y*.87))),Math.abs(z-(20.9+.31*Math.sin(y*.45)+.21*Math.sin(y*.87+1))));
 return dis>1.21;
}
export function buildShardbreakRunnelPlants(scene){
 const cliff=scene.getObjectByName('Stratified rock and vegetated cap'),cistern=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!cliff?.isMesh||!cistern?.isGroup)throw Error('Need the signed Shardbreak cliff face');
 const og=cliff.geometry;cliff.updateWorldMatrix(true,false);
 const source=og.getAttribute('position'),index=og.index,verts=[],bins=new Map(),cell=4;
 for(let i=0;i<source.count;i++)verts.push(V(source.getX(i),source.getY(i),source.getZ(i)).applyMatrix4(cliff.matrixWorld));
 const key=(a,b)=>a*400+b;
 for(let k=0;k<index.count;k+=3){
  const a=verts[index.getX(k)],b=verts[index.getX(k+1)],c=verts[index.getX(k+2)];
  const u=b.y-a.y,v=b.z-a.z,n=c.y-a.y,m=c.z-a.z,det=u*m-v*n;
  if(Math.abs(det)<1e-9)continue;
  const tri=[a,u,v,n,m,1/det,b.x-a.x,c.x-a.x];
  for(let y=Math.floor(Math.min(a.y,b.y,c.y)/cell);y<=Math.floor(Math.max(a.y,b.y,c.y)/cell);y++)
  for(let z=Math.floor(Math.min(a.z,b.z,c.z)/cell);z<=Math.floor(Math.max(a.z,b.z,c.z)/cell);z++){
   const at=key(y,z);if(!bins.has(at))bins.set(at,[]);bins.get(at).push(tri);
  }
 }
 function hit(y,z){
  let x=Infinity;
  for(const [a,u,v,n,m,d,dx,dy] of bins.get(key(Math.floor(y/cell),Math.floor(z/cell)))??[]){
   const sy=y-a.y,sz=z-a.z,b=(sy*m-sz*n)*d,c=(sz*u-sy*v)*d;
   if(b< -1e-7||c< -1e-7||b+c>1.0000001)continue;
   const q=a.x+b*dx+c*dy;if(q>=50&&q<=180)x=Math.min(x,q);
  }
  return Number.isFinite(x)?{point:{x}}:null;
 }
 const p=[],c=[],ix=[],branches=[],used=[];
 let rooted=0,probes=0,leaves=0,discarded=0;
 function leaf(center,a,l,w,seed,tint){
  const z=Math.sin(a),y=Math.cos(a),id=p.length/3;
  const shape=[[-1,0],[-.58,-.5],[-.19,-.79],[.42,-.61],[1,0],[.49,.45],[.03,.78],[-.66,.52],[0,0]];
  for(const [i,[s,t]] of shape.entries()){
   p.push(center.x-l*(i===8?.24:.02-.26*s*s)+.034*t,center.y+s*y*l-z*t*w,center.z+s*z*l+y*t*w);
   c.push(...tint.clone().multiplyScalar(.86+.22*J(seed,i)+(i===8?.10:0)).toArray());
   if(i<8)ix.push(id+i,id+(i+1)%8,id+8);
  }
  leaves++;
 }
 for(const [g,[zMid,yMid,width,count]] of groups.entries())for(let i=0;i<count;i++){
  const k=g*155+i,z=zMid+(J(k,17)-.5)*width*1.7,y=yMid+(J(k,22)-.5)*7.2;
  if(!clear(y,z)||used.some(([a,b])=>Math.hypot(y-a,z-b)<.52)){discarded++;continue;}
  const root=hit(y,z);probes++;
  if(!root||root.point.x>136){discarded++;continue;}
  let trail=[],stagger=.9+.9*J(k,71),len=.56+(J(k,79)**1.42)*3.13,az=.70*(J(k,8)-.5);
  for(let s=0;s<=10;s++){
   const q=s/10,py=y-len*q,pz=z+stagger*az*q+.23*Math.sin(q*5.5+J(k,0)*6.2)*q;
   if(!clear(py,pz))break;
   const contact=hit(py,pz);probes++;
   if(!contact||Math.abs(contact.point.x-root.point.x)>5.79)break;
   trail.push(V(contact.point.x-.045-.11*Math.sin(q*Math.PI)*J(k,5),py,pz));
  }
  if(trail.length<5)continue;
  used.push([y,z]);rooted++;
  for(const [s,a] of trail.entries()){
   if(s)branches.push([trail[s-1],a,.010+.015*(1-s/11)]);
   for(let j=0;j<7;j++){
    const u=k*57+s*9+j,spread=.08+.44*J(u,44),d=J(u,18)*6.283;
    const cy=a.y+Math.cos(d)*spread*.45,cz=a.z+Math.sin(d)*spread;
    if(!clear(cy,cz))continue;
    const q=hit(cy,cz);probes++;if(!q||Math.abs(q.point.x-a.x)>.96)continue;
    const o=V(q.point.x-.060-.14*J(u,6),cy,cz),ell=.075+.12*J(u,37),wide=ell*(.43+.18*J(u,81));
    const tint=hues[(u+g)%hues.length].clone().multiplyScalar(.77+.27*J(u,12));
    leaf(o,d+.64*J(u,43),ell,wide,u,tint);
   }
  }
 }
 if(rooted<68||leaves<3600)throw Error('Not enough stable Shardbreak runnels '+[rooted,leaves]);
 const root=new T.Group();root.name='Rooted Shardbreak runnels and trailing limestone plants';
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
 geo.computeVertexNormals();geo.computeBoundingSphere();
 const leavesMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
 root.add(new T.Mesh(geo,leavesMat));
 const stems=new T.InstancedMesh(new T.CylinderGeometry(.63,1,1,5),new T.MeshStandardMaterial({color:'#4d4f37',roughness:.94}),branches.length);
 const o=new T.Object3D(),up=V(0,1,0);
 for(const [i,[a,b,r]] of branches.entries()){
  o.position.copy(a).lerp(b,.5);o.scale.set(r,b.distanceTo(a),r);o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());o.updateMatrix();
  stems.setMatrixAt(i,o.matrix);
 }
 stems.computeBoundingSphere();root.add(stems);scene.add(root);
 const toggle=on=>{if(cliff.geometry!==og)throw Error('Scenery roots require the same original cliff surface');root.visible=!!on;};
 return {root,toggle,probeCliff:(y,z)=>hit(y,z)?.point.x,receipt:{sceneryOnly:true,sourceTerrainUnchanged:true,distinctRunnelBands:groups.length,rootedTrails:rooted,modeledLeaves:leaves,cliffRayProbes:probes,skippedObstructions:discarded,protectedCisternOpenings:4,drawBatches:2}};
}
