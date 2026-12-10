import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c);
const rnd=k=>{const n=Math.sin(k*92.83+4.23)*38287.33;return n-Math.floor(n);};
const X=-36,Z=-60,LOW=5.36,HALF=6,M=new T.Matrix4().makeTranslation(X,0,Z);

export function fitStableCanopy({scene,base,floorY}){
 const sourceNames=/^(stable_gate_canopy(?:_?\d+)?|gate_ridge|gate_canopy_fascia(?:_?\d+)?|new_gate_bressumer|stable_gate_sign_(?:board|inset)|stable_gate_clear_lettering|gate_return_plaque|town_return_lettering)$/i;
 const removed=[],feet=[],head=[];
 base.traverse(o=>{
  if(!o.isMesh||!sourceNames.test(o.name.replace(/[. ]/g,'_')))return;
  const b=new T.Box3().setFromObject(o);
  if(b.min.x<X-7.8||b.max.x>X+7.8||b.min.z<Z-1.25||b.max.z>Z+1.25||b.min.y<LOW-.004||b.max.y>7.62)return;
  removed.push({mesh:o,min:b.min.toArray(),max:b.max.toArray()});
 });
 if(removed.length!==13||!removed.some(o=>o.mesh.name.includes('bressumer')))throw Error('Stable canopy source signature changed: '+removed.map(o=>o.mesh.name));
 for(const x of [-2.7,-1.35,0,1.35,2.7])for(const z of [-2.4,-1.2,0,1.2,2.4]){
  const h=floorY(X+x,Z+z);if(h===null||h<-.12||h>.27)throw Error('Stable mouth grade changed');
  feet.push([X+x,h,Z+z]);
 }
 const d=drafter(),root=new T.Group();
 root.name='Stable Gate weather canopy, sawn oak and lapped green slate';
 const oak=C('#65452f'),edge=C('#84624a'),shadow=C('#4a352b'),metal=C('#5a5444'),slate=C('#566659');
 let minimumNewSpan=Infinity,slates=0;
 const add=(m,g,p,s=.045)=>{
  g.computeBoundingBox();
  const b=g.boundingBox;
  if(b.min.x<HALF&&b.max.x>-HALF){minimumNewSpan=Math.min(minimumNewSpan,b.min.y);if(b.min.y<LOW-1e-5)throw Error('Stable canopy lowers source clearance');}
  d.add(m,g,p,M,s);
 };
 const oval=(m,x,y,z,a,b,depth,tone)=>{
  const g=new T.CylinderGeometry(1,1,depth,14).rotateX(Math.PI/2).scale(a,b,1).translate(x,y,z);
  add(m,g,tone);
 };
 const board=(mode,points,a,b,col)=>add(mode,prism(points,Math.min(a,b),Math.max(a,b)),col);
 const bar=(mode,a,b,w,h,tone)=>{
  const p=V(...a),q=V(...b),v=q.clone().sub(p),mid=p.clone().add(q).multiplyScalar(.5);
  const g=new T.BoxGeometry(w,v.length(),h).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize())).translate(...mid.toArray());
  add(mode,g,tone);
 };
 // A cambered oak tie carries the roof. Its shallow arch rises clear of the road throat.
 const under=x=>5.62+.48*(1-(x/7.33)**2);
 const poly=Array.from({length:25},(_,i)=>{const x=-7.33+i*(14.66/24);return [x,under(x)];});
 board('oak',[...poly,[7.33,6.53],[-7.33,6.53]],-.66,.66,oak);
 for(const side of [-1,1]){
  board('oak',[...poly.map(([x,y])=>[x,y+.02]),...poly.toReversed().map(([x,y])=>[x,y+.115])],side*.645,side*.755,edge);
  for(const x of [-6.97,-6.43,6.43,6.97])for(const y of [6.17,6.38])oval('iron',x,y,side*.687,.046,.046,.065,metal);
 }
 // Real overhang and taper: rafters die back towards the two hipped ends.
 const roofY=t=>8.02-1.19*t-.054*t*t;
 const roofX=t=>6.27+1.53*t;
 const roof=(s,x,t,lift=0)=>[x,roofY(t)+lift,s*1.69*t];
 const tile=(p,s,tone)=>{
  const g=new T.BufferGeometry().setFromPoints(p.map(v=>V(...v)));
  g.setIndex(s>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]);g.computeVertexNormals();
  add('tile',g,tone,.035);
 };
 for(const s of [-1,1]){
  const yr=roofY(1);
  bar('oak',[-7.78,yr-.085,s*1.62],[7.78,yr-.085,s*1.62],.19,.19,shadow);
  for(let i=0;i<19;i++){
   const u=-7.45+i*14.90/18;
   bar('oak',[u*.91,7.35,s*.77],[u,yr-.09,s*1.64],.14,.14,rnd(i+18)>.5?oak:edge);
  }
  tile([roof(s,-roofX(0),0,-.011),roof(s,roofX(0),0,-.011),roof(s,roofX(1),1,-.011),roof(s,-roofX(1),1,-.011)],s,shadow);
  for(let row=0;row<6;row++){
   const a=row/6,b=Math.min(1.014,(row+1.32)/6),n=row%2?38:37;
   for(let j=0;j<n;j++){
    const lo=(j/n)*2-1,hi=((j+1)/n)*2-1,l=.007,r=.006;
    tile([roof(s,lo*roofX(a)+l,a,.039),roof(s,hi*roofX(a)-r,a,.039),roof(s,hi*roofX(b)-r,b,.062),roof(s,lo*roofX(b)+l,b,.062)],s,slate.clone().multiplyScalar(.82+.33*rnd(j+row*63+s*12)));slates++;
   }
  }
 }
 for(const s of [-1,1]){
  // Chamfered raised end cover and closing cheek, not a second flat arch.
  const g=new T.BufferGeometry().setFromPoints([V(s*6.27,8.039,0),V(s*7.83,6.75,1.71),V(s*7.83,6.75,-1.71)]);
  g.setIndex(s>0?[0,1,2]:[0,2,1]);g.computeVertexNormals();add('tile',g,slate);
  for(const z of [-1.68,1.68])bar('oak',[s*6.26,8.04,0],[s*7.85,6.768,z],.14,.14,edge);
 }
 bar('tile',[-6.30,8.074,0],[6.30,8.074,0],.16,.16,slate);
 // A dark junction under the roof closes the gap behind the exposed rafter tails.
 board('oak',[[-7.19,6.49],[7.19,6.49],[7.19,6.71],[6.31,6.90],[-6.31,6.90],[-7.19,6.71]],-1.02,1.02,shadow);
 const plaqueTexture=label=>{
 const canvas=document.createElement('canvas');canvas.width=720;canvas.height=121;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#30473d';ctx.fillRect(0,0,720,121);
 ctx.lineWidth=3;ctx.strokeStyle='#bca477';ctx.strokeRect(8,8,704,105);
 ctx.fillStyle='#e2cd9d';ctx.font='bold 65px Georgia';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(label,360,63);
 for(const x of [37,683]){
  ctx.beginPath();ctx.arc(x,56,15,.17,Math.PI-.17,true);ctx.lineWidth=5;ctx.stroke();
 }
 const enamel=new T.CanvasTexture(canvas);enamel.colorSpace=T.SRGBColorSpace;return enamel;
 };
 for(const s of [-1,1]){
  for (const x of [-2.79,2.79]) bar('oak',[x,6.23,s*.66],[x,6.23,s*.795],.185,.185,shadow);
  board('oak',[[-3.40,5.79],[3.40,5.79],[3.40,6.43],[-3.40,6.43]],s*.735,s*.796,edge);
  const sign=new T.Mesh(new T.PlaneGeometry(6.54,.56),new T.MeshStandardMaterial({map:plaqueTexture(s>0?'STABLE GATE':'WEST TOWN'),roughness:.76}));
  sign.position.set(X,6.108,Z+s*.804);sign.rotation.y=s>0?0:Math.PI;root.add(sign);
 }
 const batches=d.attach(root);
 // Do not touch the existing stone piers, source braces, pavement or collision.
 removed.forEach(o=>o.mesh.visible=false);
 for(const x of [-5.55,-3,0,3,5.55])for(const z of [-.65,0,.65])head.push([x,z,under(x)]);
 scene.add(root);
 return {visualOnly:true,nativeGeometryChanged:false,nativeCollisionChanged:false,sourcePiersKept:true,sourceWidth:12,sourceMinimum:Math.min(...removed.map(o=>o.min[1])),minimumNewSpan,slates,feet,head,removed:removed.map(o=>o.mesh.name),batches};
}
