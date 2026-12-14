import * as T from 'three';
import {packCliffMask} from './russet-cliff-path-look.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
import {groundAtWalk,hash} from './world.mjs';
export function makeSkyrimeTrail(path){
 const root=new T.Group(),geom=new T.CylinderGeometry(.071,.091,2.8,8),rib=new T.CylinderGeometry(.121,.159,.34,9),snap=new T.IcosahedronGeometry(.25,0);
 const ash=new T.MeshStandardMaterial({color:'#67635a',roughness:.89}),dye=new T.MeshStandardMaterial({color:'#937257',roughness:.82}),top=new T.MeshStandardMaterial({color:'#aab7b7',roughness:.66});
 const n=Math.floor(path.length/41),o=new T.Object3D(),pool=[new T.InstancedMesh(geom,ash,n),new T.InstancedMesh(rib,dye,n),new T.InstancedMesh(snap,top,n)];
 for(let i=0;i<n;i++){
  const p=cliffPathSeat(path,24+i*41),t=(i%2?1:-1)*3.54,x=p.x+t*Math.cos(p.yaw),z=p.z-t*Math.sin(p.yaw),y=groundAtWalk(x,z),tilt=.143*(hash(i,5,88715)-.5);
  for(let k=0;k<3;k++){
   o.position.set(x,y+[1.29,2.15,2.74][k],z);o.rotation.set(tilt,p.yaw,.087*Math.sin(i*6.7));o.updateMatrix();pool[k].setMatrixAt(i,o.matrix);
  }
 }
 for(const q of pool){q.computeBoundingSphere();q.castShadow=q.receiveShadow=true;root.add(q);}
 const raster=packCliffMask(path);raster.tint=[.315,.411,.422];root.name='Skyrime moraine trail and tall survey poles';
 return {root,raster,trail:path,status:{length:path.length,surveyPoles:n,maxGrade:path.peakGrade,fallMetres:path.heightLost},
 dispose(){pool.forEach(p=>p.dispose());raster.tex.dispose();for(const x of [geom,rib,snap,ash,dye,top])x.dispose();}};
}
