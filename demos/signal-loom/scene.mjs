import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {box,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const view=new URLSearchParams(location.search).get('view')||'junction';
const views={junction:[[-8.09,4.8,-8.2],[6.55,2.3,1.9]],routes:[[2.3,26,26],[2.0,1.2,-3.7]],enamel:[[9.3,1.98,-.19],[7.43,1.24,2.75]]};
const cam=new T.PerspectiveCamera(innerWidth/innerHeight<.7?65:53,innerWidth/innerHeight,.045,210);
cam.position.set(...views[view][0]);cam.lookAt(...views[view][1]);
const sc=new T.Scene();sc.background=new T.Color('#8b9ca0');sc.fog=new T.FogExp2('#8b9ca0',.0088);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.18;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.appendChild(gl.domElement);
sc.add(new T.HemisphereLight('#ccedf9','#895d42',2.05));
const sun=new T.DirectionalLight('#ffe6bb',3.0);sun.position.set(19,32,-15);sun.target.position.set(2,0,0);sc.add(sun,sun.target);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-47,right:47,top:40,bottom:-34,near:.5,far:103});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.047;
const fill=new T.DirectionalLight('#b9dfff',1.06);fill.position.set(-20,15,21);sc.add(fill);
const bounce=new T.DirectionalLight('#d6b591',.79);bounce.position.set(-9,-3,-4);sc.add(bounce);
const file=['/public/assets/wildshard-art/wsc-scene-007-forecourt.glb','/public/assets/wildshard-art/wsc-scene-007-c1-loading-yard.glb','./wsc-module-079-signal-loom.glb','./wsc-prop-130-split-route-plate.glb'];
const l=new GLTFLoader();
const P=[7.4,.008,5.1],V=[7.38,.008,2.67];
const aabb=x=>new T.Box3().setFromObject(x,true);
function hit(os,a,b){
 const x=new T.Vector3(...a),d=new T.Vector3(...b).sub(x);
 return new T.Raycaster(x,d.clone().normalize(),0,d.length()).intersectObjects(os,true)[0]
}
async function main(){
 const [original,c1,loom,plate]=await Promise.all(file.map(async p=>(await l.loadAsync(p)).scene));
 c1.position.set(-25,0,31);loom.position.set(...P);plate.position.set(...V);
 sc.add(original,c1,loom,plate);sc.traverse(o=>{if(o.isMesh)o.receiveShadow=o.castShadow=true});sc.updateMatrixWorld(true);
 const base=[original,c1],newArt=[loom,plate],all=[...base,...newArt];
 const envelope=aabb(loom).union(aabb(plate));
 if(envelope.min.x<1.8||envelope.max.x>14||envelope.min.z<2.15||envelope.max.z>8.0)throw Error('Dressing beyond approved off-route panel');
 let gates=0,match=0,seams=0,feet=0;
 for(const [a,b] of [[-26,-10],[20,36]])for(let j=0;j<31;j++)for(const y of [.36,.64,1.4,1.8,2.9]){
  const x=a+.38+(b-a-.76)*j/30;
  if(hit(all,[x,y,-12.75],[x,y,-7.24]))throw Error('Old portal line blocked: '+[x,y]);
  gates++;
 }
 for(let j=0;j<61;j++){
  const z=-12+j*.345;
  for(const x of [-21.59,-20.3,-18,-15.7,-14.41]){
   const hi=[x,5.2,z],low=[x,-.035,z],u=hit(base,hi,low),v=hit(all,hi,low);
   if(!u||!v||u.object!==v.object||Math.abs(u.distance-v.distance)>1e-6)throw Error('Preserved C1 profile differs '+[x,z]);
   match++;
  }
 }
 for(let n=0;n<49;n++)for(const z of [-7.4,-5.1,-2,2,3.3]){
  const x=19.3+n*.86;
  const u=hit(base,[x,.89,z],[x,-.10,z]),v=hit(all,[x,.89,z],[x,-.10,z]);
  if(!u||!v||u.object!==v.object||Math.abs(u.distance-v.distance)>1e-6)throw Error('Titan floor sample changed '+[x,z]);
  match++;
 }
 for(const x of [-21.57,-20.80,-19,-18,-17,-15.2,-14.43]){
   const u=hit(base,[x,3.23,9.995],[x,2.71,9.995]),v=hit(base,[x,3.23,10.005],[x,2.71,10.005]);
   if(!u||!v||Math.abs(u.point.y-v.point.y)>.014)throw Error('C1 ramp seam changed');
   seams++;
 }
 for(const x of [-4.08,-1.49,1.49,4.08]){
  const t=[x+P[0],.11,P[2]+1.48],b=[t[0],-.07,t[2]],h=hit(base,t,b);
  if(!h||P[1]-h.point.y>.01)throw Error('Unseated footing '+x);
  feet++;
 }
 const separ=V[2]-(aabb(plate).getSize(new T.Vector3()).z/2)-(-2+.306);
 if(separ<4)throw Error('Run board gap too small');
 const background=box(sc,mat('#515854',.87),26,-.46,6,200,.07,138);background.receiveShadow=true;
 for(let i=0;i<19;i++){
  const o=mesh(sc,new T.IcosahedronGeometry(1,2),mat(i%2?'#60777a':'#78898a',.88),-72+i*8,-2.85,-30-seed(i+34)*18);
  o.scale.set(5+seed(i+14)*13,4+seed(i+1)*16,7+seed(i*3)*14);
 }
 // Set the new display back from both route corridors. Paved approaches,
 // original board with blank best time, and exact checkpoint remain unchanged.
 gl.render(sc,cam);
 window.loomProof=()=>({view,worldOrigin:[80,0,132],shelterAt:[87.4,.008,137.1],retainedPortalLines:gates,retainedFloorComparisons:match,c1SeamChecks:seams,footingHits:feet,boardGapEstimate:+separ.toFixed(4),canopyHeight:+aabb(loom).max.y.toFixed(4),triangles:gl.info.render.triangles});
 document.documentElement.dataset.loom='ready';
}
main().catch(e=>{document.querySelector('#error').textContent=e.message;console.error(e)});
