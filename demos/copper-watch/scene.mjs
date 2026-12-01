import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 approach:[[[12.2,3.4,-16.2],[16.1,2.25,-3.8]],[[14.0,3.65,-16.9],[19.65,2.09,-4.9]]],
 pocket:[[[25.9,16.2,-18.5],[14.1,1.7,-.26]],[[25.1,16.3,-15.0],[17.2,1.67,-2.8]]],
 glass:[[[22.7,2.38,-10.43],[20.94,2.06,-7.88]],[[22.2,2.26,-9.75],[20.96,2.08,-7.88]]],
};
const night=view==='glass';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='glass'?45:57):view==='glass'?51:52,innerWidth/innerHeight,.057,190);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=night?.92:1.03;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#849fa4');scene.fog=new T.FogExp2(night?'#41566a':'#889590',night?.0098:.0113);
const sky=new T.Mesh(new T.SphereGeometry(155,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{dusk:{value:night?1:0}},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir; uniform float dusk;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(mix(vec3(.77,.63,.48),vec3(.20,.29,.36),dusk),mix(vec3(.10,.25,.32),vec3(.037,.089,.17),dusk),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,mix(vec3(.82,.71,.61),vec3(.29,.34,.40),dusk),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=night?.26:.36;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(night?'#8fb6e9':'#bfcfd4',night?'#3b353e':'#78634a',night?.89:1.18));
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(-17,15,-33);sun.target.position.set(7,0,1);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(20,15,39);scene.add(rim);
const donor='../../public/assets/wildshard-art/',l=new GLTFLoader(),f=p=>l.loadAsync(p).then(v=>v.scene);
const read=async p=>{const r=await fetch('../../project/layouts/'+p);if(!r.ok)throw Error(p+' failed');return r.json()};
const V=(...x)=>new T.Vector3(...x);

function grain(b,colors,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const p=c.getContext('2d');p.fillStyle=b;p.fillRect(0,0,512,512);
 for(let i=0;i<10380;i++){
  const x=seed(i*47+32)*512,y=seed(i*29+5)*512,r=seed(i*81+12);
  p.globalAlpha=.08+r*.21;p.fillStyle=colors[i%colors.length];p.fillRect(x,y,.33+r*2.37,.27+r*1.57);
 }
 for(let i=0;i<119;i++){
  const x=seed(i*807+72)*512,y=seed(i*649+1)*512; p.globalAlpha=.044+seed(i*343)*.072;p.fillStyle=colors[i%colors.length];p.beginPath();
  p.ellipse(x,y,8+seed(i*55)*48,5+seed(i*29)*28,i*2.39996,0,6.28);p.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);
 return new T.MeshStandardMaterial({map:t,roughness:.95});
}
const road=grain('#636f69',['#a7a28c','#3e4844','#6a6656','#7a817d'],[31,24]);road.roughness=night?.73:.92;
const floor=box(scene,road,0,-.12,-6,126,.24,71);floor.receiveShadow=true;floor.updateMatrixWorld(true);
const y2=mat('#b7a372',.89),y3=mat('#8b7d53',.89),seal=mat('#515a54',.94),iron=mat('#4c574e',.75,.55),rust=mat('#685f45',.83,.34),stone=mat('#73796d',.95),tone=['#857f64','#6b735b','#51594e'].map(c=>mat(c,.93));
function staging(){
 const g=new T.Group();
 const apron=grain('#716b5f',['#a6987c','#505650','#bb9f7b','#504c48'],[4,5]);
 const platform=box(scene,apron,20.12,.004,-6.15,8.02,.008,8.89);platform.receiveShadow=true;
 for(let i=0;i<10;i++){
  const z=-10.52+i*.882;
  for(const x of [16.19,24.06])box(g,stone,x,.028,z,.156,.056,.861);
 }
 for(let i=0;i<9;i++)box(g,tone[i%3],16.19+i*.983,.029,-10.52,.958,.058,.17);
 for(let i=0;i<10;i++){
  const x=16.39+i*.820,z=-10.23;
  if(i===5)continue;
  box(g,seal,x,.009,z,.66,.010,.063);
 }
 for(const x of [16.65,23.54]){
  for(let j=0;j<3;j++){
   const z=-9.89-j*.38;
   const o=box(g,y3,x,.010,z,.65,.012,.063);o.rotation.y=-.405;
  }
 }

 for(let i=0;i<24;i++){
  const x=-19.4+i*1.68,z=-4.9;
  if(i%4!==2)box(g,i%4===1?y3:y2,x,.011,z,.94-(i%3)*.076,.014,.085);
 }
 for(const x of [-8.48,8.48]){
  for(let i=0;i<23;i++){
   const z=-26+i*1.10;
   if(z>-5.01&&z<-4.73)continue;
   box(g,seed(i+x)>.64?y3:y2,x,.008,z,.10,.011,.63+seed(i*7)*.34);
  }
 }
 for(let i=0;i<85;i++){
  const x=seed(i*89+27)*91-44,z=seed(i*97+65)*50-41;
  const q=box(g,seal,x,.004,z,.24+seed(i*127+25)*1.61,.008,.012+seed(i*131+65)*.013);
  q.rotation.y=seed(i*9)*Math.PI;
 }
 for(const x of [-17.3,17.3])for(const z of [-.43,.47]){
  box(g,iron,x,.14,z,.304,.278,.36);
  box(g,rust,x,.285,z,.166,.061,.224);
 }
 for(let i=0;i<29;i++){
  const x=(i-14)*2.54,z=-36.4+seed(i*131+8107)*2.53;
  const p=box(g,tone[i%3],x,.055,z,2.48,.108,.39);p.rotation.y=seed(i*31)*.11;
 }
 for(let i=0;i<55;i++){
  const x=18.1+seed(i*31+22)*29,z=-17.8+seed(i*37+81)*5.8;
  const h=.038+seed(i*43+12)*.31;
  const sh=mesh(g,new T.ConeGeometry(.014+seed(i)*.047,h,5),tone[i%3],x,h*.37,z);sh.rotation.z=(seed(i*49)-.5)*.48;
 }
 const b=batch(g);
 b.traverse(o=>{if(o.isMesh)o.castShadow=false});scene.add(b);
}
function patina(building){
 const changed=new Set();
 building.traverse(o=>{
  const m=o.material;if(!m||changed.has(m)||!/(Clinker|Weathered seam copper|Recessed joint|Cast base)/.test(m.name))return;
  changed.add(m);
  m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 watchP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwatchP=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 watchP;
   float watchH(vec3 v){return fract(sin(dot(v,vec3(37.3,93.1,46.7)))*47519.46);}
   float watchN(vec3 x){vec3 v=floor(x),f=fract(x);f=f*f*(3.-2.*f);
   return mix(mix(mix(watchH(v),watchH(v+vec3(1,0,0)),f.x),mix(watchH(v+vec3(0,1,0)),watchH(v+vec3(1,1,0)),f.x),f.y),
   mix(mix(watchH(v+vec3(0,0,1)),watchH(v+vec3(1,0,1)),f.x),mix(watchH(v+vec3(0,1,1)),watchH(v+vec3(1,1,1)),f.x),f.y),f.z);}
   `).replace('#include <color_fragment>',`#include <color_fragment>
   float worn=watchN(watchP*vec3(11.,21.,11.))*.42+watchN(watchP*57.)*.37+watchN(watchP*174.)*.21;
   float streak=watchN(watchP*vec3(27.,4.,21.));
   diffuseColor.rgb*=.69+.49*worn+.11*streak;
   `);
  };
  m.customProgramCacheKey=()=> 'copperwatch-grain-1';
 });
}
function patch(){
 const t=document.createElement('canvas');t.width=t.height=256;const c=t.getContext('2d');
 const r=c.createRadialGradient(128,128,8,128,128,126);r.addColorStop(0,'rgba(236,147,66,.78)');r.addColorStop(.34,'rgba(206,133,62,.43)');r.addColorStop(1,'rgba(149,92,36,0)');
 c.fillStyle=r;c.fillRect(0,0,256,256);const map=new T.CanvasTexture(t);map.colorSpace=T.SRGBColorSpace;
 for(const [x,z,w,d] of [[20.45,-8.95,2.7,3.2],[18.36,-8.9,1.48,2.30],[21.82,-8.94,1.48,2.32]]){
  const p=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,opacity:night?.40:.12,depthWrite:false,blending:T.AdditiveBlending}));
  p.rotation.x=-Math.PI*.5;p.position.set(x,.017,z);scene.add(p);
 }
}
const fixed=(o,x,y,z,yaw=0,s=1)=>{
 o.position.set(x,y,z);o.rotation.y=yaw;o.scale.setScalar(s);
 o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});
 scene.add(o);o.updateMatrixWorld(true);return o;
};
const boxOf=o=>new T.Box3().setFromObject(o,true);
const diff=(a,b)=>Math.max(0,a.min.x-b.max.x,b.min.x-a.max.x,a.min.y-b.max.y,b.min.y-a.max.y,a.min.z-b.max.z,b.min.z-a.max.z);
async function main(){
 const fit=await read('e5b-alarm-gate-fit.json');
 if(fit.origins_world_xyz.north.join()!=='148,0,14'||fit.north_yaw_degrees!==180||fit.travel_per_leaf_m!==8.12)throw Error('North Gate layout changed');
 const [sample,house,light,fence,con,tree,tower]=await Promise.all([
 l.loadAsync(donor+'e5b-alarm-gate-pair-motion.glb'),f('./wsc-module-081-copper-watch-gatehouse.glb'),f('./wsc-prop-138-greyglass-watch-lantern.glb'),
 f(donor+'wsc-module-023-corrugated-yard-fence.glb'),f(donor+'wsc-prop-058-shipping-container.glb'),f(donor+'wsc-prop-046-conifer-tree-far.glb'),f(donor+'wsc-module-024-floodlight-tower.glb'),
 ]);
 const gate=fixed(sample.scene,0,0,0);
 const original=['AlarmLeafLeft','AlarmLeafRight'].map(n=>gate.getObjectByName(n));if(original.some(o=>!o))throw Error('Gate leaf not found');
 const building=fixed(house,20.12,0,-5.68),lights=[fixed(light,20.96,1.99,-7.75)];
 patina(building);
 const railAssets=[]; for(const n of [-1,1]) for(let i=0;i<10;i++)railAssets.push(fixed(fence.clone(true),n*(17.8+i*3.412),0,.64));
 fixed(tower,-21.8,0,7.1,.48);
 fixed(tower,25.4,0,8.82,-.48);
 const crate=(x,y,z,yaw,variant)=>{
  const o=con.clone(true);o.traverse(m=>{
   if(!m.isMesh)return;
   const a=m.material.clone(),c=a.color;
   if(c&&c.r>c.g*1.28&&c.r>c.b*1.45)c.lerp(new T.Color(['#756752','#667e75','#a08065'][variant]),[.48,.82,.52][variant]);
   m.material=a;
  });
  fixed(o,x,y,z,yaw);
 };
 for(const [x,y,z,a,n] of [[-27,0,10,0,1],[-22.6,0,11.7,0,2],[-22.6,2.54,11.7,0,1],[-19.23,0,12.2,0,0],[-11.9,0,19.5,1.55,2],[-5.7,0,21.0,1.55,1],[4.3,0,20.65,.01,1],[10.4,0,14.8,1.58,0],[13.2,0,14.32,1.58,2],[17.5,0,16.6,.02,0],[32.1,0,-2.42,.08,1]])crate(x,y,z,a,n);
 const ridgeHeight=(x,z)=>{
  const d=Math.max(0,z-24),fade=Math.min(1,d/22),cap=Math.exp(-(((d-28)/34)**2));
  return -.10+fade*cap*(7.1+3.2*Math.cos(x*.064+z*.07)+1.5*Math.cos(x*.127+z*.117)+.8*Math.sin(x*.53+z*.11));
 };
 const hills=new T.PlaneGeometry(266,112,142,79).rotateX(-Math.PI/2).translate(0,0,76);
 const pos=hills.attributes.position,col=[],lo=new T.Color('#445854'),hi=new T.Color('#73827c');
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=ridgeHeight(x,z);
  pos.setY(i,y);const c=lo.clone().lerp(hi,.38+.18*Math.sin(x*.22+z*.20)+.044*y);col.push(c.r,c.g,c.b);
 }
 hills.setAttribute('color',new T.Float32BufferAttribute(col,3));hills.computeVertexNormals();
 mesh(scene,hills,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));
 for(let i=0;i<25;i++){
  const x=-81+i*6.4,z=38+seed(i*731+66)*18;
  fixed(tree.clone(true),x,ridgeHeight(x,z)-.17,z,i*2.39996,.48+seed(i*399)*.53);
 }
 for(let i=0;i<41;i++)fixed(tree.clone(true),-95+i*4.42,0,24+seed(i*600+34)*14,i*2.3999,.61+seed(i*16)*.53);
 staging();patch();
 const warm=new T.PointLight('#ffc472',night?5.5:3.2,8.4,2);warm.position.set(21.04,2.16,-8.57);scene.add(warm);
 for(const x of [18.52,21.74]){
  const o=new T.PointLight('#ec9748',night?5.1:1.62,6.3,2);o.position.set(x,1.9,-8.13);scene.add(o);
 }
 const clip=sample.animations.find(o=>o.name==='Alarm_gate_close');
 if(!clip||Math.abs(clip.duration-2.4)>1e-6)throw Error('Gate clip changed');
 const mixer=new T.AnimationMixer(gate),a=mixer.clipAction(clip);
 a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;a.play();
 const stage=phase=>{a.paused=false;a.enabled=true;mixer.setTime(clip.duration*phase);gate.updateMatrixWorld(true)};
 const adds=[building,...lights].map(boxOf);
 let minGap=Infinity,poseChecks=0;
 const ray=new T.Raycaster(),forward=V(0,0,1),down=V(0,-1,0);
 const shot=phase=>{
  stage(phase);const A=boxOf(original[0]),B=boxOf(original[1]);
  return B.min.x-A.max.x;
 };
 for(let i=0;i<=288;i++){
  stage(i/288);for(const leaf of original)for(const o of adds){minGap=Math.min(minGap,diff(boxOf(leaf),o));poseChecks++;}
 }
 const openGap=shot(0),halfGap=shot(.5),closedGap=shot(1);
 stage(0);
 let openRayHits=0,floorHits=0;
 for(let i=0;i<31;i++){
  const x=-7.5+i*.50;
  for(let j=0;j<11;j++){
   ray.set(V(x,.18+j*.243,-2.75),forward);ray.far=5.5;
   if(ray.intersectObjects([...original,building,...lights,...railAssets],true).length)openRayHits++;
  }
  for(let j=0;j<13;j++){
   ray.set(V(x,3.1,-6+j),down);ray.far=5.5;
   const h=ray.intersectObject(floor,true)[0];if(h&&Math.abs(h.point.y)<1e-6)floorHits++;
  }
 }
 const phase=view==='approach'?0:view==='pocket'?.5:0;stage(phase);
 window.copperWatchProof=()=>({view,origin:fit.origins_world_xyz.north,yawDegrees:fit.north_yaw_degrees,phase,
  localGatehouse:[20.12,0,-5.68],gatehouseAtWorld:[127.88,0,19.68],poses:289,poseChecks,openGap:+openGap.toFixed(4),halfGap:+halfGap.toFixed(4),closedGap:+closedGap.toFixed(4),
  minBoxGap:+minGap.toFixed(4),openApertureRays:341,openRayHits,floorHits});
 renderer.render(scene,camera);
 document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;throw e});
