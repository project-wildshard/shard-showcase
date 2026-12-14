import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),{lerp:L}=T.MathUtils;
const A=(i,j)=>{const q=Math.sin(i*51.961+j*28.773+21.55)*13578.41;return q-Math.floor(q);};
const up=V(0,1,0),unit=new T.BoxGeometry(1,1,1);

function layer(rough,metal,name){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal,side:T.DoubleSide});
 const list=[];
 function add(g,col){
  const p=g.attributes.position,c=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++)c.set(col.toArray(),i*3);
  g.setAttribute('color',new T.BufferAttribute(c,3));
  if(g.attributes.uv)g.deleteAttribute('uv');
  list.push(g.index?g.toNonIndexed():g);
 }
 return {add,mesh:()=>{const g=mergeGeometries(list);if(!g)throw Error('Cannot merge new Range gallery layer');g.computeBoundingSphere();const o=new T.Mesh(g,m);o.name=name;o.castShadow=true;o.receiveShadow=true;return o;}};
}
export function buildRangeTrialObserverGallery(scene,base,nativeFloor){
 const g=base.getObjectByName('HOVER_|_ground_extension_y_-128_to_-248'),course=base.getObjectByName('yard_78x54m_-_open_8m_alley_-_Range_Gate_approach');
 if(!g?.isMesh||!course?.isMesh||typeof nativeFloor!=='function')throw Error('Original Range trial surroundings missing');
 const gGeo=g.geometry,yGeo=course.geometry;scene.updateMatrixWorld(true);
 const bx=new T.Box3().setFromObject(course,true),land=new T.Box3().setFromObject(g,true);
 if(Math.abs(bx.max.x+14)>.07||Math.abs(land.max.x-3)>.07)throw Error('Range east trial footprint changed');
 const free=[],p=V(0,.94,0),down=V(0,-1,0),probe=new T.Raycaster(p,down,0,1.18);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===g||o.isInstancedMesh||o===course)return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.max.x< -6.6||b.min.x>2.2||b.min.z>232||b.max.z<198||b.min.y>.94||b.max.y<-.08)return;
  if(/fold|surface|slope|horizon|ground|meadow/i.test(o.name)&&!/road|path|route/i.test(o.name))return;
  free.push([o,b]);
 });
 function surface(x,z){return nativeFloor(x,z);}
 function clear(x,z,y){
  probe.ray.origin.set(x,.94,z);
  const parts=free.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([m])=>m);
  return !parts.length||!probe.intersectObjects(parts,false).some(h=>h.point.y>y+.032||(/road|route|path|walk/i.test(h.object.name)&&h.point.y>y-.018));
 }
 const x0=-6.02,x1=1.23,z0=204.34,z1=226.7,depth=x1-x0;
 let supports=0,y=.0;
 for(let i=0;i<=14;i++)for(let j=0;j<=25;j++){
  const x=L(x0,x1,i/14),z=L(z0,z1,j/25),h=surface(x,z);
  if(h==null||h<-.095||h>.28||!clear(x,z,h))throw Error('Training gallery support or route offset mismatch '+[x,z,h].map(a=>typeof a==='number'?a.toFixed(2):a));
  y=Math.max(y,h);supports++;
 }
 const stone=layer(.98,0,'Range gallery bearing pads and limestone approach');
 const timber=layer(.9,0,'Range gallery · hand-shaped cedar frames');
 const copper=layer(.61,.31,'Range gallery · patinated roof sheets and braces');
 const palette=[C('#657269'),C('#718177'),C('#6a746c'),C('#677e72'),C('#5d6c66')];
 const wood=C('#76634b'),floor=C('#948a6f'),dark=C('#53625d');
 function box(l,c,x,y,z,w,h,d){l.add(unit.clone().scale(w,h,d).translate(x,y,z),c);}
 function bar(l,c,a,b,w,d){
  const x=V(...a),q=V(...b),v=q.clone().sub(x),r=new T.Quaternion().setFromUnitVectors(up,v.clone().normalize());
  l.add(unit.clone().applyMatrix4(new T.Matrix4().compose(x.lerp(q,.5),r,V(w,v.length(),d))),c);
 }
 const foot=x0+.38, back=x1-.34, ridge=3.10+y,high=5.08+y;
 const arch=(x)=>{const t=(x-foot)/(back-foot);return ridge+(high-ridge)*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.87);};
 const bays=5;
 for(let j=0;j<=bays;j++){
  const z=L(z0+.45,z1-.44,j/bays);
  for(const [i,x] of [foot,back].entries()){
   const ground=surface(x,z);
   box(stone,floor.clone().multiplyScalar(.87+.19*A(j,i)),x,ground+.21,z,.76,.45,.73);
   box(timber,wood.clone().multiplyScalar(.81+.26*A(j,i+7)),x,(ridge+ground+.43)*.5,z,.265,ridge-ground-.43,.28);
   for(const s of [-1,1])if(j>0&&j<bays||j===0&&s>0||j===bays&&s<0)bar(timber,wood,[x,ridge-.92,z],[x,ridge-.13,z+s*.78],.128,.149);
   bar(timber,wood,[x,ridge-.64,z],[x+(i===0?.96:-.96),arch(x+(i===0?.96:-.96))-.2,z],.122,.146);
  }
  for(let i=0;i<22;i++){
   const x=L(foot,back,i/22),r=L(foot,back,(i+1)/22);
   bar(timber,wood,[x,arch(x),z],[r,arch(r),z],.125,.146);
  }
  bar(timber,wood,[foot,ridge+.034,z],[back,ridge+.034,z],.139,.169);
 }
 for(const s of [foot,back])bar(timber,wood,[s,ridge-.08,z0-.04],[s,ridge-.08,z1+.04],.19,.19);
 let panels=0,stonePads=0;
 const NX=16,NZ=43;
 for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){
  const t=i/NX,tt=(i+1)/NX,x=L(x0+.09,x1-.025,t),u=L(x0+.09,x1-.025,tt);
  const a=L(z0+.05,z1-.03,j/NZ),b=L(z0+.05,z1-.03,(j+1)/NZ)+.012;
  const y0=arch(Math.max(foot,Math.min(back,x)))+.12+.011*A(j,7),y1=arch(Math.max(foot,Math.min(back,u)))+.12+.011*A(j,7);
  const n=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([x,y0,a,x,y0,b,u,y1,b,u,y1,a],3)).setIndex([0,1,2,0,2,3]);n.computeVertexNormals();
  copper.add(n,palette[Math.floor(A(i,j)*palette.length)].clone().multiplyScalar(.90+.14*A(j,i+17)));
  panels++;
 }
 for(let i=0;i<=12;i++){
  const x=L(foot,back,i/12),b=arch(x)+.14;
  bar(copper,dark,[x,b,z0+.03],[x,b,z1+.01],.020,.027);
 }
 for(let j=0;j<=32;j++)for(let i=0;i<7;i++){
  const x=x0+.28+(i+.46)*(depth-.54)/7,z=L(z0+.28,z1-.28,j/32);
  const Y=surface(x,z);
  box(stone,floor.clone().multiplyScalar(.87+.17*A(i,j)),x,Y+.035,z,(depth-.60)/7,.092,.613);stonePads++;
 }
 for(let j=0;j<5;j++){
  const z=L(z0+2.1,z1-2.1,j/4);
  const xx=back-.69,ground=surface(xx,z);
  for(const s of [-1,1])box(stone,floor,xx,ground+.22,z+s*.61,.35,.46,.27);
  for(let i=0;i<3;i++)box(timber,wood,xx+(i-1)*.165,ground+.485,z,.144,.085,1.63);
 }
 const n=new T.Group();n.name='Range Trials · open covered observation gallery';
 n.add(stone.mesh(),timber.mesh(),copper.mesh());scene.add(n);
 const toggle=on=>{if(g.geometry!==gGeo||course.geometry!==yGeo)throw Error('Native ground changed');n.visible=!!on;};
 return {root:n,toggle,receipt:{sceneryOnly:true,originalCourseUnchanged:true,galleryLength:+(z1-z0).toFixed(2),originalCourseSetback:+(x0-bx.max.x).toFixed(2),supportedGridSamples:supports,openBays:bays,roofPanels:panels,stonePads,addedColliders:0,drawBatches:3}};
}
