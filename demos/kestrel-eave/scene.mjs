import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mat,box,mesh,seed} from '../bracken-deck/kit.mjs';
const view=new URLSearchParams(location.search).get('view')||'arrival';
const views={arrival:[[-14.8,8,-8],[2.6,1.1,-3.4]],overlook:[[15.5,14,-16.5],[1.85,.5,-2.45]],weather:[[12.0,5.25,-12.3],[6.50,3.24,-7.65]]};
const cam=new T.PerspectiveCamera(innerWidth/innerHeight<.7?64:44,innerWidth/innerHeight,.045,280);
cam.position.set(...views[view][0]);cam.lookAt(...views[view][1]);
const stage=new T.Scene();
stage.background=new T.Color('#a3b7b4');stage.fog=new T.FogExp2('#a3b7b4',.0089);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.20;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.appendChild(gl.domElement);
stage.add(new T.HemisphereLight('#d4edf4','#bda687',2.15));
const sun=new T.DirectionalLight('#ffe4b6',3.15);sun.position.set(-11,18,-25);sun.target.position.set(4,1,-4);stage.add(sun,sun.target);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.5,far:100});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.032;
const fill=new T.DirectionalLight('#a3def5',.85);fill.position.set(5,8,19);stage.add(fill);
const roofOrigin=[-115,12,-16.5],at=[6.45,.005,-7.78],fanAt=[7.28,2.95,-8.35];
const loader=new GLTFLoader();
const world=b=>b.map((n,i)=>n+roofOrigin[i]);
async function init(){
 const f=['w08-context.glb','wsc-module-076-kestrel-eave.glb','wsc-prop-127-kestrel-wind-fan.glb'];
 const [donor,shade,vane]=await Promise.all(f.map(async x=>(await loader.loadAsync('./'+x)).scene));
 shade.position.set(...at);vane.position.set(...fanAt);stage.add(donor,shade,vane);
 stage.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true}});
 stage.updateMatrixWorld(true);
 const boxOf=o=>new T.Box3().setFromObject(o,true);
 const B=boxOf(shade),V=boxOf(vane),lot=B.clone().union(V);
 const EPS=1e-4;
 if(lot.min.x<-9||lot.max.x>9||lot.min.z<-9.5||lot.max.z>9.5)throw new Error('Roof lot exceeded '+JSON.stringify(lot));
 const ray=new T.Raycaster(),all=[donor,shade,vane],padNames=[],tieNames=[];
 donor.traverse(o=>{if(o.isMesh&&o.name.startsWith('PROP-035'))padNames.push(o.name);if(o.isMesh&&o.name.startsWith('Illustrative'))tieNames.push(o.name)});
 if(!padNames.length||tieNames.length<1)throw new Error('Missing retained meshes');
 function hit(objects,a,b){
  const start=new T.Vector3(...a),v=new T.Vector3(...b).sub(start);
  ray.set(start,v.clone().normalize());ray.far=v.length();
  return ray.intersectObjects(objects,true)[0];
 }
 let floors=0,blocked=0,fit=0,minPad=Infinity;
 // Sample a broad strip across arrival and outward on the roof. These do not
 // replay the motor; baseline and dressed scenes must return the same surface.
 for(let i=0;i<=32;i++)for(let j=0;j<=25;j++){
  const x=-2.6+i*.17,z=-2.80+j*.224;
  const a=[x,2.85,z],b=[x,-.18,z],pre=hit([donor],a,b),next=hit(all,a,b);
  if(!pre||!next||pre.object!==next.object||Math.abs(pre.distance-next.distance)>EPS)throw Error('Retained roof floor changed');
  floors++;
 }
 // Straight swept cross sections are wider than the old 0.38 m motor.
 for(let i=0;i<=50;i++)for(const y of [.16,.74,1.24,1.84,2.69]){
  const z=-2.89+i*.116;
  if(hit([shade,vane],[-2.85,y,z],[4.2,y,z]))blocked++;
 }
 for(const x of [-1.56,1.55])for(const z of [-1.18,1.11]){
  const x0=at[0]+x,z0=at[2]+z;
  const h=hit([donor],[x0,.13,z0],[x0,-.14,z0]);
  if(!h||!h.object.name.includes('rooftop_plane')||Math.abs(h.point.y)>.009)throw Error('Pier not seated on retained roof: '+h?.object.name);
  fit++;
 }
 for(const x of [-1.56,1.55])for(const z of [-1.18,1.11]){
  const x0=at[0]+x,z0=at[2]+z;
  for(const y of [.26,.92,1.8]){
   const h=hit([donor],[x0-.29,y,z0],[x0+.29,y,z0]);
   if(h)throw Error('Pier intersects retained object '+h.object.name);
  }
 }
 const mast=hit([shade],[fanAt[0],fanAt[1]+.34,fanAt[2]],[fanAt[0],fanAt[1]-.4,fanAt[2]]);
 if(!mast||Math.abs(mast.point.y-fanAt[1])>.19)throw Error('Vane seating failed '+mast?.point.y);
 const end=[[-116.88222916948098,12.960203272103506,-16.839577427483682],[-115.649514243673,12.901505409684015,-16.617180404786364]];
 for(let i=0;i<=32;i++)for(const zoff of [-.38,0,.38]){
  const u=i/32,a=end[0].map((v,k)=>v+(end[1][k]-v)*u-roofOrigin[k]);a[2]+=zoff;
  const p=new T.Vector3(...a);
  minPad=Math.min(minPad,lot.distanceToPoint(p));
  if(p.distanceTo(lot.clampPoint(p,new T.Vector3()))<1.5)throw Error('Stock release envelope encroachment');
 }
 if(blocked)throw Error('New object enters central clearance strip');
 // External backdrop is preview staging, excluded from all fit probes.
 box(stage,mat('#9c9b78',.94),-23,-12.095,20,280,.17,254).receiveShadow=true;
 for(let i=0;i<13;i++){
  const a=mesh(stage,new T.IcosahedronGeometry(1,2),mat(i%2?'#7c8981':'#647e7c'),-97+i*15,-14,72+seed(i)*31);
  a.scale.set(14+seed(i*8)*19,12+seed(i*4)*17,17+seed(i*9)*18);a.rotation.y=seed(i+53)*4;
 }
 // Preview-only flagstone appearance. Keep every retained position and
 // normal unchanged; the roof/landing layout stays exactly as loaded.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),pix=ctx.createImageData(128,128);
 for(let z=0;z<128;z++)for(let x=0;x<128;x++){
  const j=Math.floor(z/32),xx=(x+(j%2)*16)%32,zz=z%32;
  const border=xx<=1||zz<=1;const cell=Math.floor((x+(j%2)*16)/32);
  const wind=Math.sin(x*.19+Math.sin(z*.094))*Math.sin(z*.21);
  const k=border?130:205+seed(cell+13*j)*31+(seed(x+z*128)-.5)*10+wind*6;
  pix.data.set([k+6,k,k-9,255],(x+128*z)*4)
 }
 ctx.putImageData(pix,0,0);
 const tx=new T.CanvasTexture(canvas);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;
 const o=donor.getObjectByName('ZIP__Zip_House_rooftop_plane')||
  donor.getObjectsByProperty('isMesh',true).find(m=>m.name.includes('Zip_House_rooftop_plane'));
 if(!o)throw Error('Retained rooftop plane missing');
 const a=o.geometry.attributes.position,uv=[];
 o.geometry=o.geometry.clone();o.updateMatrixWorld(true);
 for(let j=0;j<a.count;j++){
  const q=new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(o.matrixWorld);uv.push(q.x*.22,q.z*.22);
 }
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const pave=mat('#c7bb9e',.90);pave.map=tx;o.material=pave;
 gl.render(stage,cam);
 window.kestrelProof=()=>({view,centroid:world(at),mast:world(fanAt),roof:[-124,-106,-26,-7],floorHits:floors,pierSeats:fit,newClearRays:255-blocked,minimumStockReleaseBBoxMargin:+minPad.toFixed(3),vaneRoofOffset:+(fanAt[1]-mast.point.y).toFixed(3),padMeshes:padNames.length,retainedTieMeshes:tieNames.length,stageTriangles:gl.info.render.triangles});
 document.documentElement.dataset.kestrel='ready';
}
init().catch(e=>{document.getElementById('error').textContent=e.message;console.error(e)});
