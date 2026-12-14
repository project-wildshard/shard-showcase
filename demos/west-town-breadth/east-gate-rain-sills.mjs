import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(...v)=>new T.Vector3(...v),C=x=>new T.Color(x);
const R=(p,q)=>{const t=Math.sin(p*39.271+q*182.92)*55141.825;return t-Math.floor(t);};
// Low water collectors sit against the piers, beyond the already saw-cut opening.
export function buildEastGateRainSills(scene,floorY,entry){
 const arch=scene.getObjectByName('East Gate shallow limestone segment and fitted pier work');
 if(!arch?.isGroup||!entry||entry.nativePrologueMeters<33)throw Error('Signed gate masonry and Civic-to-East road required');
 const group=new T.Group(),d=drafter();
 group.name='East Gate paired rain sills';
 const copper=C('#8e7950'),verdigris=C('#526459'),stone=C('#aa9978'),groove=C('#706852'),map=[];
 let supports=0,stones=0;
 scene.updateMatrixWorld(true);
 const r=new T.Raycaster();let minZ=Infinity,probes=0;
 for(const side of [-1,1]){
  let p;
  for(const zAbs of [5.14,5.36,5.64,5.83]){
   const x=-6.59,z=side*zAbs,y=floorY(x,z);
   if(!Number.isFinite(y)||y<-.08||y>.25)continue;
   const a=[[-.7,-.3],[.69,-.3],[-.7,.3],[.69,.3],[0,0]].map(([i,j])=>{
    const X=x+i,Z=z+j,Y=floorY(X,Z);probes++;return {x:X,z:Z,y:Y};
   });
   if(a.some(s=>!Number.isFinite(s.y)||Math.abs(y-s.y)>.18))continue;
   r.set(V(-6.31,y+2.27,side*6.66),V(-1,0,0));r.far=3.2;
   const hit=r.intersectObject(arch,true).find(x=>x.point.y<3);
   if(!hit||hit.point.x> -6.86||hit.point.x< -9.13)continue;
   p={x,y,z,a,face:hit.point.x};break;
  }
  if(!p)continue;
  const {x,y,z,a,face}=p;
  minZ=Math.min(minZ,Math.abs(z)-.46);supports+=a.length;
  // Limed ashlar edges show the drain as part of the existing stone, not a floating prop.
  for(let j=0;j<12;j++){
   const X=x+(j-5.5)*.151;
   for(const k of [-1,1]){
    const h=.15+.037*R(j,side),zz=z+k*.355,tone=stone.clone().lerp(groove,R(j,k)*.24);
    d.add('limestone',new T.DodecahedronGeometry(1,1).scale(.096,h,.11).translate(X,y+.111+h*.37,zz),
     tone,null,.029,j+k*17);stones++;
   }
  }
  d.box('limestone',1.92,.13,.82,x,y+.066,z,stone);
  d.box('iron',1.67,.023,.56,x,y+.153,z,verdigris);
  for(const s of [-1,1]){
   d.box('limestone',.141,.177,.83,x+s*.91,y+.204,z,stone);
  }
  for(let i=0;i<13;i++){
   const at=x+(i-6)*.11;
   d.bar('iron',[at,y+.207,z-.25],[at+.061,y+.207,z+.25],.041,.040,i%4?copper:verdigris);
  }
  const faceX=face+.10,Z=side*6.48;
  d.bar('iron',[faceX,y+.56,Z],[faceX,y+3.17,Z],.143,.164,copper);
  const curve=new T.QuadraticBezierCurve3(V(faceX,y+.56,Z),V(faceX+.16,y+.35,side*6.01),V(x-.47,y+.292,z));
  d.add('iron',new T.TubeGeometry(curve,14,.070,12,false),verdigris,null,.019,42);
  for(let i=0;i<5;i++)d.add('iron',new T.TorusGeometry(.091,.012,7,16).rotateX(Math.PI/2)
   .translate(faceX,y+.66+i*.46,Z),copper,null,.021,i+71);
  const wedge=new T.LatheGeometry([[0,0],[.112,0],[.166,.063],[.207,.169],[.193,.208],[.143,.18],[0,.18]].map(a=>new T.Vector2(...a)),26)
   .translate(faceX,y+3.17,Z);d.add('iron',wedge,verdigris,null,.029,22);
  map.push({side:side<0?'north pier':'south pier',seat:[x,+y.toFixed(3),z],archFace:+face.toFixed(3)});
 }
 if(map.length!==2||minZ<4.5)throw Error('Two original pier faces and safe rain collectors required');
 d.attach(group);scene.add(group);
 return {root:group,toggle:on=>group.visible=!!on,receipt:{collectors:map,originalGroundSupports:supports,groundProbes:probes,
  shapedSillStones:stones,minToOriginalCenter:+minZ.toFixed(2),noRouteOrColliderChanges:true}};
}
