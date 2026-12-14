// Two different trade shelters at the place the city street becomes the East road.
// The original outside grades and protected camera corridor are not modified.
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {shardbreakRoadStation} from './shardbreak-east-road-reveal.mjs';
const V=(...p)=>new T.Vector3(...p), C=x=>new T.Color(x);
const R=(i,j)=>{const r=Math.sin(i*97.01+j*66.8+7.2)*51497.83;return r-Math.floor(r);};
const plans=[
 {name:'North survey shelter',phase:0,x:19.1,z:-6.8,w:6.05,dep:2.47,roof:3.52,color:'#697e6c',foundation:'#a79a7f',edge:'#6b5a45'},
 {name:'South rain and cargo house',phase:1,x:26.4,z:8.85,w:6.77,dep:2.68,roof:3.96,color:'#885e4b',foundation:'#aa9377',edge:'#62544b'},
];
export function buildEastGateRainhouses(scene,eastFloor,route){
 if(typeof eastFloor!=='function'||!(route?.nativePrologueMeters>33))throw Error('Need the checked civic and East route before fitting the gate shelters');
 const group=new T.Group(), d=drafter(),solids=[], receipts=[],r=new T.Raycaster();
 group.name='East Gate · survey and rain cargo shelters';
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x<14||b.min.x>34||b.max.z<-11||b.min.z>13||b.max.y<.33||b.min.y>4.9)return;
  if(b.max.x-b.min.x>23&&b.max.z-b.min.z>24)return;
  solids.push([o,b]);
 });
 const road=Array.from({length:130},(_,i)=>shardbreakRoadStation(i/129));
 let footprintProbes=0,pieces=0,groundedLegs=0,roadSetback=Infinity;
 const distance=(x,z)=>Math.min(...road.map(p=>Math.hypot(p[0]-x,p[1]-z)));
 for(const p of plans){
  let placed;
  const side=Math.sign(p.z);
  for(const [dx,dz] of [[0,0],[.73,.39],[-.85,.63],[1.22,1.05],[-1.35,1.30],[.46,1.85]]){
   const x=p.x+dx,z=p.z+side*dz,center=eastFloor(x,z);
   if(!Number.isFinite(center)||center<-.08||center>.31)continue;
   const check=[],width=p.w/2;
   for(const [a,b] of [[-.88,-.81],[.88,-.81],[-.88,.81],[.88,.81],[0,0],[-.60,.31],[.60,.31],[0,-.75]]){
    const px=x+a*width,pz=z+b*p.dep/2,y=eastFloor(px,pz);footprintProbes++;
    if(!Number.isFinite(y)||Math.abs(y-center)>.32||distance(px,pz)<4.45)break;
    const ob=solids.filter(([,g])=>px>=g.min.x&&px<=g.max.x&&pz>=g.min.z&&pz<=g.max.z).map(([o])=>o);
    r.set(V(px,y+p.roof+.42,pz),V(0,-1,0));r.far=p.roof+.28;
    if(r.intersectObjects(ob,false).some(h=>h.point.y>y+.23))break;
    check.push({x:px,y,z:pz});
   }
   if(check.length===8){placed={x,z,y:center,legs:check.slice(0,4)};break;}
  }
  if(!placed)continue;
  const {x,z,y,legs}=placed,oak=C(p.edge),stone=C(p.foundation),roof=C(p.color);
  const iron=C('#564f44'),copper=C('#9b7d52'),wood=oak.clone().lerp(C('#978163'),.53);
  const yp=(u,v)=>y+p.roof+(.28+.18*p.phase)*(1-(2*u/p.w)**2)+.49*v-.13*Math.sin(v*Math.PI);
  const at=(u,v)=>[x+u,yp(u,v),z+side*(v-.5)*p.dep];
  for(const [i,o] of legs.entries()){
   const height=yp(o.x-x,.42)-.21;
   d.add('limestone',new T.CylinderGeometry(.18,.24,.31,9).translate(o.x,o.y+.155,o.z),stone,null,.037,8+i);
   d.bar('oak',[o.x,o.y+.30,o.z],[o.x+.028*(i%2),height,o.z],.156,.184,oak);
   d.bar('oak',[o.x,height-.52,o.z],[o.x+(i%2?-1:1)*.42,height+.08,o.z],.091,.103,oak);
   groundedLegs++;roadSetback=Math.min(roadSetback,distance(o.x,o.z)-.24);
  }
  const n=Math.ceil(p.w/.212);
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){
   const a=-p.w/2+p.w*(i+.01)/n,b=-p.w/2+p.w*(i+.985)/n;
   const q=[at(a,j/4),at(b,j/4),at(b,Math.min(1,(j+1.055)/4)),at(a,Math.min(1,(j+1.055)/4))];
   const tone=roof.clone().lerp(copper,.22*R(i,j+p.phase)).multiplyScalar(.77+.36*R(j,i+9));
   d.add(p.phase?'tile':'iron',surf([...q.flat(),...q.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),tone,null,.036,i+j*43);
   if(i%3===0)d.bar('oak',q[0],q[3],.032,.036,oak);
   pieces++;
  }
  for(const u of [-p.w/2,p.w/2])d.bar('oak',at(u,0),at(u,1),.125,.134,oak);
  for(let j=0;j<10;j++){
   const a=-p.w/2+p.w*j/10,b=-p.w/2+p.w*(j+1)/10;
   d.bar('oak',at(a,0),at(b,0),.116,.124,oak);
   d.bar('iron',at(a,1),at(b,1),.10,.104,iron);
  }
  // The north shelter has a long survey table; the south shed uses an open loading shelf.
  const tableZ=z-side*.085;
  d.box('oak',p.phase?2.63:2.13,.108,.70,x,y+.86,tableZ,wood);
  for(const s of [-1,1]){
   d.box('oak',.126,.78,.47,x+s*.86,y+.40,tableZ,oak);
   d.bar('oak',[x+s*.86,y+.13,tableZ],[x+s*.50,y+.72,tableZ],.077,.077,oak);
  }
  if(p.phase){
   for(const [j,dx] of [-.83,.06,.91].entries()){
    const k=.45+.096*j;
    d.box('oak',k,.35,.39,x+dx,y+1.095,tableZ,wood.clone().multiplyScalar(.79+.16*j));
    for(const side of [-1,1])d.box('iron',.039,.32,.41,x+dx+side*k*.36,y+1.09,tableZ,iron);
   }
   for(const u of [-1.68,1.63]){
    const a=x+u,zz=z+side*.48;
    const tub=new T.LatheGeometry([[0,0],[.26,0],[.32,.08],[.33,.40],[.31,.45],[.265,.40],[0,.40]].map(a=>new T.Vector2(...a)),28)
     .translate(a,y+.013,zz);
    d.add('oak',tub,wood,null,.044,7);
    for(const Y of [.105,.34])d.add('iron',new T.TorusGeometry(.322,.019,7,28).rotateX(Math.PI/2).translate(a,y+Y,zz),iron,null,.027,41);
   }
  }else{
   d.box('limestone',.82,.030,.48,x-.36,y+.929,tableZ,C('#b7aa87'));
   for(let i=0;i<4;i++)d.bar('oak',[x+.16,y+.96+i*.037,tableZ-.19],[x+.84,y+.965+i*.037,tableZ+.20],.028,.035,oak);
   const dial=new T.TorusGeometry(.164,.028,9,35).translate(x+.91,y+1.139,tableZ);
   d.add('iron',dial,copper,null,.025,12);
  }
  receipts.push({name:p.name,x:+x.toFixed(3),z:+z.toFixed(3),height:p.roof,footprints:legs.map(({x,y,z})=>[+x.toFixed(3),+y.toFixed(3),+z.toFixed(3)])});
 }
 if(!receipts.length||roadSetback<4.15)throw Error('No East Gate shelter can sit outside the signed road');
 d.attach(group);scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{houses:receipts,seatedLegs:groundedLegs,footprintProbes,
  roofPieces:pieces,minOriginalRoadSetback:+roadSetback.toFixed(2),originalRouteUnchanged:true,addedCollision:0}};
}
