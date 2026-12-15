import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
const X=750,Z=-561,Y=10.8,up=new T.Vector3(0,1,0),v=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
export function lockhouseNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-X,p.v-Z)<1480;}
export function buildColdwaterLockhouse(){
 const base=frostglassSeat(X,Z),g=new T.Group();
 g.position.set(base.x,Y,base.z);g.rotation.y=FROSTGLASS.yaw+.16;
 const owned=[],P=[],q=new T.Object3D();
 const wood=C('#492a27'),paint=C('#973b31'),cut=C('#6f3428'),ochre=C('#c18448'),offwhite=C('#dcbb8b'),dark=C('#252e32'),glass=C('#ed9e64');
 const add=(p,s,c,rot=new T.Quaternion())=>P.push({p,s,c,rot});
 const box=(x,y,z,w,h,t,c)=>add(v(x,y,z),v(w,h,t),c);
 const post=(a,b,w,t,c)=>{const d=b.clone().sub(a);add(a.clone().lerp(b,.5),v(w,d.length(),t),c,new T.Quaternion().setFromUnitVectors(up,d.clone().normalize()));};
 // Museum-quality silhouette uses continuous roof surfaces, not a stack of boxes.
 function roof(w,d,y,h,color,t){
  const g1=new T.BufferGeometry(),pos=[],cl=[],nx=30,nz=18;
  const at=(i,j)=>{const s=i/nx*2-1,z=j/nz*2-1,ax=Math.abs(s),warp=Math.max(0,(ax-.80)/.20);
   return v(s*w,y+h*(1-Math.pow(Math.abs(z),.79))-.55*ax**4*(1-Math.abs(z))+.34*warp*Math.abs(z)**6,z*d*(1-.135*ax**5));};
  const tri=(a,b,c,sh)=>{for(const p of [a,b,c]){pos.push(p.x,p.y,p.z);cl.push(...sh.toArray());}};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);
   const grain=(1+Math.cos(i*5.21+j*8.17+t))/2,sh=color.clone().lerp(cut,.26*grain).multiplyScalar(.82+.25*grain);
   tri(a,c,b,sh);tri(a,d,c,sh.clone().multiplyScalar(.94+.065*grain));
  }
  g1.setAttribute('position',new T.Float32BufferAttribute(pos,3));g1.setAttribute('color',new T.Float32BufferAttribute(cl,3));g1.computeVertexNormals();
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.75,side:T.DoubleSide});
  const mesh=new T.Mesh(g1,m);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);owned.push(g1,m);
  for(const side of [-1,1]){
   const e=side>0?nz:0;
   for(let i=0;i<nx;i++){
    const a=at(i,e),b=at(i+1,e);post(a,b,.21,.19,ochre);
   }
  }
 }
 // Tall colonial fishing hoist and lantern gallery. The foundations overlap
 // the eastern stack, never the clear skiff lane.
 box(0,.75,0,15.3,2.0,10.4,dark);
 box(0,3.3,0,13.70,4.1,8.8,paint);
 box(0,5.32,0,14.16,.34,9.0,wood);
 box(0,7.70,.12,12.2,4.75,7.6,offwhite);
 roof(7.30,5.12,9.60,2.64,paint,0);
 box(.74,12.9,.04,5.68,3.5,4.84,paint);
 roof(3.9,3.4,14.74,2.20,paint,2.0);
 box(.74,16.9,.04,.21,1.65,.23,ochre);
 post(v(-.42,17.41,.04),v(1.97,17.41,.04),.088,.093,dark);
 for(const s of [-1,1]){
  for(let i=0;i<6;i++){
   const x=-5.64+i*2.23,z=s*3.885;
   box(x,7.51,z,.20,4.44,.21,wood);
   if(i===5)continue;
   box(x+1.12,8.07,z+s*.046,1.72,1.92,.12,dark);
   for(const d of [-.56,-.18,.19,.58])box(x+1.13+d,8.08,z+s*.13,.063,1.91,.08,wood);
   box(x+1.12,8.08,z+s*.13,1.73,.077,.085,wood);
   if(i===1||i===3)box(x+1.13,8.54,z+s*.12,1.49,.65,.048,glass);
   for(const dx of [-.53,.45])box(x+1.05+dx,3.5,s*4.43,.27,3.95,.24,wood);
  }
  for(const x of [-6.8,-4.54,-2.26,0,2.26,4.54,6.8]){
   box(x,1.17,s*5.01,.25,1.42,.25,wood);
  }
  box(0,1.75,s*5.02,14.31,.11,.13,wood);
  box(0,1.19,s*5.02,14.31,.075,.095,wood);
  for(const x of [-7.2,7.2])post(v(x,-5.9,s*4.89),v(x,1.2,s*4.89),.52,.49,wood);
 }
 for(const s of [-1,1])for(const x of [-1.1,0,1.1,2.2]){
  box(x,13.81,s*2.44,.76,1.08,.117,glass);box(x,13.81,s*2.54,.047,1.18,.087,wood);
 }
 // Oxide-red identification flag: cut asymmetrically, with a warm edge.
 const g2=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
  .75,17.42,.08, .75,16.82,.04, 2.32,17.22,.23, 2.32,17.22,.23, .75,16.82,.04, 1.96,16.77,.18
 ],3));g2.computeVertexNormals();
 const flag=new T.MeshStandardMaterial({color:'#bc4b34',side:T.DoubleSide,roughness:.91});g.add(new T.Mesh(g2,flag));owned.push(g2,flag);
 const geo=new T.BoxGeometry(),mat=new T.MeshStandardMaterial({roughness:.88});
 const mesh=new T.InstancedMesh(geo,mat,P.length);
 P.forEach(({p,s,c,rot},i)=>{q.position.copy(p);q.scale.copy(s);q.quaternion.copy(rot);q.updateMatrix();mesh.setMatrixAt(i,q.matrix);mesh.setColorAt(i,c);});
 mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();g.add(mesh);
 return {root:g,receipt:{height:17.42,roofTiers:2,draws:4},dispose(){mesh.dispose();[geo,mat,...owned].forEach(x=>x.dispose());}};
}
