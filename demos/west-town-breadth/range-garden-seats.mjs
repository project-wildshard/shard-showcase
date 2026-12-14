import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),R=(a,b)=>{const n=Math.sin(a*89.127+b*67.972+8.512)*41685.211;return n-Math.floor(n);};
function collector(name,rough,metal=0){
 const P=[],N=[],K=[];
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal});
 function add(source,color){
  const g=source.index?source.toNonIndexed():source,p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){
   P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));K.push(color.r,color.g,color.b);
  }
 }
 function mesh(){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3)).setAttribute('color',new T.Float32BufferAttribute(K,3));g.computeBoundingSphere();
  const m=new T.Mesh(g,mat);m.name=name;m.castShadow=true;m.receiveShadow=true;return m;
 }
 return {add,mesh,mat};
}
function timber(x,y,z,w,h,d,j){
 const b=.020;const s=new T.Shape();
 const corners=[[-w/2+b,-d/2],[w/2-b,-d/2],[w/2,-d/2+b],[w/2,d/2-b],[w/2-b,d/2],[-w/2+b,d/2],[-w/2,d/2-b],[-w/2,-d/2+b]];
 s.moveTo(...corners[0]);for(const q of corners.slice(1))s.lineTo(...q);s.closePath();
 const g=new T.ExtrudeGeometry(s,{steps:1,depth:h,bevelEnabled:true,bevelSize:.007,bevelThickness:.006,bevelSegments:1});
 g.rotateX(-Math.PI/2);g.translate(x,y,z);return g;
}
function bracket(x,y,z,s){
 const list=[];
 for(let k=0;k<=14;k++){
  const u=k/14;
  list.push(V(x+s*(.175*u+.036*Math.sin(u*Math.PI)),y+.33*u,z+.014*Math.sin(u*Math.PI*2)));
 }
 return new T.TubeGeometry(new T.CatmullRomCurve3(list),16,.019,7);
}
export function buildRangeGardenSeats(scene,base){
 const prefix='five_sculpted_shade_trees_and_seat_blocks';
 const stone=base.getObjectByName(prefix+'_4'),wood=base.getObjectByName(prefix+'_5');
 if(!stone?.isMesh||!wood?.isMesh||!wood.visible||!stone.visible||[stone,wood].some(o=>o.geometry.attributes.position.count!==96||o.geometry.index?.count!==144))throw Error('Four existing seat donor boxes required');
 scene.updateMatrixWorld(true);
 const refs=[stone,wood].map(o=>[o.geometry,o.visible]);
 const data=[];
 for(let i=0;i<4;i++){
  const p=stone.geometry.attributes.position,q=wood.geometry.attributes.position;
  const a=new T.Box3(),b=new T.Box3();
  for(let k=0;k<24;k++){
   a.expandByPoint(V().fromBufferAttribute(p,i*24+k).applyMatrix4(stone.matrixWorld));
   b.expandByPoint(V().fromBufferAttribute(q,i*24+k).applyMatrix4(wood.matrixWorld));
  }
  const ct=b.getCenter(V()),w=b.max.x-b.min.x,d=b.max.z-b.min.z,h=b.max.y-a.min.y;
  if(w<1.78||w>1.84||d<.44||d>.49||h<.62||h>.66||Math.abs(ct.z-(a.min.z+a.max.z)*.5)>.015)throw Error('Range seat donor envelope mismatch');
  data.push([ct.x,a.min.y,ct.z,b.max.y,w,d]);
 }
 const oak=collector('Range seats · carved cedar slats and endgrain',.79);
 const shale=collector('Range seats · hand-dressed limestone feet',.92);
 const iron=collector('Range seats · bent wrought iron brackets',.58,.45);
 oak.mat.customProgramCacheKey=()=> 'range-seat-timber-v1';
 oak.mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 timberWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\ntimberWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=`varying vec3 timberWorld;
float seatH(vec2 p){p=fract(p*vec2(.1031,.1166));p+=dot(p,p.yx+31.73);return fract((p.x+p.y)*p.x);}
float seatN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(seatH(i),seatH(i+vec2(1.,0.)),f.x),mix(seatH(i+vec2(0.,1.)),seatH(i+vec2(1.)),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec2 wp=vec2(timberWorld.x,timberWorld.z+.82*timberWorld.y);
float board=seatN(wp*vec2(2.2,62.)+vec2(0.,.42*seatN(wp*7.)));
float lod=max(length(dFdx(wp)),length(dFdy(wp)));
diffuseColor.rgb*=.88+.20*seatN(wp*vec2(5.,27.))+.23*(board-.5)*(1.-smoothstep(.009,.045,lod));
`);
 };
 for(const [i,[x,y,z,top,w,d]] of data.entries()){
  for(const s of [-1,1]){
   const bx=x+s*.643;
   const baseP=new T.CylinderGeometry(.207,.235,.105,7,1).scale(1.11,1,.97).rotateY(.28+s*.05).translate(bx,y+.038,z);
   const leg=new T.CylinderGeometry(.154,.177,.40,7,1).scale(1.06,1,.93).rotateY(.36+s*.08).translate(bx,y+.291,z);
   const collar=new T.CylinderGeometry(.193,.179,.066,8,1).scale(1.05,1,1).rotateY(.23).translate(bx,y+.481,z);
   for(const [k,p] of [baseP,leg,collar].entries())shale.add(p,C('#a09478').multiplyScalar(.79+.25*R(i*2+s,k)));
   iron.add(bracket(bx-s*.14,y+.20,z+.031,-s),C('#5a5247'));
   for(const v of [-1,1])iron.add(new T.CylinderGeometry(.022,.025,.012,8).translate(bx,top-.003,z+v*.126),C('#776b52'));
  }
  for(let j=0;j<3;j++){
   const zz=z+(j-1)*d*.329;
   oak.add(timber(x+(R(i,j)-.5)*.028,top-.118,zz,w-.065-R(i,j)*.039,.112,d*.289,j),C('#967957').multiplyScalar(.78+.26*R(i,j+11)));
  }
 }
 const root=new T.Group();root.name='Range garden · four original seating footprints finished in stone and cedar';
 for(const q of [oak,shale,iron])root.add(q.mesh());scene.add(root);
 const toggle=on=>{for(const [i,o] of [stone,wood].entries()){if(o.geometry!==refs[i][0])throw Error('Original Range seat geometry changed');o.visible=on?false:refs[i][1];}root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalSeatGeometryUnchanged:true,originalFootprints:4,originalSeatTopPreserved:true,hewnStoneFeet:8,cedarSlats:12,ironStraps:8,drawBatches:3,addedColliders:0}};
}
