import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const signs=[
 {x:-44,z:69.2,name:/range.*land.*gate.*path.*study.*lettering/i,color:'#535b4f'},
 {x:-26,z:69.2,name:/range.*land.*garden.*study.*lettering/i,color:'#526253'},
];
const C=c=>new T.Color(c);
const V=()=>new T.Vector3();
const R=k=>{const q=Math.sin(k*91.37+.58)*43653.91;return q-Math.floor(q);};
export function restoreRangeWayfinding({scene,base,floorY}){
 const donor=[],titles=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  if(/range.*land.*wood.*and.*stone.*pedestrian.*furnishings/i.test(o.parent?.name||o.name))donor.push(o);
  if(signs.some(p=>p.name.test(o.name)))titles.push(o);
 });
 const source=donor.filter(o=>/blueteal/i.test(o.material.name));
 if(source.length!==1||titles.length!==2)throw Error('Range gate source sign boards or names missing');
 const s=source[0],old=s.geometry,ix=old.index,p=old.attributes.position,keep=[],cuts=[0,0];
 for(let j=0;j<(ix?.count??p.count);j+=3){
  const ids=[0,1,2].map(k=>ix?ix.getX(j+k):j+k),pts=ids.map(k=>V().fromBufferAttribute(p,k).applyMatrix4(s.matrixWorld));
  const n=signs.findIndex(q=>pts.every(v=>Math.abs(v.x-q.x)<=1.40&&Math.abs(v.z-q.z)<=.121));
  if(n>=0)cuts[n]++;else keep.push(...ids);
 }
 if(!cuts.every(n=>n===12))throw Error('Range source board faces no longer surveyed');
 s.geometry=old.clone();s.geometry.setIndex(keep);
 const ds=drafter(),root=new T.Group(),marks=[];
 root.name='Original Range wayfinding, two-sided fitted oxbow oak';
 for(const [i,q] of signs.entries()){
  const tx=new T.Matrix4().makeTranslation(q.x,0,q.z),text=titles.find(s=>q.name.test(s.name));
  const look=text?.getWorldPosition(V());
  if(!text||look.distanceTo(new T.Vector3(q.x,1.75,69.33))>.018)throw Error('Original sign wordmark moved');
  const feet=[];
  for(const dx of [-1.018,-.49,0,.49,1.018]){
   const y=floorY(q.x+dx,q.z-.48);
   if(y===null||y<-.13||y>.23)throw Error('Original sign approach missing');
   feet.push([q.x+dx,y,q.z-.48]);
  }
  const oak=C('#746044'),lacquer=C(q.color),bezel=C('#b1976e'),iron=C('#58564d');
  const a=1.384,lo=1.378,hi=2.101;
  const boundary=[[-a,lo+.083],[-a+.087,lo],[a-.096,lo],[a,lo+.082],[a,hi-.103],[a-.110,hi],[-a+.110,hi],[-a,hi-.103]];
  const place=(m,ps,b,f,c)=>ds.add(m,prism(ps,b,f),c,tx,.025);
  const box=(m,w,h,e,x,y,z,c)=>ds.box(m,w,h,e,x,y,z,c,tx);
  place('oak',boundary,-.101,.101,oak);
  const inset=boundary.map(([x,y])=>[x*.929,(lo+hi)*.5+(y-(lo+hi)*.5)*.76]);
  for(const e of [-1,1]){
   place('oak',inset,e<0?-.111:.096,e<0?-.096:.111,lacquer);
   for(const y of [lo+.069,hi-.067])
    box('oak',2.48,.054,.024,0,y,e*.110,oak.clone().lerp(bezel,.45));
   for(const x of [-1.262,1.262]){
    box('oak',.064,.56,.024,x,(lo+hi)*.5,e*.109,oak.clone().lerp(bezel,.45));
    for(const y of [lo+.128,hi-.128]){
     ds.add('iron',new T.CylinderGeometry(.036,.030,.026,8).rotateX(Math.PI*.5).translate(x,y,e*.127),iron,tx);
    }
   }
   for(let j=0;j<3;j++){
    const y=lo+.127+(j+.5)*.143;
    box('oak',2.44,.010,.012,0,y,e*.109,lacquer.clone().multiplyScalar(.75+.17*R(i*143+j*53)));
   }
  }
  // The other face reuses the exact original inscription, turned around
  // its own board. This is not a renamed route label.
  const reverse=new T.Matrix4().makeTranslation(q.x,0,q.z)
   .multiply(new T.Matrix4().makeRotationY(Math.PI))
   .multiply(new T.Matrix4().makeTranslation(-q.x,0,-q.z));
  const other=text.clone(false);
  other.name='Back of '+text.name;
  other.matrixAutoUpdate=false;
  other.matrix.copy(reverse.multiply(text.matrixWorld));
  root.add(other);
  marks.push({x:q.x,z:q.z,title:text.name,originalPostsKept:true,originalFrontKept:true,readsBothSides:true,feet});
 }
 const geometry=ds.attach(root);scene.add(root);
 return {marks,cuts,geometry,visualOnly:true,nativeCollisionChanged:false,centerLineChanged:false};
}
