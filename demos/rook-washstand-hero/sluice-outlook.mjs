import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
const mix=T.MathUtils.lerp;
const rnd=k=>{const f=Math.sin(k*43.9772+1.1923)*81577.1727;return f-Math.floor(f);};
const v=(x,y,z)=>new T.Vector3(x,y,z);
const hill=(x,z,cx,cz,rx,rz)=>Math.exp(-(((x-cx)/rx)**2+((z-cz)/rz)**2));
export const outline=[24.5,68,-27,29];
export const laneZ=x=>2.15*Math.sin((x-25)*.136)-.061*(x-25);
const height=(x,z)=>{
 const into=smooth(x,24.5,34.5),rise=smooth(x,32.2,39.5),lane=Math.abs(z-laneZ(x));
 // Sheltered grass shoulders step up to unequal ridges across a recessed cart lane.
 const saddle=(.95*hill(x,z,38,11,12,8)+5.2*hill(x,z,54,17,16,9)
   +2.1*hill(x,z,51,-15,15,7)+3.8*hill(x,z,64,-20,11,8)+1.08*hill(x,z,47,-8,10,4.6));
 const edge=smooth(lane,1.1,4.9);
 const headland=(4.2*hill(x,z,57,-1.8,8.6,6.4)+5.9*hill(x,z,63,6.7,9.8,8.8))
   *smooth(x,43,55)*(1-.72*(1-smooth(lane,1.1,2.5)));
 const grade=mix(-.036,.029,into)+into*(.066*Math.sin(x*.56+z*.42)+.050*Math.sin(z*.95-x*.72))*edge
   +rise*(.46*hill(x,z,49,laneZ(49),17,7)+saddle*edge)+headland;
 const pad=(1-smooth(Math.abs(x-31),3.25,4.7))*(1-smooth(Math.abs(Math.abs(z)-8.9),3.1,4.0));
 return mix(grade,.016,pad);
};
const foliage=['#596542','#636d44','#73784b','#7e7b4d','#525f42','#67764b','#84774e'].map(c=>new T.Color(c));
const grasses=['#667052','#7a7951','#5d684b','#8d845d'].map(c=>new T.Color(c));
const meshMat=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.96});
function color(g,tint){
 const p=g.attributes.position,rgb=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),s=.93+.05*Math.sin(y*19+p.getX(i)*8+p.getZ(i)*11);
  rgb.set([tint.r*s,tint.g*s,tint.b*s],i*3);
 }
 g.setAttribute('color',new T.BufferAttribute(rgb,3));return g;
}
function geometry(verts,rgb){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
  .setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.computeVertexNormals();return g;
}
function ground(){
 const pos=[],rgb=[],idx=[],nx=83,nz=78,[x0,x1,z0,z1]=outline;
 const lawn=new T.Color('#737b54'),clay=new T.Color('#897b61'),edge=new T.Color('#716854');
 for(let iz=0;iz<=nz;iz++)for(let ix=0;ix<=nx;ix++){
  const x=mix(x0,x1,ix/nx),z=mix(z0,z1,iz/nz),h=height(x,z),delta=Math.abs(z-laneZ(x));
  pos.push(x,h,z);
  const coast=smooth(x,24.8,31),wheel=1-smooth(Math.abs(delta-.73),.09,.37);
  const road=(1-smooth(delta,1.02,1.71))*coast;
  const tint=edge.clone().lerp(lawn,coast*(.68+.32*Math.sin(x*.31)*Math.sin(z*.52)))
   .lerp(clay,road*(.71+.29*wheel)).multiplyScalar(.87+.14*Math.sin(x*1.7+z*.7)*Math.sin(z*1.2-x*.6));
  rgb.push(tint.r,tint.g,tint.b);
  if(ix&&iz){const k=iz*(nx+1)+ix;idx.push(k,k-nx-1,k-1,k-nx-1,k-nx-2,k-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
  .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(idx);
 g.computeVertexNormals();
 const m=meshMat();
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 outlookP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n outlookP=position;');
  s.fragmentShader='varying vec3 outlookP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 u=outlookP.xz;
   float speck=sin(u.x*126.1+u.y*69.7)*sin(u.x*86.3-u.y*153.4);
   float mottled=sin(u.x*5.1+cos(u.y*3.2))*sin(u.y*6.4-u.x*4.7);
   float f=1.-smoothstep(.012,.08,max(length(dFdx(u)),length(dFdy(u))));
   diffuseColor.rgb*=.96+.095*mottled+.078*f*speck;
   `);
 };
 return new T.Mesh(g,m);
}
function face(list,colors,tint,...verts){
 for(const p of verts){list.push(...p.toArray());colors.push(tint.r,tint.g,tint.b);}
}
const groves=[
 [31.4,4.12,4.35,57],[35.4,-4.9,5.14,213],[37.8,5.1,4.34,748],
 [41.2,-7.7,5.45,990],[43.4,8.1,4.98,470],[46.3,-11.3,5.48,351],
 [47.9,6.12,3.73,317],[49.3,14.1,4.05,177],[53.2,-14.3,3.94,652],
 [54.5,9.7,4.46,885],[59,3.5,3.2,761],[60,-11.1,4.18,499],[63.4,13.1,3.79,293],
 [51.2,.98,2.65,713],[55.4,.24,3.18,551],[58.71,.92,3.35,724],[61.6,4.73,3.1,839]
];
export function buildSluiceOutlook(){
 const root=new T.Group();root.name='Original Sluice hill road and hillside grove';
 const soil=ground();soil.name='Continuous meadow saddle and cart lane';soil.receiveShadow=true;root.add(soil);
 const trunkTint=new T.Color('#625542'),wood=[],xyz=[],rgb=[],sprout=[],sproutColors=[];
 const rod=(a,b,r0,r1,k)=>{
  const d=b.clone().sub(a),m=a.clone().lerp(b,.5);
  const c=new T.CylinderGeometry(r1,r0,d.length()+.014,6);
  c.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),d.normalize())).translate(m.x,m.y,m.z);
  // Cylinder indices are converted once so the authored branches batch into one draw.
  const g=c.toNonIndexed();c.dispose();wood.push(color(g,trunkTint.clone().multiplyScalar(.78+.40*rnd(k))));
 };
 const hits=[],ray=new T.Raycaster();
 const seat=(x,z)=>{ray.set(v(x,13,z),v(0,-1,0));return ray.intersectObject(soil)[0].point.y;};
 for(const [x,z,h,k] of groves){
  const y=seat(x,z);
  const a=v(x,y-.085,z),b=v(x+.071*h,y+.42*h,z-.049*h),c=v(x-.047*h,y+.74*h,z+.063*h);
  rod(a,b,h*.040,h*.027,k);rod(b,c,h*.027,h*.009,k+3);hits.push([x,y,z]);
  for(let j=0;j<8;j++){
   const id=k*71+j*197,t=j*2.39996+.17*rnd(k),r=h*(.18+.17*rnd(id));
   const start=b.clone().lerp(c,j/10),end=v(c.x+Math.cos(t)*r,y+h*(.76+.22*rnd(id+1)),c.z+Math.sin(t)*r);
   rod(start,end,h*.014,h*.005,id);
   for(let l=0;l<38;l++){
    const key=id+l*31,az=l*2.39996,rad=Math.sqrt(rnd(key))*h*(.137+.037*rnd(id));
    const leaf=v(end.x+Math.cos(az)*rad,end.y+(rnd(key+12)-.5)*h*(.22+.064*rnd(id)),end.z+Math.sin(az)*rad);
    const az2=az+1.9*rnd(key+3),len=h*(.038+.042*rnd(key+4));
    const dx=v(Math.cos(az2),.20+.58*(rnd(key+6)-.5),Math.sin(az2)).multiplyScalar(len);
    const dw=v(-Math.sin(az2),.08,Math.cos(az2)).multiplyScalar(len*(.52+.40*rnd(key+7)));
    const base=leaf.clone().sub(dx),tip=leaf.clone().add(dx),fold=leaf.clone().add(v(0,len*.18,0));
    const L=leaf.clone().add(dw),R=leaf.clone().sub(dw),tone=foliage[Math.floor(rnd(key+9)*foliage.length)];
    face(xyz,rgb,tone,base,L,fold,L,tip,fold);
    face(xyz,rgb,tone.clone().multiplyScalar(.82),tip,R,fold,R,base,fold);
   }
  }
 }
 const stems=new T.Mesh(mergeGeometries(wood),meshMat());stems.name='Hillside tree trunks and limbs';root.add(stems);wood.forEach(g=>g.dispose());
 const leavesMat=meshMat();leavesMat.side=T.DoubleSide;
 const leaves=new T.Mesh(geometry(xyz,rgb),leavesMat);leaves.name='Layered woodland canopy';root.add(leaves);
 let tufts=0;
 for(let i=0;i<1450;i++){
  const k=1031+i*29,x=mix(27,61,rnd(k)),z=mix(-17,19,rnd(k+1));
  if(Math.abs(z-laneZ(x))<1.57||x<36&&Math.abs(Math.abs(z)-9)<4.2||rnd(k+2)>.60+.26*Math.sin(x*.7+z*.4))continue;
  const y=height(x,z)-.026;
  for(let j=0;j<5;j++){
   const key=k+j*13,h=.09+.18*rnd(key+2),w=.021+.038*rnd(key+3),t=rnd(key+4)*Math.PI*2;
   const a=v(x+Math.cos(t)*j*.044,y,z+Math.sin(t)*j*.044),e=v(Math.cos(t)*w,0,Math.sin(t)*w);
   face(sprout,sproutColors,grasses[(i+j)%grasses.length],a.clone().sub(e),a.clone().add(e),a.clone().add(v(.06+.03*j,h,-.035)));
  }
  tufts++;
 }
 const meadowMat=meshMat();meadowMat.side=T.DoubleSide;
 const meadow=new T.Mesh(geometry(sprout,sproutColors),meadowMat);meadow.name='Sedge clumps beyond the gate';root.add(meadow);
 const box=new T.Box3().setFromObject(root,true);
 if(box.min.x<24.49||box.max.x>68.01)throw new Error('Sluice outlook escaped the visual-only lot');
 const tri=g=>(g.index?.count??g.attributes.position.count)/3;
 root.userData.outlook={bounds:[box.min.toArray(),box.max.toArray()],trees:hits,blades:tufts*5,
  triangles:root.children.reduce((n,o)=>n+tri(o.geometry),0),visualOnly:true,originalRouteEndX:6.28,originalGateEndX:23.684};
 return root;
}
