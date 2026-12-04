import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const count=54,bands=18;
const vs=(x,y,z)=>new T.Vector3(x,y,z);
const tau=Math.PI*2;
const outline=i=>{
 const a=tau*(i%count)/count,z=.320+.318*Math.cos(a);
 const x=(.065+.152*Math.sin(Math.PI*(z/.647)*.77))*Math.sin(a);
 return [x,z];
};
function fromOutline(){
 const s=new T.Shape();
 for(let i=0;i<count;i++){const [x,z]=outline(i);s[i?'lineTo':'moveTo'](x,-z);}
 s.closePath();return s;
}
function plate(mat){
 const g=new T.ExtrudeGeometry(fromOutline(),{depth:.025,bevelEnabled:true,bevelThickness:.005,bevelSize:.006,bevelSegments:2,steps:1}).rotateX(-Math.PI*.5);
 const o=new T.Mesh(g,mat);o.castShadow=false;o.receiveShadow=true;return o;
}
const oak=new T.MeshStandardMaterial({name:'Bellows oak boards',color:0x764938,roughness:.84});
const straps=new T.MeshStandardMaterial({name:'Bellows antique hardware',color:0x675046,roughness:.55,metalness:.54});
const brass=new T.MeshStandardMaterial({name:'Bellows seam fasteners',color:0xb48b5c,metalness:.71,roughness:.53});
const leather=new T.MeshStandardMaterial({name:'Folded and stitched leather',color:0xffffdd,roughness:.86,vertexColors:true,side:T.DoubleSide});
function foldSurface(){
 const g=new T.BufferGeometry(),n=(count+1)*(bands+1);const p=new Float32Array(n*3),col=new Float32Array(n*3),idx=[];
 for(let row=0;row<=bands;row++)for(let i=0;i<=count;i++){
  const n=row*(count+1)+i,k=n*3,phase=row/bands,crease=(1-Math.cos(phase*tau*4))*.5;
  const f=.898+.147*Math.sin(i/tau+row*.14)-.22*crease;
  const gold=row===1||row===bands-1;
  col[k]=(gold?.200:.108)*f;col[k+1]=(gold?.111:.058)*f;col[k+2]=(gold?.048:.031)*f;
  if(row&&i){const u=n-count-2;idx.push(u,u+1,n-1,u+1,n,n-1);}
 }
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(idx);
 const o=new T.Mesh(g,leather);o.receiveShadow=true;o.frustumCulled=false;return o;
}
function attach(group,m,g){const o=new T.Mesh(g,m);o.receiveShadow=true;group.add(o);return o;}
function tube(group,points,r){
 return attach(group,straps,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>vs(...p))),23,r,9,false));
}
function stitch(upper){
 const shapes=[];
 for(let i=0;i<count;i+=2){
  const [x,z]=outline(i);const [x2,z2]=outline(i+1);
  shapes.push(new T.CapsuleGeometry(.0032,Math.min(.017,Math.hypot(x-x2,z-z2)*.53),2,5)
   .rotateX(Math.PI*.5)
   .rotateY(Math.atan2(x2-x,z2-z))
   .translate(x*.953,.034,z*.985+.005));
 }
 const mesh=attach(upper,brass,mergeGeometries(shapes));shapes.forEach(g=>g.dispose());return mesh;
}
export function pumpAtHearth({glow,heatMaterial}){
 // Counter is fixed. The bellows reads from the oblique approach and stays on an
 // internal rack, with its hinged nose connected to the back of the coal tray.
 const root=new T.Group(),hinge=new T.Group(),point=[.789,1.192,-1.447];
 root.name='Hearth bellows, internal visual prop';root.position.set(...point);
 const upper=plate(oak),lower=plate(oak),folds=foldSurface();
 hinge.position.y=.038;hinge.add(upper);root.add(hinge,lower,folds);
 stitch(hinge);
 tube(hinge,[[0,.043,.46],[.008,.062,.55],[.011,.082,.62],[.016,.107,.69]],.017);
 attach(hinge,oak,new T.CapsuleGeometry(.028,.096,4,8).rotateX(Math.PI*.5).rotateY(-.11).translate(.015,.108,.670));
 for(const z of [.20,.55]){
  attach(root,straps,new T.BoxGeometry(.304,.032,.047).translate(.042,-.029,z));
  tube(root,[[.225,-.01,z],[.184,-.092,z],[.152,-.115,z],[.091,-.13,z]],.011);
 }
 tube(root,[[0,.033,.025],[0,.036,-.065],[-.010,.076,-.144],[-.072,.124,-.197],[-.155,.157,-.207]],.027);
 for(const z of [-.049,.004])
  attach(root,brass,new T.CylinderGeometry(.041,.039,.023,12).rotateX(Math.PI*.5).translate(0,.034,z));
 const period=2.65;const work={minY:Infinity,maxY:-Infinity,minZ:Infinity,maxZ:-Infinity,minX:Infinity,maxX:-Infinity};
 let min=1,max=0;
 const move=t=>{
  const a=((t/period)%1+1)%1;
  const stroke=a<.62?T.MathUtils.smoothstep(a,0,.62):1-T.MathUtils.smoothstep(a,.62,1);
  const pitch=.054+.218*stroke;
  const pulse=.5+.5*Math.cos(tau*(a-.82)),light=1.05+.37*pulse;
  hinge.rotation.x=-pitch;
  const attr=folds.geometry.attributes.position;
  for(let row=0;row<=bands;row++)for(let i=0;i<=count;i++){
   const v=row/bands,crease=(1-Math.cos(v*tau*4))*.5,[x,z]=outline(i);
   const radial=.978+crease*.093*(.22+.78*stroke);
   const y=v*(.034+Math.sin(pitch)*z)+.021;
   attr.setXYZ(row*(count+1)+i,x*radial,y,T.MathUtils.lerp(z,z*Math.cos(pitch),v));
  }
  attr.needsUpdate=true;folds.geometry.computeVertexNormals();folds.geometry.computeBoundingBox();
  glow.intensity=light;
  heatMaterial.emissiveIntensity=.54+.23*pulse;
  return pitch;
 };
 // Validate the swept envelope over the full cycle, not just the open or shut frame.
 for(let i=0;i<32;i++){
  const a=move(i/32*period);root.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(root,true);
  work.minX=Math.min(work.minX,b.min.x);work.maxX=Math.max(work.maxX,b.max.x);
  work.minY=Math.min(work.minY,b.min.y);work.maxY=Math.max(work.maxY,b.max.y);
  work.minZ=Math.min(work.minZ,b.min.z);work.maxZ=Math.max(work.maxZ,b.max.z);
  min=Math.min(min,a);max=Math.max(max,a);
 }
 if(work.minX<.52||work.maxX>1.10||work.minY<1.05||work.maxY>1.57||work.minZ<-1.73||work.maxZ>-.69)throw Error('Hearth bellows left its internal rack: '+JSON.stringify(work));
 move(.52);
 return {root,move,proof:{period,poses:32,swept:work,angleSpan:[min,max]}};
}
