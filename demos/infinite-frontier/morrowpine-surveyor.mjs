import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {TARN_SURVEYOR} from './morrowpine-surveyor-field.mjs';
const R=(x,z)=>hash(x,z,48793);
const ink={
 wood:new T.MeshStandardMaterial({color:'#493f31',roughness:.89}),
 edge:new T.MeshStandardMaterial({color:'#8e7763',roughness:.84}),
 brass:new T.MeshStandardMaterial({color:'#ad8254',metalness:.66,roughness:.31}),
 basalt:new T.MeshStandardMaterial({color:'#687273',roughness:.92}),
 copper:new T.MeshStandardMaterial({color:'#6b8a80',metalness:.37,roughness:.56}),
 amber:new T.MeshStandardMaterial({color:'#ffc180',emissive:'#f5a045',emissiveIntensity:0,roughness:.64}),
};
const tube=(root,a,b,r1,r2,mat)=>{
 const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v),g=new T.CylinderGeometry(r2,r1,d.length(),8,1),m=new T.Mesh(g,mat);
 m.position.copy(v.addScaledVector(d,.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;m.receiveShadow=true;root.add(m);return m;
};
export function buildTarnSurveyor(done=false){
 const l=TARN_SURVEYOR,y=groundAtWalk(l.x,l.z),roof=new T.Group(),root=new T.Group();
 root.name='Greyglass · water survey pavilion';root.position.set(l.x,y,l.z);root.rotation.y=l.yaw;
 const owned=new Set(),keep=m=>{owned.add(m.geometry);return m;};
 for(const [u,v] of [[-2.85,-2.87],[2.85,-2.87],[-2.85,2.87],[2.85,2.87]]){
  keep(tube(root,[u,-.64,v],[u,.38,v],.36,.32,ink.basalt));
  keep(tube(root,[u,.33,v],[u*.96,3.62,v],.21,.16,ink.wood));
  keep(tube(root,[u,2.61,v],[u*.65,3.62,v],.12,.101,ink.edge));
  keep(tube(root,[u,2.59,v],[u,3.60,v*.70],.105,.1,ink.wood));
  for(let n=0;n<2;n++)keep(tube(root,[u,2.72+n*.17,v],[u,2.77+n*.17,v],.216,.215,ink.copper));
 }
 for(const s of [-1,1])keep(tube(root,[s*2.7,3.61,-3.21],[s*2.7,3.61,3.21],.18,.18,ink.edge));
 const prof=(u,v)=>3.57+.9*Math.max(0,1-Math.abs(u)/3.96)**1.23+.21*(Math.abs(u)/3.96)**7+
     .12*Math.cos(v*.6)*(1-.49*Math.abs(u)/3.96);
 const P=[],C=[],F=[],cs=['#5c625f','#6c706a','#40494a','#74817b','#545e59'].map(v=>new T.Color(v));
 for(const side of [-1,1])for(let lane=0;lane<13;lane++)for(let row=0;row<16;row++){
  const t0=lane*3.96/13,t1=(lane+1)*3.96/13+.026,base=-3.65+row*.45+(lane%2?.115:0),
   e=Math.min(3.67,base+.467),k=P.length/3,shade=cs[Math.floor(R(lane+side*19,row)*cs.length)];
  if(e<=base)continue;
  for(const [u,v,d] of [[side*t0,base,0],[side*t1,base-.016,0],[side*t1,e,.053],[side*t0,e+.016,.067]]){
   P.push(u,prof(u,v)+d,v);C.push(...shade.toArray());
  }
  F.push(k,k+2,k+1,k,k+3,k+2);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);g.computeVertexNormals();
 const slate=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
 const edge=keep(new T.Mesh(g,slate));roof.add(edge);edge.castShadow=true;edge.receiveShadow=true;
 root.add(roof);
 keep(tube(root,[0,4.57,-3.85],[0,4.57,3.85],.101,.095,ink.copper));
 keep(tube(root,[0,-.37,.68],[0,.95,.68],.46,.38,ink.basalt));
 const pointer=new T.Group(),dial=new T.Group();dial.position.set(0,1.02,.68);dial.rotation.x=-.22;root.add(dial);dial.add(pointer);
 keep(tube(dial,[0,-.03,0],[0,.07,0],.54,.57,ink.brass));
 keep(tube(dial,[0,.066,0],[0,.088,0],.49,.49,ink.basalt));
 for(let i=0;i<24;i++){
  const t=i*Math.PI/12,length=i%6===0?.13:.064,a=[Math.cos(t)*.449,.10,Math.sin(t)*.449],b=[Math.cos(t)*(.443-length),.10,Math.sin(t)*(.443-length)];
  keep(tube(dial,a,b,.011,.009,ink.brass));
 }
 const live=ink.amber.clone();live.emissiveIntensity=done?.58:0;
 keep(tube(pointer,[0,.105,-.32],[0,.105,.34],.04,.011,ink.brass));
 keep(tube(pointer,[0,.109,0],[0,.146,0],.066,.055,live));
 let turned=done;pointer.rotation.y=turned?.87:-.61;
 return {root,ground:y,receipt:{roofTiles:F.length/6},setRecorded(){turned=true;},tick(dt){const goal=turned?.87:-.61;pointer.rotation.y+=(goal-pointer.rotation.y)*Math.min(1,dt*7);live.emissiveIntensity+=(+(turned)*.62-live.emissiveIntensity)*Math.min(1,dt*5);},state(){return {recorded:turned,bearing:pointer.rotation.y};},dispose(){for(const g of owned)g.dispose();live.dispose();slate.dispose();}};
}
