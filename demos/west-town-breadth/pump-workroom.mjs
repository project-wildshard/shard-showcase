import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const V=(...v)=>new T.Vector3(...v),C=s=>new T.Color(s);
const {lerp:L,smoothstep:S}=T.MathUtils;
const R=i=>{const u=Math.sin(i*39.521+72.13)*42915.72;return u-Math.floor(u);};
const shade=(a,b,i)=>C(a).lerp(C(b),R(i));
export const roomBounds={minX:-50.6,maxX:-41.96,minZ:22.78,maxZ:30.04};
export const doorway={x:-42.04,z:25.92,span:1.96,sill:.224,spring:2.35,rise:.73};
const axis=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(doorway.x,0,doorway.z);
const cutVolume=new T.Box3(V(-43.34,.22,24.94),V(-41.67,3.2,26.90));
const paint=`
{
 vec3 whP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
 float whArc=(whP.z-25.92)/.98;
 float whRim=2.35+.73*sqrt(max(0.,1.-whArc*whArc));
 if(whP.x>-43.34&&whP.x<-41.67&&abs(whArc)<1.0&&whP.y>.224&&whP.y<whRim)discard;
}
`;
function openPortal(scene){
 const box=new T.Box3(),materials=new Set(),names=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(box.max.y<.26||!box.intersectsBox(cutVolume))return;
  materials.add(o.material);names.push(o.name);
 });
 if(!names.length)throw Error('Could not find the Pump House east wall');
 for(const m of materials){
  const prev=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=(s,r)=>{
   prev.call(m,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',paint+'\n#include <alphatest_fragment>');
  };
  m.customProgramCacheKey=()=>key+'|watercourt-pump-workroom-door-v1';m.needsUpdate=true;
 }
 return {meshSlots:names.length,materialCount:materials.size,frame:doorway};
}
const rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]];
function walkShell(d){
 const {minX:a,maxX:b,minZ:c,maxZ:e}=roomBounds,top=4.46,y=.228,w=b-a,zl=e-c;
 const oak=C('#5b4637'),dark=C('#4e4136'),wall=C('#a19778'),beam=C('#68503c');
 // The room is a full return/shell, not a picture mounted behind a cutout.
 d.box('limestone',w,.15,zl,(a+b)*.5,y-.07,(c+e)*.5,C('#79735f'));
 for(let i=0,n=14;i<n;i++) for(let j=0,m=17;j<m;j++){
  const x=L(a,b,i/n),X=L(a,b,(i+.982)/n),z=L(c,e,j/m),Z=L(c,e,(j+.963)/m);
  const q=[x,y+.003,z,X,y+.003,z,x,y+.003,Z,X,y+.003,Z];
  d.add('limestone',surf(q,[0,2,1,1,2,3]),shade('#807461','#9b8f75',i*81+j*13),null,.023,850+i*j);
 }
 for(const z of [c,e]){
  d.box('plaster',w,top,.21,(a+b)*.5,top*.5,z,wall);
  d.box('oak',w,.182,.27,(a+b)*.5,3.52,z,oak);
  d.box('limestone',w,.74,.24,(a+b)*.5,.58,z,C('#756e5e'));
  for(let i=0;i<15;i++){
   const lo=L(a+.13,b-.13,i/15),hi=L(a+.13,b-.13,(i+.947)/15);
   d.box('limestone',hi-lo,.24,.08,(lo+hi)*.5,.347,z+(z===c?.145:-.145),shade('#6e6254','#9d8e71',i+z));
  }
 }
 d.box('plaster',.28,top,zl,a,top*.5,(c+e)*.5,C('#9e8b6e'));
 d.box('oak',w,.15,zl,(a+b)*.5,top,(c+e)*.5,dark);
 for(let i=0;i<9;i++){
  const x=L(a+.35,b-.28,i/8);
  d.bar('oak',[x,4.14,c],[x,4.14,e],.23,.252,beam);
  if(i%2===0)for(const z of [c+.12,e-.12]){
   d.bar('oak',[x,3.47,z],[x,4.117,z+(z<26?.74:-.74)],.127,.122,beam);
  }
 }
 const cx=doorway.x,sz=doorway.z,ou=doorway.span*.5;
 // Fill the chamber returns up to the aperture. The arch provides a true
 // visual threshold through the native masonry.
 for(const [a0,a1] of [[c,sz-ou],[sz+ou,e]])
  d.box('plaster',.20,4.17,a1-a0,cx-.18,2.26,(a1+a0)*.5,wall);
 d.box('plaster',.20,1.37,1.99,cx-.18,3.79,sz,wall);
 const cp=(a,r=.98)=>[Math.cos(a)*r,2.35+Math.sin(a)*(.73+r-.98)];
 for(let i=0;i<21;i++){
  const a=L(0,Math.PI,(i+.034)/21),b=L(0,Math.PI,(i+.969)/21);
  d.add('limestone',prism([cp(a),cp(b),cp(b,1.15),cp(a,1.15)],-.44,.052),
   shade('#897758','#beb090',331+i),axis,.026,i);
 }
 for(const side of [-1,1])for(let j=0;j<6;j++){
  const x=side*1.068,y=.225+.35*j;
  d.add('limestone',prism(rect(x-.096,y+.004,x+.10,y+.341),-.47,.05),
   shade('#887b64','#b2a387',801+j+side*4),axis,.021,812+j);
 }
 d.box('limestone',.57,.052,1.98,cx-.14,.23,sz,C('#97856a'));
 return {floor:y,ceiling:top,openDoorway:true};
}
function machinery(root){
 const frame=drafter(), rotating=drafter(),seal=C('#583e30'),iron=C('#443f34'),brass=C('#a98454');
 const x=-47.68,z=26.82;
 frame.box('limestone',2.21,.607,2.65,x,.57,z,C('#81765e'));
 frame.box('iron',1.89,.207,2.41,x,.965,z,C('#605646'));
 for(const side of [-1,1]){
  const c=z+side*.51;
  frame.add('iron',new T.CylinderGeometry(.36,.42,1.55,18).translate(x+.22,1.64,c),C('#59736a'),null,.055,581+side);
  frame.add('iron',new T.CylinderGeometry(.414,.418,.19,18).translate(x+.22,2.42,c),brass,null,.027,561+side);
  for(const y of [1.09,1.68,2.14])
   frame.add('iron',new T.TorusGeometry(.392,.027,6,18).rotateX(Math.PI*.5).translate(x+.22,y,c),iron,null,.021,614+side);
  const pipe=new T.CatmullRomCurve3([V(x+.22,2.52,c),V(x+.24,3.16,c),V(x+.55,3.39,c),V(x+1.46,3.41,c),V(x+2.29,3.42,c)]);
  frame.add('iron',new T.TubeGeometry(pipe,26,.094,11,false),shade('#8a6748','#9f7863',239+side),null,.022,381+side);
 }
 const wheel=new T.Group();wheel.name='Turning cast-bronze pump flywheel';wheel.position.set(x+1.05,1.60,z);
 rotating.add('iron',new T.TorusGeometry(.775,.093,10,36).rotateY(Math.PI/2),brass,null,.035,211);
 rotating.add('iron',new T.CylinderGeometry(.158,.20,.46,12).rotateZ(Math.PI*.5),iron,null,.03,219);
 for(let i=0;i<8;i++){
  const a=i*Math.PI*.25,Y=Math.sin(a),Z=Math.cos(a);
  rotating.bar('iron',[.009,Y*.13,Z*.13],[.009,Y*.73,Z*.73],.065,.082,seal);
 }
 for(let i=0;i<34;i++){
  const a=i*Math.PI*2/34;
  const m=new T.Matrix4().makeRotationX(a).setPosition(.003,Math.cos(a)*.865,Math.sin(a)*.865);
  rotating.box('iron',.12,.089,.065,0,0,0,i%5===0?brass:iron,m);
 }
 frame.bar('iron',[x+.76,1.60,z],[x+1.95,1.60,z],.17,.136,iron);
 // A working-station plinth and elbow pipe provide the close-range visual.
 frame.box('limestone',.633,.812,.863,-45.41,.648,28.64,C('#82745c'));
 frame.add('iron',new T.CylinderGeometry(.207,.227,.12,14).rotateZ(Math.PI*.5).translate(-45.13,1.18,28.64),brass,null,.032,638);
 const dial=new T.Group();dial.position.set(-45.04,1.43,28.64);dial.name='Pump room throttle needle';
 const dd=drafter();dd.bar('oak',[0,0,0],[.003,.236,.021],.043,.05,seal);dd.attach(dial);root.add(dial);
 const line=new T.CatmullRomCurve3([V(-45.61,.93,28.66),V(-45.61,1.92,28.66),V(-45.27,2.21,28.66),V(-42.76,2.22,28.66)]);
 frame.add('iron',new T.TubeGeometry(line,17,.057,11,false),brass,null,.023,638);
 frame.attach(root);rotating.attach(wheel);root.add(wheel);
 return {wheel,dial};
}
function details(root){
 const d=drafter(),wood=C('#6c543f'),aged=C('#8e7f63'),metal=C('#645742');
 // These assets tell what the room is for when seen at bench distance.
 for(const [x,z,dir] of [[-48.18,23.25,1],[-45.53,23.25,1],[-47.68,29.60,-1]]){
  d.box('oak',2.32,.142,.66,x,1.036,z,wood);
  for(const f of [-1,1])for(const s of [-1,1])
    d.box('oak',.14,.83,.13,x+.94*f,.588,z+.27*s,C('#695440'));
  d.bar('oak',[x-.98,.46,z-dir*.24],[x+.96,.46,z-dir*.24],.09,.10,wood);
  for(let j=0;j<3;j++){
   const u=x-.52+j*.46;const h=.18+.20*R(j+x);
   d.add('limestone',new T.LatheGeometry([V(.075,0),V(.14,.03),V(.157,h*.52),V(.106,h*.94),V(.132,h)].map(v=>new T.Vector2(v.x,v.y)),15)
     .translate(u,1.13,z-dir*.12),shade('#877055','#9b8e68',j*331+x),null,.04,198+j);
  }
  d.add('iron',new T.TorusGeometry(.136,.024,6,16).rotateX(Math.PI*.5).translate(x+.62,1.14,z+.10),metal,null,.025,61);
  d.bar('iron',[x+.49,1.14,z+.14],[x+.90,1.17,z-.028],.053,.079,metal);
  d.box('oak',2.06,.088,.28,x,2.06,z-dir*.13,wood);
  for(let j=0;j<5;j++){
   const a=x+(j-2)*.36;
   d.box('limestone',.129,.185,.14,a,2.20,z-dir*.08,shade('#756e59','#ad986d',j*13+x));
   d.bar('iron',[a,1.78,z-dir*.11],[a+.041,1.49+R(j)*.13,z-dir*.12],.028,.031,metal);
  }
 }
 const glow=C('#ffc990');
 for(const [x,y,z,h] of [[-45.29,3.60,26.48,28],[-48.70,3.36,24.28,21],[-46.71,3.36,29.21,12]]){
  d.bar('iron',[x,y+.44,z],[x,y+.12,z],.027,.029,metal);
  d.add('iron',new T.CylinderGeometry(.174,.107,.11,10).translate(x,y+.075,z),aged,null,.028,227);
  const lamp=new T.Mesh(new T.SphereGeometry(.105,10,8),new T.MeshBasicMaterial({color:glow,toneMapped:false}));
  lamp.name='Workroom warm lamp glass';lamp.scale.y=1.32;lamp.position.set(x,y-.065,z);root.add(lamp);
  const light=new T.PointLight(glow,h,11,2);light.position.set(x,y-.10,z);root.add(light);
 }
 d.attach(root);
}
export function buildPumpWorkroom({scene}){
 const mask=openPortal(scene),root=new T.Group();root.name='Watercourt pump house: enterable machinery room';
 scene.add(root);
 const shell=drafter(),room=walkShell(shell);shell.attach(root);
 const mech=machinery(root);details(root);
 let rate=1,clock=0,last=0;
 const tick=t=>{clock+=(Math.max(0,t-last))*rate;last=t;mech.wheel.rotation.x=clock*1.55;};
 const throttle=(open)=>{rate=open?1:.15;mech.dial.rotation.x=open?-.16:.55;};
 return {tick,throttle,receipt:{mask,room,bounds:roomBounds,props:'working pump, brass transmission, pressure branch, stocked shelves',nativeCollisionChanged:false}};
}
