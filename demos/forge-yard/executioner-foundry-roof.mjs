import * as T from 'three';

// Tall trusses and translucent clerestory structure belong to this spar's
// art direction only. All the steel lives above the encounter boundary
// and neither meshes nor skylights own movement or combat state.
export function addExecutionerFoundryRoof(stage){
 const roof=new T.Group();roof.name='Forge Yard steel lantern roof';stage.add(roof);
 const painted=new T.MeshStandardMaterial({color:0x35414a,metalness:.63,roughness:.60});
 const edge=new T.MeshStandardMaterial({color:0x596169,metalness:.68,roughness:.56});
 const wall=new T.MeshStandardMaterial({color:0x27353c,metalness:.30,roughness:.76,side:T.DoubleSide});
 const glass=new T.MeshStandardMaterial({color:0x6d879e,emissive:0xb3c7d7,emissiveIntensity:.59,
  roughness:.61,metalness:.07,side:T.DoubleSide});
 const dimGlass=glass.clone();dimGlass.color.setHex(0x55616e);dimGlass.emissiveIntensity=.39;
 const box=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1);
 const principal=[],flanges=[];
 const a=new T.Vector3(),b=new T.Vector3(),delta=new T.Vector3(),up=new T.Vector3(0,1,0);
 function beam(p,q,w,d,target=principal){
  a.fromArray(p);b.fromArray(q);delta.copy(b).sub(a);
  if(delta.lengthSq()<1e-5)return;
  const mid=a.clone().add(b).multiplyScalar(.5),scale=new T.Vector3(w,delta.length(),d);
  const rot=new T.Quaternion().setFromUnitVectors(up,delta.normalize());
  target.push(new T.Matrix4().compose(mid,rot,scale));
 }
 const zFront=-10.1,zRear=6.8,half=9.96,shoulder=4.43,ridge=7.72;
 const xs=[-half,-7.5,-5.0,-2.5,0,2.5,5.0,7.5,half];
 const height=x=>ridge-Math.abs(x)*(ridge-shoulder)/half;
 for(const z of [-10.1,-6.75,-3.4,-.05,3.3,6.65]){
  const left=[-half,shoulder,z],top=[0,ridge,z],right=[half,shoulder,z];
  beam(left,top,.23,.27);beam(top,right,.23,.27);
  beam([-half,shoulder-.13,z],[half,shoulder-.13,z],.20,.235);
  for(let i=1;i<xs.length-1;i++){
   const x=xs[i],lower=shoulder-.13,other=xs[i+(x<0?1:-1)];
   beam([x,lower,z],[x,height(x)-.10,z],.088,.11);
   if(x!==0)beam([x,lower,z],[other,height(other)-.12,z],.095,.12);
  }
  beam([-half+.018,shoulder-.26,z+.13],[0,ridge-.18,z+.13],.055,.026,flanges);
  beam([0,ridge-.18,z+.13],[half-.018,shoulder-.26,z+.13],.055,.026,flanges);
  for(const x of [-half,half]){
   beam([x,1.03,z],[x,shoulder+.08,z],.25,.30);
   beam([x,4.23,z],[x+(x<0?.64:-.64),3.38,z],.13,.16);
  }
 }
 for(const x of [-9.8,-7.9,-6.05,-4.2,-2.2,0,2.2,4.2,6.05,7.9,9.8]){
  const y=height(x)-.042;
  beam([x,y,zFront],[x,y,zRear],.099,.15,flanges);
 }
 function batch(material,matrices){
  const m=new T.InstancedMesh(box,material,matrices.length);
  matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.instanceMatrix.needsUpdate=true;
  m.computeBoundingSphere();roof.add(m);
 }
 batch(painted,principal);batch(edge,flanges);
 const slope=Math.atan2(ridge-shoulder,half),cos=Math.cos(slope);
 for(const side of [-1,1]){
  // Glazed stripes above the far aisle; the central strip is dark cladding.
  for(const [far,near,mat] of [[1.0,4.21,wall],[4.25,7.88,glass],[7.91,9.93,wall]]){
   for(let i=0;i<5;i++){
    const x=side*(far+near)*.5,z=-8.42+3.36*i;
    const pane=new T.Mesh(plane,mat===glass&&i%3===1?dimGlass:mat);
    pane.position.set(x,height(x)+.024,z);
    pane.rotation.y=side*slope;
    pane.rotation.x=-Math.PI*.5;
    pane.scale.set((near-far)/cos,3.29,1);
    roof.add(pane);
   }
  }
 }
 return roof;
}
