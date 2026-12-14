import * as T from 'three';
import {hash} from './world.mjs';
import {stillreedSeat} from './stillreed-floodplain.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const ivory=C('#d2d3c2'),grey=C('#819597'),edge=C('#485450'),bill=C('#a87444'),feet=C('#343a32');
function shape(){
 const P=[],RGB=[],F=[];
 const v=(p,c)=>{const n=P.length/3;P.push(...p.toArray());RGB.push(...c.toArray());return n;};
 const tri=(a,b,c)=>F.push(a,b,c),quad=(a,b,c,d)=>F.push(a,b,c,a,c,d);
 function loft(axis,width,deep,tone){
  const sides=9;let prev=[];
  for(const [i,p] of axis.entries()){
   const k=axis[Math.min(i+1,axis.length-1)].clone().sub(axis[Math.max(0,i-1)]).normalize(),
   u=V(1,0,0).cross(k).normalize(),w=k.clone().cross(u),row=[];
   for(let j=0;j<sides;j++){
    const a=tau*j/sides,c=tone(i,j).clone().multiplyScalar(.88+.18*Math.cos(a+.3));
    row.push(v(p.clone().addScaledVector(u,Math.cos(a)*width[i]).addScaledVector(w,Math.sin(a)*deep[i]),c));
    if(i&&j)quad(prev[j-1],prev[j],row[j],row[j-1]);
   }
   if(i)quad(prev.at(-1),prev[0],row[0],row.at(-1));
   if(i===axis.length-1||i===0)for(let k=1;k<sides-1;k++)tri(row[0],row[k],row[k+1]);
   prev=row;
  }
 }
 function bake(){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(F);
  g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 return {v,quad,tri,loft,bake};
}
function body(){
 const g=shape();
 g.loft([V(0,-.018,-.69),V(0,-.038,-.36),V(0,-.01,-.12),V(0,0,.18),V(0,.066,.32)],
  [.022,.121,.131,.095,.048],[.041,.154,.147,.125,.041],(i,j)=>i<1?edge:j>4?ivory:grey);
 g.loft([V(0,.021,.23),V(0,.12,.39),V(0,.23,.487),V(0,.229,.648),V(0,.26,.758),V(0,.235,.86)],
  [.055,.064,.055,.052,.079,.034],[.059,.061,.054,.046,.068,.039],(i,j)=>i===1&&j<5?grey:ivory);
 g.loft([V(0,.235,.83),V(0,.235,.92),V(0,.218,1.11)], [.041,.027,.001],[.039,.031,.001],()=>bill);
 for(const side of [-1,1]){
  g.loft([V(side*.095,-.078,-.28),V(side*.102,-.17,-.55),V(side*.063,-.18,-.81),V(side*.072,-.186,-.94)],
   [.022,.024,.015,.003],[.022,.019,.018,.009],()=>feet);
 }
 return g.bake();
}
function wing(side){
 const g=shape(),rows=[];
 for(let k=0;k<13;k++){
  const t=k/12,x=side*(.09+t*1.13),Y=.095*Math.sin(t*Math.PI*.76)-.086*t*t,front=.24-.49*t*t,back=-.41-.26*t+.14*t*t;
  const r=[];
  for(let j=0;j<6;j++){
   const b=j/5,Y0=Y+.078*Math.sin(b*Math.PI)*Math.sin(t*Math.PI)*Math.sin(k*1.8+j*.9),
    c=ivory.clone().lerp(grey,b*.46+t*.31).lerp(edge,Math.max(0,(t-.65))*2.05);
   r.push(g.v(V(x,Y0,front+(back-front)*b),c));
   if(k&&j)g.quad(rows[k-1][j-1],rows[k-1][j],r[j],r[j-1]);
  }
  rows.push(r);
 }
 for(let j=0;j<7;j++){
  const t=(j+.5)/7,X=side*(.49+.63*t),Y=.11-.095*t,Z=-.40-.21*t;
  const root=g.v(V(X,Y,Z+.04),ivory.clone().lerp(grey,t));
  const b=g.v(V(X+side*.11,Y-.023,Z+.03),grey);
  const end=g.v(V(X+side*(.078+.229*t),Y-.041,Z-(.11+.135*t)),edge);
  const s=g.v(V(X-side*.069,Y-.027,Z-.124),grey);g.quad(root,b,end,s);
 }
 return g.bake();
}
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
const meshes=[body(),wing(-1),wing(1)];
export function stillreedBirdPosition(t,n){
 const second=n>=7,o=second?1:0,i=n%7;
 const phase=t*(second?.142:.124)+i*.217+.684*o,R=second?66:84,u0=second?81:-50,v0=second?557:661;
 const u=u0+R*Math.cos(phase)+i*3.85,v=v0+(second?45:34)*Math.sin(phase)+i*2.2;
 const p=stillreedSeat(u,v),q=stillreedSeat(u0+R*Math.cos(phase+.011)+i*3.85,v0+(second?45:34)*Math.sin(phase+.011)+i*2.2);
 const glide=.5+.5*Math.sin(phase*1.79+i*.218),sweep=t*(second?6.55:6.21)+i*1.39;
 const d=hash(n,1,49095),alt=13.9+o*11.2+d*3.1+4.1*Math.sin(phase*.94+.77)+.36*Math.sin(sweep);
 return {...p,y:alt,yaw:Math.atan2(q.x-p.x,q.z-p.z),roll:.13+.22*Math.sin(phase*.91),flap:Math.sin(sweep)*(.16+.69*Math.max(0,glide-.10))-.10,
  size:.83+.34*d};
}
export function buildStillreedWaterfowl(){
 const root=new T.Group(),origin=stillreedSeat(0,616),parts=meshes.map((g,i)=>{const x=new T.InstancedMesh(g,material,14);x.name=['Wetland birds — bodies','Wetland birds — left wings','Wetland birds — right wings'][i];x.frustumCulled=false;root.add(x);return x;});
 root.position.set(origin.x,0,origin.z);root.name='Stillreed flights over both watercourses';
 const base=new T.Object3D();base.rotation.order='YXZ';const roll=new T.Matrix4();const centres=[],last={t:0,flap:0};
 function update(t){
  for(let i=0;i<14;i++){
   const p=stillreedBirdPosition(t,i);base.position.set(p.x-origin.x,p.y,p.z-origin.z);
   base.scale.setScalar(p.size);base.rotation.set(.063*Math.sin(t*.89+i),p.yaw,p.roll,'YXZ');base.updateMatrix();
   parts[0].setMatrixAt(i,base.matrix);
   for(let k=1;k<3;k++){roll.makeRotationZ(p.flap*(k===1?-1:1));roll.premultiply(base.matrix);parts[k].setMatrixAt(i,roll);}
   if(i===0){last.t=t;last.flap=p.flap;last.position={x:p.x,y:p.y,z:p.z};}
  }
  for(const p of parts)p.instanceMatrix.needsUpdate=true;
 }
 update(0);
 return {root,update,state:()=>({...last,birds:14,batches:3}),dispose(){parts.forEach(x=>x.dispose());}};
}
