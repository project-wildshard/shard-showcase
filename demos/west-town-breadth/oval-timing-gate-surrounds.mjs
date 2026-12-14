import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const bronze=C('#a18763'),oxide=C('#648272'),turned=C('#bb9968'),iron=C('#7b7060'),lime=C('#aea08a');
const R=(x,y)=>{const a=Math.sin(x*71.853+y*93.639+4.1)*41819.23;return a-Math.floor(a);};
const box=new T.BoxGeometry(1,1,1);
function append(output,geometry,paint){
 const g=geometry.index?geometry.toNonIndexed():geometry,n=g.attributes.position.count,rgb=new Float32Array(n*3);
 g.deleteAttribute('uv');
 for(let i=0;i<n;i++)rgb.set(paint.toArray(),3*i);
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));output.push(g);
}
function shaped(output,painter,lower,upper,st=0){
 const p=[],v=[];
 for(let i=0;i<4;i++)for(let j=0;j<=3;j++){
  const a=i/3,b=j/3;p.push(...lower(a,b).toArray(),...upper(a,b).toArray());
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const a=2*(i*4+j),b=a+8,c=a+10,d=a+2;
  v.push(a,b,c,a,c,d,a+1,c+1,b+1,a+1,d+1,c+1);
 }
 for(let i=0;i<3;i++)for(const j of [0,3]){
  const a=2*(i*4+j),b=a+8;
  v.push(a,b,b+1,a,b+1,a+1);
 }
 for(let j=0;j<3;j++)for(const i of [0,3]){
  const a=2*(i*4+j),b=a+2;
  v.push(a,a+1,b+1,a,b+1,b);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(v);
 g.computeVertexNormals();append(output,g,painter.clone().multiplyScalar(1+st));
}
export function buildOvalTimingGateSurrounds(scene,base){
 const parents=[],signed=[],course=base.getObjectByName('479m_oval_actual_geometry');
 if(!course?.isMesh)throw Error('Missing signed oval surface');
 const roadGeometry=course.geometry,r=new T.Raycaster(V(),V(0,-1,0),0,3);
 const signedFloor=(x,z)=>{
  r.ray.origin.set(x,2,z);return r.intersectObject(course,false)[0]?.point.y??null;
 };
 base.traverse(o=>{
  if(o.isMesh&&o.name==='One_unsupported_course_loop'&&o.material.name==='Anodized turquoise shell')parents.push(o);
  if(o.isMesh&&o.name.startsWith('One_unsupported_course_loop'))signed.push([o,o.geometry,o.material]);
 });
 if(parents.length!==8||signed.length!==32)throw Error('Need all eight original timing loops and their untouched guide lights');
 const group=new T.Group();group.name='Riding oval · bronze timing arch surrounds around original cues';
 const plates=[],posts=[],masonry=[],anchors=[];let panels=0;
 for(const [k,ring] of parents.entries()){
  const bounds=new T.Box3().setFromObject(ring,true),center=bounds.getCenter(V()),s=bounds.getSize(V());
  if(Math.abs(s.y-3.124)>.01||Math.min(s.x,s.z)>.245)throw Error('Original ring shape changed');
  const facing=s.x<s.z,front=facing?V(1):V(0,0,1),side=facing?V(0,0,1):V(1),up=V(0,1,0);
  const C0=signedFloor(center.x,center.z);
  const world=(x,y,z)=>center.clone().addScaledVector(front,x).addScaledVector(up,y).addScaledVector(side,z);
  const point=(a,r,dep)=>world(dep,Math.sin(a)*r,Math.cos(a)*r);
  function dimensioned(output,tone,x,y,z,w,h,d){
   const g=box.clone();
   if(facing)g.scale(w,h,d);else g.scale(d,h,w);
   g.translate(...world(x,y,z).toArray());append(output,g,tone);
  }
  const lip0=1.518,outer=1.646,cut=-Math.PI*.26,arc=Math.PI*1.52;
  for(let i=0;i<37;i++){
   const a0=cut+i*arc/37,a1=cut+(i+.994)*arc/37;
   const rust=bronze.clone().lerp(oxide,.22+.26*R(k,i)).lerp(turned,i%9<2?.37:.10);
   const shell=(t,u,d)=>{
    const a=T.MathUtils.lerp(a0,a1,t);
    const r=T.MathUtils.lerp(lip0,outer+.010*Math.sin(Math.PI*t),u);
    return point(a,r,d*(.177+.016*Math.sin(Math.PI*u)+.005*R(k,i)));
   };
   shaped(plates,rust,(t,u)=>shell(t,u,-1),(t,u)=>shell(t,u,1),.16*R(k+4,i)-.06);
   panels++;
   if(i%6===4){
    for(const x of [-.199,.199]){
     const middle=(a0+a1)/2;
     const q=point(middle,1.592,x);
     const peg=new T.SphereGeometry(.027,8,6).scale(facing?.32:1,.85,facing?1:.32).translate(...q.toArray());
     append(posts,peg,turned.clone().lerp(iron,.32*R(i,k)));
    }
   }
  }
  // The footings are square in plan, but the sides converge to fit the
  // thickness of the curved cast. Existing cue radius is not reduced.
  for(const dir of [-1,1]){
   const footSide=dir*1.19,foot=world(0,0,footSide),h=signedFloor(foot.x,foot.z);
   if(!Number.isFinite(C0)||!Number.isFinite(h)||h<-.10||h>.18)throw Error('Timing surround pedestal lost signed floor');
   const y=h-center.y;
   for(let z=0;z<3;z++)dimensioned(masonry,lime.clone().multiplyScalar(.83+.11*z),0,y+.054+z*.101,footSide,
    .52-z*.086,.103,.58-z*.077);
   const p=(t,u,sign)=>{
    const z=footSide+dir*(.02+.069*t+t*t*.15)+(u-.5)*(.34-.149*t);
    return world(sign*(.19-.03*t),y+.19+t*.53,z);
   };
   shaped(posts,iron.clone().lerp(oxide,.31), (t,u)=>p(t,u,-1),(t,u)=>p(t,u,1));
   anchors.push([+foot.x.toFixed(2),+h.toFixed(3),+foot.z.toFixed(2)]);
  }
 }
 for(const [name,batch,metalness] of [['Wrapped bronze plates',plates,.26],['Spliced iron feet and rivets',posts,.26],['Signed ashlar footings',masonry,.06]]){
  const g=mergeGeometries(batch);if(!g)throw Error('Failed to bake timing gate surround');
  const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.71,metalness,side:T.DoubleSide}));
  o.name=name;group.add(o);o.castShadow=true;o.receiveShadow=true;
 }
 scene.add(group);
 return {root:group,toggle(on){
  if(course.geometry!==roadGeometry||signed.some(([o,x,m])=>o.geometry!==x||o.material!==m))throw Error('Original ring guide, material or mesh changed');
  group.visible=!!on;
 },receipt:{originalCueMeshesRetained:signed.length,newBronzeGateSurrounds:parents.length,modelledCurvedPlates:panels,
  exactNativeSupports:anchors,existingCueOpenDiameterUnchanged:true,addedColliders:0,newBatches:3}};
}
