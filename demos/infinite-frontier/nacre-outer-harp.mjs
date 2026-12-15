import * as T from 'three';
import {hash} from './world.mjs';
import {NACRE,nacreSeat,NACRE_HARP_MARK} from './nacre-sound-field.mjs';
import {NACRE_HARP_STACKS} from './nacre-outer-harp-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),tau=Math.PI*2,ink=new T.Color('#506059'),chalk=new T.Color('#c1b79e'),wet=new T.Color('#464943'),olive=new T.Color('#747b57');
const H=(i,j)=>hash(i,j,88437),axis=V(0,0,1);
export const nacreHarpNear=(x,z)=>Math.hypot(x-NACRE_HARP_MARK.x,z-NACRE_HARP_MARK.z)<2380;
export function nacreHarpEntry(){
 const p=nacreSeat(-1440,-799),q=NACRE_HARP_MARK;
 return {...p,yaw:Math.atan2(q.x-p.x,q.z-p.z),pitch:-.105};
}
export function buildNacreOuterHarp(){
 const root=new T.Group(),poly=[],rgb=[],indices=[];
 root.name='Nacre Outer Harp · weathered sea arch and five detached stacks';
 root.position.set(NACRE_HARP_MARK.x,0,NACRE_HARP_MARK.z);root.rotation.y=NACRE.yaw;
 function point(p,key,side){
  const wash=.5+.5*Math.sin(p.y*.26+p.x*.026+p.z*.11+.64*Math.sin(p.x*.081+p.y*.123));
  const mineral=chalk.clone().lerp(ink,.31*wash+.17*H(key,7));
  mineral.lerp(wet,(1-T.MathUtils.smoothstep(p.y,7,14))*.74);
  mineral.lerp(olive,T.MathUtils.smoothstep(p.y,40,66)*.38*H(side,51));
  mineral.multiplyScalar(.76+.30*H(key,side)+.10*Math.sin(p.y*.092+p.z*.46));
  poly.push(p.x,p.y,p.z);rgb.push(...mineral.toArray());
 }
 function tube(count,sides,n,section){
  let last=null;
  for(let k=0;k<=count;k++){
   const u=k/count,row=[];
   for(let j=0;j<sides;j++){
    const a=j*tau/sides,p=section(u,a,k,j),i=poly.length/3;
    point(p,k+n*62,j);row.push(i);
    if(last&&j)indices.push(last[j-1],row[j-1],last[j],row[j-1],row[j],last[j]);
   }
   if(last)indices.push(last[sides-1],row[sides-1],last[0],row[sides-1],row[0],last[0]);
   last=row;
  }
  if(n>1){
   const p=V();
   for(const i of last)p.add(V(poly[3*i],poly[3*i+1],poly[3*i+2]));
   p.multiplyScalar(1/last.length);
   const summit=poly.length/3;point(p,1+n*62,3);
   for(let j=0;j<last.length;j++)indices.push(summit,last[j],last[(j+1)%last.length]);
  }
 }
 const centre=t=>{
  const a=t*Math.PI;
  return V(-57*Math.cos(a)+3.2*Math.sin(2*a),-10+81*Math.sin(a)**.76,3.2*Math.sin(a*2)+6*Math.sin(a));
 };
 tube(40,26,1,(t,a,k,j)=>{
  const p=centre(t),tangent=centre(Math.min(1,t+.005)).sub(centre(Math.max(0,t-.005))).normalize();
  const a0=axis.clone().cross(tangent).normalize(),a1=tangent.clone().cross(a0).normalize();
  const tip=Math.abs(Math.cos(Math.PI*t)),heel=.56*tip**5,dom=.64+.37*Math.sin(t*Math.PI+.42);
  const blade=(.79+.18*Math.cos(a*3+.75*t)+.11*Math.sin(a*7+5*t))*(.96+.10*H(j+21,32)+.04*H(k,j));
  return p.addScaledVector(a0,Math.cos(a)*(9.7+11.2*heel+3.4*dom)*blade)
   .addScaledVector(a1,Math.sin(a)*(14.0+12.5*heel+2.8*Math.sin(t*8))*blade);
 });
 for(const [i,stack] of NACRE_HARP_STACKS.entries()){
  tube(13,15,2+i,(t,a,k,j)=>{
   const roll=stack.lean*t*t+(1.9+H(i,15))*Math.sin(t*8.1),dent=.67+.22*Math.sin(4.8*t+i)+.12*Math.sin(a*8+i+4*t);
   const taper=(1.01-.88*t**1.33)*(.86+.19*Math.sin(9*t+1.3+a*.5))+ .08*(1-t);
   const r=Math.max(.65,stack.r*taper*dent*(.92+.21*H(i*23+j,j)));
   const top=t>.90?.94+.10*H(j,i):1.;
   return V(stack.s+roll+Math.cos(a)*r,-11+(stack.h+11)*t*top,stack.v+2.8*Math.sin(t*4+i)+Math.sin(a)*r*.78);
  });
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(poly,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide});
 const cliff=new T.Mesh(g,material);cliff.receiveShadow=true;root.add(cliff);
 return {root,receipt:{arches:1,stacks:NACRE_HARP_STACKS.length,openingM:64,faces:indices.length/3},dispose(){g.dispose();material.dispose();}};
}
