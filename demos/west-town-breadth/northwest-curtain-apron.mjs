import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

export const terminal={donor:'ZIP_|_West_curtain_wall001',x:-127.35,z:-46.86,span:3.38};
const rnd=n=>{const f=Math.sin(n*16.934+1.23)*39765.196;return f-Math.floor(f);};
const color=(s,n)=>new T.Color(s).multiplyScalar(.90+.19*rnd(n));
const V=(...p)=>new T.Vector3(...p);

// Reface only the inner alley end. The old solid wall is always retained:
// the low, broad relieving arch is a blind stone recess above the footing,
// not an opening or a route. Geometry never extends to the original lane.
export function buildNorthwestCurtainApron({scene,base,floorY}){
 const {x,z,span,donor}=terminal;
 const wall=base.getObjectByName(donor);
 if(!wall?.isMesh)throw Error('Missing exact west curtain backing');
 const ray=new T.Raycaster();let backingSamples=0;
 for(let u=-1.64;u<=1.65;u+=.164)for(const y of [.09,.53,1.32,2.36,3.69,4.73]){
  ray.set(V(x+.85,y,z+u),V(-1,0,0));ray.far=1.2;
  const hit=ray.intersectObject(wall,false)[0];
  if(!hit||Math.abs(hit.point.x-x)>.004)throw Error('Northwest refacing lost its native backing');
  backingSamples++;
 }
 const d=drafter(),frame=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(x,0,z),half=span/2;
 const ash='#aaa18a',stone='#958e78',deep='#7e8475',mortar='#817967';
 const rb=1.03,lip=1.35,shoulder=2.44,rise=.87;
 const opening=[[-rb,lip],[rb,lip],...Array.from({length:23},(_,i)=>{
  const a=i*Math.PI/22;return [rb*Math.cos(a),shoulder+rise*Math.sin(a)];
 })];
 function shape(out,holes,material,b,f,tint,seed){
  const path=p=>p.map(([u,y])=>new T.Vector2(u,y));
  const s=new T.Shape(path(out));holes.forEach(p=>s.holes.push(new T.Path(path(p))));
  d.add(material,new T.ExtrudeGeometry(s,{depth:f-b,bevelEnabled:false}).translate(0,0,b),color(tint,seed),frame,.025);
 }
 const add=(p,b,f,s,k)=>d.add('limestone',prism(p,b,f),color(s,k),frame,.022);
 const fore=[[-half,.012],[half,.012],[half,4.74],[-half,4.74]];
 shape(fore,[opening],'limestone',-.029,.162,mortar,17);
 // Richer recessed backing, existing solid wall behind it. The raised sill
 // and courses carry the shape without resembling a door or threshold.
 add(opening,-.011,.049,deep,47);
 for(let j=0;j<6;j++){
  const y=lip+.071+j*.25,Y=y+.232;
  if(Y>shoulder+rise-.038)break;
  const lim=Y<=shoulder?rb-.043:rb*Math.sqrt(Math.max(0,1-((Y-shoulder)/rise)**2))-.043;
  for(let u=-lim,i=0;u<lim-.11;i++){
   const v=Math.min(lim,u+.29+.22*rnd(i*59+j*16));
   add([[u+.009,y],[v-.010,y+.004],[v-.016,Y],[u+.013,Y-.013]],.044,.069+ .009*rnd(i+j),deep,39+j*71+i*17);
   u=v;
  }
 }
 let faceBlocks=0;
 for(let j=0;j<16;j++){
  const y=.016+j*.293,Y=Math.min(4.735,y+.281);
  const baseReach=Math.max(.19,.345-y*.115);
  // Trim each crossing course to the outside of the stone ring instead of
  // omitting its whole central run. Leave a small collar under the voussoirs.
  const ringWidth=y<shoulder?rb+.196:
   (rb+.193)*Math.sqrt(Math.max(0,1-((y-shoulder)/(rise+.218))**2))+.031;
  const spans=Y<lip-.07||y>shoulder+rise+.235?[[-half+.008,half-.008]]:
   [[-half+.008,-ringWidth],[ringWidth,half-.008]];
  for(const [run,[start,end]] of spans.entries())for(let u=start,i=0;u<end-.059;i++){
   const seed=i*37+j*81+run*149;
   const e=Math.min(end,u+(.40+.34*rnd(seed))-(i===0&&j%2===0?.17:0));
   if(e-u>.062){
    const a=.020+.019*rnd(seed+49);
    add([[u+a,y+.011],[e-a,y+.018],[e-.006,y+.07],[e-.019,Y-.019],[u+.009,Y],[u,y+.077]],.152,
     baseReach+.021*rnd(seed+41),j<3?deep:stone,91+seed);
    faceBlocks++;
   }
   u=e+.008;
  }
 }
 for(const sign of [-1,1])for(let j=0;j<4;j++){
  const y=lip+j*(shoulder-lip)/4,Y=lip+(j+1)*(shoulder-lip)/4,
   a=sign*rb,b=sign*(rb+.184),p=[[a,y+.007],[b,y+.015],[b,Y-.005],[a,Y-.008]];
  add(sign===1?p:p.reverse(),.112,.346,ash,sign+j*37);
 }
 for(let i=0,n=17;i<n;i++){
  const a=Math.PI*(i+.015)/n,b=Math.PI*(i+.985)/n,q=(t,o)=>[(rb+o)*Math.cos(t),shoulder+(rise+o)*Math.sin(t)];
  const extr=i===8?.247:.176;
  add([q(a,0),q(a,extr),q(b,extr),q(b,0)],.105,.333+(i===8?.048:0),ash,i*17+35);
 }
 for(const y of [.89,1.25,4.19,4.74]){
  const wide=y===1.25?2.44:span+.029;
  d.box('limestone',wide,y===1.25?.179:.103,y<1.3?.41:.271,0,y,y<1.3?.18:.103,color(y<1.3?deep:ash,99+y),frame);
 }
 // Both end piers taper into the surviving wall; undercut stones give
 // low angles real thickness while preserving the native alley envelope.
 for(const sign of [-1,1])for(let j=0;j<10;j++){
  const a=sign*(half-.031),b=sign*(half-(.39-.013*j)),lo=.016+j*.307,hi=lo+.293,k=.42-.013*j;
  const poly=[[a,lo],[b,lo+.015],[b,hi-.027],[a,hi]];
  add(sign===-1?poly:poly.reverse(),-.019,k,ash,10+j*72+sign);
 }
 // Renew only the wall-side apron, meeting the existing service lane along
 // a staggered edge. All new stones are less than 33 mm above native grade.
 let paving=0,groundSamples=0;
 for(let j=0;j<6;j++){
  const zl=z-half+.045+j*.529,zh=Math.min(-45.73,zl+.491);
  for(let i=0;i<4;i++){
   const l=-127.16+i*.229+(j%2)*.061,r=Math.min(-126.39,l+.199+.039*rnd(i*43+j*18));
   if(r-l<.06)continue;
   const p=[[l+.036,zl],[r-.03,zl+.005],[r,zh-.032],[r-.032,zh],[l+.024,zh-.006],[l,zl+.035]];
   const ys=p.map(([X,Z])=>floorY(X,Z));groundSamples+=ys.length;
   if(ys.some(y=>y===null||y<-.07||y>.18)||Math.max(...ys)-Math.min(...ys)>.03)throw Error('Northwest apron lacks level original floor');
   const g=surf(p.flatMap(([X,Z],i)=>[X,ys[i]+.025+.005*rnd(j*15+i),Z]),[0,2,1,0,3,2,0,4,3,0,5,4]);
   d.add('road',g,color(j===2?'#777b6f':'#958b74',j*63+i*21),null,.018);paving++;
  }
 }
 // A wider row under the masonry serves as a flush stone heel. Its
 // non-overlapping stagger joins the apron without a raised threshold.
 for(let i=0;i<7;i++){
  const zl=z-half+.097+i*.431,zh=zl+.403;
  if(zh> -45.73)continue;
  const q=[[-127.29,zl+.014],[-127.17,zl],[-127.17,zh],[-127.29,zh-.013]];
  const ys=q.map(([X,Z])=>floorY(X,Z));groundSamples+=ys.length;
  if(ys.some(y=>y===null||y<-.07||y>.18)||Math.max(...ys)-Math.min(...ys)>.03)throw Error('Northwest heel lacks native support');
  d.add('road',surf(q.flatMap(([X,Z],i)=>[X,ys[i]+.026+.003*rnd(i),Z]),[0,2,1,0,3,2]),color('#898875',33+i*31),null,.016);
  paving++;
 }
 const root=new T.Group();root.name='Northwest curtain inner apron';
 const triangles=d.attach(root);scene.add(root);
 return {donor,faceX:x,backingSamples,groundSamples,faceBlocks,paving,lowestRelief:lip,upperRelief:shoulder+rise,
  maximumWallX:x+.42,raisedPavingMax:.030,wallIsClosed:true,sourceAndCollisionUnchanged:true,triangles};
}
