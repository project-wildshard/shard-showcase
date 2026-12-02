import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 approach:[[[71.8,3.4,95.5],[84.9,3.14,112.8]],[[76.1,3.2,96.6],[84.7,3.2,112.9]]],
 split:[[[90.3,17.8,96.3],[84,1.1,117]],[[86.1,17.1,97.8],[85,1.75,116.1]]],
 enamel:[[[82.7,2.72,102.7],[84.4,1.95,107.7]],[[84.15,2.60,98.25],[84.12,2.59,109.5]]]
};
const night=view==='enamel';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='enamel'?58:65):view==='enamel'?51:view==='split'?62:55,innerWidth/innerHeight,.057,190);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=night?1.02:1.11;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#849fa4');scene.fog=new T.FogExp2(night?'#41566a':'#889590',night?.0122:.0085);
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
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(43,26,75);sun.target.position.set(84,0,116);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(102,15,133);scene.add(rim);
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
const asph=grain('#625e51',['#817b62','#494840','#716759','#736d61'],[31,43]);asph.roughness=night?.63:.89;
const road=grain('#4b514b',['#545e5c','#6c695d','#393e41','#7e765f'],[6,8]);road.roughness=night?.52:.81;
const platform=grain('#87816a',['#aca389','#6a6351','#9a917d','#777563'],[6,8]);
const pebbled=grain('#6a6654',['#625d4f','#756f59','#62674c','#81775e'],[12,12]);
const wet=mat('#404c4b',.5,.19),joint=mat('#464941',.92),iron=mat('#404d4c',.69,.49);
const strip=mat('#9a8a68',.9),brass=mat('#978052',.69,.39),cyan=mat('#62988e',.70,.22),ochre=mat('#b18b50',.84,.12);
const stone=['#7d745e','#746d5a','#777060','#847860'].map(c=>mat(c,.94));
const glass=mat('#eeaf6e',.40,.07);glass.emissive.set('#ffb166');glass.emissiveIntensity=night?1.1:.3;
function add(o,x,y,z,a=0,k=1,sh=true){
 o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(k);o.traverse(n=>{if(n.isMesh){n.castShadow=sh;n.receiveShadow=true;}});scene.add(o);o.updateMatrixWorld(true);return o;
}
function cover(){
 const d=new T.Group(),sprig=new T.Group();
 const palette=['#4e5142','#626348','#676747','#5c6953'].map(c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:1}));
 const v=new T.BufferGeometry();v.setAttribute('position',new T.Float32BufferAttribute([-.022,0,0,.028,0,0,.042,.25,.042,.018,.27,.051,.075,.46,.10],3));
 v.setIndex([0,1,2,0,2,3,3,2,4]);v.computeVertexNormals();
 for(let i=0;i<1120;i++){
  const x=12+seed(i*83+64)*146,z=71+seed(i*32+79)*69;
  if(Math.abs(x-62)<10||Math.abs(x-108)<10||x>74&&x<97&&z>99||x>39&&x<121&&z>115)continue;
  if(Math.cos(x*.64+z*.39)+Math.sin(z*.61-x*.23)<-.13)continue;
  for(let j=0;j<3;j++){
   const q=mesh(sprig,v,palette[(i+j)%4],x+(seed(i*99+j)-.5)*.3,-.038,z+(seed(i*17+j*11)-.5)*.3);
   q.scale.setScalar(.21+.75*seed(i*33+j*71));q.rotateY(seed(i*73+2*j)*6.28);
  }
 }
 const s=batch(sprig);s.traverse(m=>{if(m.isMesh)m.castShadow=false;});scene.add(s);
 // Two fresh approaches stop at the original donor pavers. Median lies completely outside both 16 m route volumes.
 for(const x of [62,108]){
  const b=box(scene,road,x,-.073,103.01,16,.146,24.02);b.receiveShadow=true;
  const curb=q=>box(d,stone[2],q,.051,102.98,.176,.124,24.06);
  curb(x-8.12);curb(x+8.12);
  for(const h of [-1,1])for(let i=0;i<12;i++){
   const z=92.78+i*1.9;box(d,x===62?cyan:ochre,x+h*7.42,.007,z,.174,.014,1.13);
  }
 }
 const g=box(scene,platform,84,.046,111.05,17.74,.092,9.59);g.receiveShadow=true;
 for(const x of [75.14,92.86])box(d,joint,x,.096,111.05,.128,.014,9.64);
 for(let i=0;i<13;i++){
  const x=75.89+i*1.355;
  box(d,stone[i%4],x,.085,106.23,1.31,.16,.246);
  box(d,joint,x,.109,108.34,1.294,.005,.031);
  box(d,joint,x,.109,112.03,1.294,.005,.031);
  box(d,joint,x,.109,114.44,1.294,.005,.031);
 }
 // Slightly worn stripe, shallow marker beds and grated rain channels.
 for(const z of [104.55,116.21])for(let i=0;i<25;i++){
  const x=75.65+i*.695;box(d,iron,x,.019,z,.66,.029,.142);
  for(let j=0;j<3;j++)box(d,joint,x-.19+j*.194,.039,z,.021,.009,.133);
 }
 for(const x of [72.8,95.57]){
  const a=box(d,joint,x,.10,111.43,1.43,.19,7.9);a.rotation.y=(x<84?-.08:.084);
  for(let i=0;i<4;i++){
   const z=108.28+i*1.81,h=.16+seed(i+x)*.13;
   box(d,stone[i%4],x+(x<84?-.1:.1)*(i-2),h*.5+.14,z,1.13,h,1.61);
  }
 }
 for(const x of [74.1,94.01]){
  for(const z of [106.24,115.91]){
   box(d,stone[1],x,.18,z,.71,.35,.65);
   box(d,iron,x,.53,z,.41,.46,.37);
   box(d,glass,x,.765,z,.31,.12,.25);
   box(d,brass,x,.843,z,.35,.062,.29);
  }
 }
 for(const [x,z] of [[76.2,117.4],[92.2,117.9],[76.1,103.7],[92.0,103.6]]){
  const q=box(scene,wet,x,-.020,z,1.16,.006,.39);q.rotation.y=seed(z)*6.28;
 }
 scene.add(batch(d));
}

async function main(){
 const L=await read('wsc-scene-007-forecourt.json'),C=await read('wsc-scene-007-c1-loading.json');
 const a=await read('wsc-scene-009-round5-atlas.json');
 if(L.origin_world_xyz.join()!=='80,0,132'||a.surface.zones['08F'].geometry.join()!=='40,120,123,142'||L.se_wall_z!==122||L.se_openings_x.flat().join()!=='54,70,100,116')throw Error('Atlas anchors differ');
 const [fore,c1,roof,sign,crate,container,shed]=await Promise.all([
  f(donor+'wsc-scene-007-forecourt.glb'),f(donor+'wsc-scene-007-c1-loading-yard.glb'),
  f('./wsc-module-087-switchglass-canopy.glb'),f('./wsc-prop-142-split-lane-wayfinder.glb'),
  f(donor+'haul-crate.glb'),f(donor+'wsc-prop-058-shipping-container-far.glb'),f(donor+'wsc-prop-054-yard-shed.glb')
 ]);
 const ground=box(scene,asph,86,-.142,122,223,.238,163);ground.receiveShadow=true;
 const far=box(scene,pebbled,86,-.222,172,288,.331,295);far.receiveShadow=true;
 add(fore,...L.origin_world_xyz);add(c1,...C.origin_world_x_y_z);
 add(roof,84,.093,111.45);add(sign,84,.094,107.85);
 cover();
 for(const [i,[x,z,a,sc]] of [[35,109,-.12,1],[39,112,.06,1],[31,124,-.15,1],[126,102,1.47,1],[130,109,1.49,1],[144,118,1.31,1]].entries()){
  add(container.clone(true),x,0,z,a,sc,i<4);
  if(i===2||i===4)add(container.clone(true),x+.22,2.535,z+.24,a+.037,sc);
 }
 for(const [x,z,a] of [[41,104,.19],[128,113,-.12],[29,135,-.13],[143,150,.12],[104,153,1.57]])add(shed.clone(true),x,0,z,a,1);
 for(let i=0;i<12;i++){
  const x=41+seed(i*179+12)*9,z=115+seed(i*75+66)*9;
  add(crate.clone(true),x,0,z,seed(i*49)*6.28,.86+seed(i*41)*.24);
 }
 for(let i=0;i<9;i++){
  const x=120+seed(i*179+38)*12,z=110+seed(i*74+42)*8;
  add(crate.clone(true),x,0,z,seed(i*97)*6.28,.83+seed(i*43)*.23);
 }
 if(night){
  const p1=new T.PointLight('#ffd0a2',7.2,10,1.85);p1.position.set(81.5,3.45,109.1);
  const p2=new T.PointLight('#78c5c7',11.1,14,2);p2.position.set(87.8,4.15,111.3);
  scene.add(p1,p2);
 }
 scene.updateMatrixWorld(true);
 const collisionStudy=scene.children.filter(o=>o!==sky);
 const ray=new T.Raycaster(),through=V(0,0,1),down=V(0,-1,0);
 const mins=[],surfacePairs=[];
 ray.far=12;
 for(const [lo,hi] of L.se_openings_x){
  let xh=0,onlyPrior=0,miss=[];
  for(let i=0;i<31;i++)for(const y of [.27,.82,1.55,2.30,3.55]){
   const x=lo+.10+(hi-lo-.20)*i/30;
   ray.set(V(x,y,113.56),through);const a=ray.intersectObjects([fore],true),b=ray.intersectObjects(collisionStudy,true);
   if(!a.length)onlyPrior++;if(!b.length)xh++;else if(miss.length<8)miss.push([x,y,b[0].object.name,b[0].object.material?.name,b[0].object.parent?.name,b[0].object.parent?.position.toArray(),b[0].object.geometry?.type,b[0].point.toArray()]);
  }
  if(xh!==155||xh!==onlyPrior)throw Error('Opening clearance changed '+xh+' vs '+onlyPrior+' '+JSON.stringify(miss));
  mins.push({archived:[lo,hi],samples:xh});
 }
 for(let i=0;i<7;i++){
  const x=59.00+i;
  const w=fore.children.filter(o=>o.name.startsWith('C1_grade_and_edge_strips')&&o.material?.name==='Warm forecourt concrete'),e=c1.children.filter(o=>/^Entry_terrace_(datum|panels)/.test(o.name));
  if(w.length!==1||e.length<2)throw Error('C1 support groups missing');
  for(const [model,z] of [[w,141.995],[e,142.005]]){
   ray.set(V(x,6,z),down);ray.far=7;const hit=ray.intersectObjects(model,true).shift();if(!hit)throw Error('C1 sample floor missing');
   surfacePairs.push(hit.point.y);
  }
 }
 const seam=[];
 for(let i=0;i<7;i++)seam.push(Math.abs(surfacePairs[2*i]-surfacePairs[2*i+1]));
 const bs=new T.Box3().setFromObject(roof,true);
 camera.updateMatrixWorld(true);
 const eastLeft=V(108,2,122).project(camera).x<V(62,2,122).project(camera).x;
 if(!eastLeft)throw Error('Wayfinder perspective has reversed');
 const midClear=Math.min(bs.min.x-70,100-bs.max.x);
 const p={view,sceneOrigin:L.origin_world_xyz,gauntletOpeningRays:mins,c1FloorSamples:surfacePairs.length,
  c1SeamMax_mm:+(Math.max(...seam)*1000).toFixed(3),c1Entrance:L.ramp_center_x,wayfindingSouthFacing:{screenLeft:'Titan Road / east',screenRight:'C1 Loading / west'},
  runBoardUnchanged:L.run_board_xz,roofSize_m:bs.getSize(V()).toArray().map(x=>+x.toFixed(3)),roofClearFromEitherLane_m:+midClear.toFixed(3)};
 if(midClear<4||p.c1SeamMax_mm>19)throw Error(JSON.stringify(p));
 renderer.render(scene,camera);window.switchProof=()=>p;document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
