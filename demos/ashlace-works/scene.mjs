import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mat,box,mesh,seed} from '../bracken-deck/kit.mjs';
const view=new URLSearchParams(location.search).get('view')||'mouth';
const views={mouth:[[.25,2.93,8.75],[.05,3.37,-1.5]],cut:[[8.70,8.6,8.6],[.05,2.51,-1.5]],damper:[[4.50,5.7,1.8],[1.16,4.92,-3.38]]};
const cam=new T.PerspectiveCamera(innerWidth/innerHeight<.7?64:45,innerWidth/innerHeight,.045,130);
cam.position.set(...views[view][0]);cam.lookAt(...views[view][1]);
const sc=new T.Scene();sc.background=new T.Color('#667a83');sc.fog=new T.FogExp2('#667a83',.018);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.15;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.appendChild(gl.domElement);
sc.add(new T.HemisphereLight('#c5e3ef','#6e5540',2.35));
const sun=new T.DirectionalLight('#ffe1bb',3.12);sun.position.set(5,11,-8);sun.target.position.set(0,2,-2);sc.add(sun,sun.target);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-11,right:11,top:12,bottom:-8,near:.5,far:36});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;
const fill=new T.DirectionalLight('#bddbf4',1.40);fill.position.set(-7,7,9);sc.add(fill);
const loader=new GLTFLoader();
const B='/public/assets/wildshard-art/';
const src=[B+'e4-cover-bay-shell.glb',B+'wsc-prop-057-foundry-furnace.glb',B+'e4-ground-slag-decal.glb','./wsc-module-077-ashlace-cyclone.glb','./wsc-prop-128-ashlace-damper.glb'];
const loc=[0,0,-4.05],damper=[1.48,4.514,-2.755];
const archive={anchor:[186.43627261251038,-116.5796015237363],heading:1.6166407742660256,entry:[224,-122],mouth:5.5,proxyRadius:1.4};
const bb=o=>new T.Box3().setFromObject(o,true);
function cast(oo,a,b){
 const x=new T.Vector3(...a),d=new T.Vector3(...b).sub(x);const ray=new T.Raycaster(x,d.clone().normalize(),0,d.length());
 return ray.intersectObjects(oo,true)[0]
}
async function run(){
 const loads=await Promise.all(src.map(x=>loader.loadAsync(x))),[shell,furnace,slag,twin,shutter]=loads.map(a=>a.scene);
 furnace.position.set(.52,0,-.56);slag.position.set(0,.003,1.2);slag.rotation.y=Math.PI;
 twin.position.set(...loc);shutter.position.set(...damper);
 const baseline=[shell,furnace,slag],newArt=[twin,shutter];
 const floor=box(sc,mat('#5b605c',.89),0,-.0625,0,51,.125,47);
 baseline.push(floor);sc.add(shell,furnace,slag,twin,shutter);
 sc.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});sc.updateMatrixWorld(true);
 const clip=loads[4].animations[0],hinge=shutter.getObjectByName('AshlaceHinge2');
 if(clip.duration!==4||clip.name!=='Draft cycle'||clip.tracks.length!==5||!hinge)throw Error('Missing exact damper cycle');
 const mixer=new T.AnimationMixer(shutter);mixer.clipAction(clip).play();
 const movingEnvelope=new T.Box3();
 const phases=[0,1,2,3,4].map(t=>{mixer.setTime(t);shutter.updateMatrixWorld(true);movingEnvelope.union(bb(shutter));return +hinge.quaternion.x.toFixed(6)});
 if(Math.abs(phases[2]-.285952)>.0002||Math.abs(phases[4]-phases[0])>.0001)throw Error('Damper cycle mismatch');
 mixer.setTime(view==='damper'?2:1);
 shutter.updateMatrixWorld(true);
 const envelope=bb(twin).union(movingEnvelope),rear=bb(shell).min.z;
 if(envelope.max.z>rear-.10)throw Error('New dressing enters retained bay: '+[envelope.max.z,rear]);
 let floors=0,mouth=0,novel=0,anchors=0;
 for(let i=0;i<=36;i++)for(let j=0;j<=22;j++){
  const x=-2.60+i*5.2/36,z=.82+j*.241;
  const a=[x,.096,z],b=[x,-.13,z],ref=cast(baseline,a,b),h=cast([...baseline,...newArt],a,b);
  if(!ref||!h||h.object!==ref.object||Math.abs(ref.point.y-h.point.y)>1e-6)throw Error('Floor diverged');
  floors++
 }
 for(const z of [-1.0,0,1.2,1.85])for(const y of [.76,1.36,1.91]){
  const r=cast([shell],[0,y,z],[3.9,y,z]),l=cast([shell],[0,y,z],[-3.9,y,z]);
  if(!r||!l||Math.abs(r.point.x-l.point.x-5.5)>.002)throw Error('Original mouth dimensions changed');
  mouth++
 }
 for(let j=0;j<=30;j++)for(const y of [.25,.76,1.12,1.8,2.21]){
  const x=-2.65+j*5.3/30;
  if(cast(newArt,[x,y,7.2],[x,y,-1.75]))throw Error('New dressing enters cover or approach');
  novel++
 }
 for(const [x,r] of [[-1.14,.815],[1.03,.87]])for(const k of [-1,1])for(const s of [-1,1]){
  const X=x+k*r*.51,Z=loc[2]+.13+s*r*.56;
  const f=cast([twin],[X,.37,Z],[X,-.01,Z]);
  if(!f||Math.abs(f.point.y-.338)>.002)throw Error('Missing foundation '+JSON.stringify(f?.point));
  anchors++
 }
 // Preview-only graphic and scenery. Not part of the collision/GLB fit.
 const marker=mesh(sc,new T.RingGeometry(1.382,1.40,88),mat('#9bbdb5',.82),0,.002,1.2);marker.rotation.x=-Math.PI/2;
 // A subdued cast-slab pattern improves readability without replacing the grade.
 const stone=document.createElement('canvas');stone.width=stone.height=256;
 const cx=stone.getContext('2d'),pixels=cx.createImageData(256,256);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const j=Math.floor(y/64),sx=(x+j*32)%128,sy=y%64;
  const line=sx<1.6||sy<1.6;
  const v=line?113:169+Math.floor(seed(j+Math.floor((x+j*32)/128)*17)*12)+8*(seed(x+256*y)-.5)+4*Math.sin(x*.09)*Math.cos(y*.17);
  pixels.data.set([v+2,v,v-1,255],(x+256*y)*4);
 }
 cx.putImageData(pixels,0,0);
 const st=new T.CanvasTexture(stone);st.colorSpace=T.SRGBColorSpace;st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(5.1,4.7);
 floor.material=mat('#848681',.91);floor.material.map=st;
 const seam=mat('#9c8766',.88),oxide=mat('#494b46',.96);
 for(let i=0;i<12;i++)for(const x of [-4.8,4.8])box(sc,i%3?oxide:seam,x,.002,5-i*.84,.085,.004,.67);
 for(let i=0;i<13;i++){
  const o=mesh(sc,new T.IcosahedronGeometry(1,2),mat(i%3?'#4b5b60':'#617075',.94),-30+i*4.8,-3.2,-16-seed(i)*17);
  o.scale.set(3+seed(i+4)*7,2+seed(i+1)*10,3+seed(i+53)*10);
 }
 const ca=document.createElement('canvas');ca.width=ca.height=64;const ctx=ca.getContext('2d');
 const ra=ctx.createRadialGradient(33,31,3,32,32,31);ra.addColorStop(0,'rgba(231,225,205,0.31)');ra.addColorStop(.54,'rgba(197,199,188,0.15)');ra.addColorStop(1,'rgba(197,199,188,0)');
 ctx.fillStyle=ra;ctx.fillRect(0,0,64,64);
 const tx=new T.CanvasTexture(ca);tx.colorSpace=T.SRGBColorSpace;
 for(const [x,h] of [[-1.14,5.91],[1.03,6.94]])for(let i=0;i<9;i++){
  const f=i/8,s=new T.Sprite(new T.SpriteMaterial({map:tx,opacity:.72-f*.54,depthWrite:false,transparent:true}));
  s.position.set(x+f*f*1.65+Math.sin(i*1.7)*f*.22,h+.25+i*.278,loc[2]+.13-f*.29);
  s.scale.setScalar(.54+f*1.76);sc.add(s);
 }
 gl.render(sc,cam);
 window.ashlaceProof=()=>({view,archive,foundationHits:anchors,retainedFloorMatches:floors,mouthRays:mouth,addedClearRays:novel,rearSeparation:+(rear-envelope.max.z).toFixed(4),twinHeight:+bb(twin).max.y.toFixed(4),cycleQuaternionX:phases,animatedTracks:clip.tracks.length,stageTriangles:gl.info.render.triangles});
 document.documentElement.dataset.ashlace='ready';
}
run().catch(e=>{document.getElementById('error').textContent=e.message;console.error(e)});
