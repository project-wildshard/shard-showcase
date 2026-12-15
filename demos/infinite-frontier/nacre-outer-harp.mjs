import * as T from 'three';
import {hash} from './world.mjs';
import {NACRE,nacreSeat,NACRE_HARP_MARK} from './nacre-sound-field.mjs';
import {NACRE_HARP_STACKS} from './nacre-outer-harp-field.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),tau=Math.PI*2,ink=new T.Color('#506059'),chalk=new T.Color('#c1b79e'),rust=new T.Color('#926c51'), shale=new T.Color('#394449'),wet=new T.Color('#464943'),olive=new T.Color('#747b57');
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
  const bed=p.y+p.x*.164-p.z*.09+1.9*Math.sin(p.x*.039);
  const bands=.5+.5*Math.sin(bed*.43+.56*Math.sin(bed*.119));
  const rift=T.MathUtils.smoothstep(.70,.99,.5+.5*Math.sin(bed*.171+.8));
  const mineral=chalk.clone().lerp(ink,.17+.24*bands+.10*H(key,7));
  mineral.lerp(shale,.31*rift);
  mineral.lerp(rust,(.5+.5*Math.cos(bed*.248-.4))*.25*(1-rift));
  mineral.lerp(wet,(1-T.MathUtils.smoothstep(p.y,6,17))*.78);
  mineral.lerp(olive,T.MathUtils.smoothstep(p.y,42,72)*.27*H(side,51));
  mineral.multiplyScalar(.86+.18*H(key,side)+.062*Math.sin(p.y*.092+p.z*.46));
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
 // The old profile read as a smooth ring. A shoreward buttress rises
 // steeply into a broken headland, then sags down to the wave-cut needle.
 const centre=t=>{
  const a=t*Math.PI, bell=Math.sin(a);
  const dip=Math.exp(-((t-.715)**2)/.012)*bell;
  const nose=Math.exp(-((t-.30)**2)/.026)*bell;
  return V(-57*Math.cos(a)-11.8*bell+1.6*Math.sin(4*a),
   -10+69*bell**.62+15*nose-8.5*dip,
   bell*(10.8*Math.sin(a+.5)-6.2*Math.sin(a*3)));
 };
 tube(44,26,1,(t,a,k,j)=>{
  const p=centre(t),tangent=centre(Math.min(1,t+.005)).sub(centre(Math.max(0,t-.005))).normalize();
  const a0=axis.clone().cross(tangent).normalize(),a1=tangent.clone().cross(a0).normalize();
  const left=(1-t)**3.3,right=t**8;
  const shoulder=11.5*Math.exp(-((t-.225)**2)/.026);
  const bed=p.y+p.x*.164-p.z*.09;
  const ledges=.8+(.5+.5*Math.sin(bed*.38))*.22;
  const blade=ledges*(.91+.11*Math.cos(a*3+.93*t)+.11*Math.sin(a*6+t*11)+.05*Math.sin(a*9-t*19))*(.92+.10*H(j+21,32)+.10*H(k,j));
  return p.addScaledVector(a0,Math.cos(a)*(6.5+17*left+9.6*right+shoulder)*blade)
   .addScaledVector(a1,Math.sin(a)*(11.9+15*left+10.6*right+shoulder*.59)*blade);
 });
 for(const [i,stack] of NACRE_HARP_STACKS.entries()){
  tube(13,15,2+i,(t,a,k,j)=>{
   const roll=stack.lean*t*t+(1.9+H(i,15))*Math.sin(t*8.1),dent=.67+.22*Math.sin(4.8*t+i)+.12*Math.sin(a*8+i+4*t);
   const taper=(1.01-.88*t**1.33)*(.86+.19*Math.sin(9*t+1.3+a*.5))+ .08*(1-t);
   const r=Math.max(.65,stack.r*taper*dent*(.92+.21*H(i*23+j,j)));
   const top=t>.87?1+(t-.87)*(.9*H(j,i)-.37):1.;
   return V(stack.s+roll+Math.cos(a)*r,-11+(stack.h+11)*t*top,stack.v+2.8*Math.sin(t*4+i)+Math.sin(a)*r*.78);
  });
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(poly,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide});
 const cliff=new T.Mesh(g,material);cliff.receiveShadow=true;root.add(cliff);
 return {root,receipt:{arches:1,stacks:NACRE_HARP_STACKS.length,openingM:64,faces:indices.length/3},dispose(){g.dispose();material.dispose();}};
}
