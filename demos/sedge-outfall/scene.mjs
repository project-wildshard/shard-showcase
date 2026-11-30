import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed,headwall,reeds} from './kit.mjs';
const params=new URLSearchParams(location.search),view=params.get('view')??'outlet';
const scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.05,150),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.19;r.setPixelRatio(Math.min(1.5,devicePixelRatio));
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;document.body.append(r.domElement);
scene.fog=new T.FogExp2('#a6bec3',.025);
const sky=new Sky();sky.scale.setScalar(130);
const S=sky.material.uniforms;S.sunPosition.value.set(-30,26,16);S.rayleigh.value=1.62;S.turbidity.value=3.61;S.mieCoefficient.value=.012;scene.add(sky);
scene.add(new T.HemisphereLight('#dce8ed','#aaa08d',1.52));
const sun=new T.DirectionalLight('#ffdfae',2.65);sun.position.set(-13,15,9);sun.target.position.set(0,0,-3);scene.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,far:58});sun.shadow.normalBias=.038;
const concrete=['#817e6c','#898274','#989081','#787b70'].map(c=>mat(c,.84));
const rock=['#797666','#7c7a65','#63695e','#8c8572','#777762'].map(c=>mat(c,.95));
const foliage=['#647050','#758059','#576f51','#828357'].map(c=>mat(c,.92));
const brick=['#795a4a','#8e6653','#944e37','#766056'].map(c=>mat(c,.89,.06));
const dark=mat('#3b4e4a',.84,.25),joint=mat('#3e4844',.88,.12),iron=mat('#435856',.67,.57),rust=mat('#9c6945',.66,.44);
const t=document.createElement('canvas');t.width=t.height=256;
const tc=t.getContext('2d');tc.fillStyle='#888';tc.fillRect(0,0,256,256);
for(let i=0;i<9800;i++){
 const v=Math.floor(seed(i*41+3)*170+43);tc.fillStyle='rgb('+v+','+v+','+v+')';tc.globalAlpha=.23+seed(i*13)*.52;
 tc.fillRect(seed(i*31)*256,seed(i*37)*256,.5+seed(i*29)*4,.5+seed(i*73)*2);
}
const grain=new T.CanvasTexture(t);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.anisotropy=8;
for(const m of [...concrete,...rock,...brick]){m.bumpMap=grain;m.bumpScale=.044}
const d=new T.Group(),deck=new T.Group();
const out=headwall();out.position.set(0,-.77,-6.5);scene.add(out);
const L=new GLTFLoader();
const tank=(await L.loadAsync('../../public/assets/wildshard-art/wsc-prop-041-industrial-tank.glb')).scene;
for(const [x,z,angle] of [[-5.65,-14.7,.3],[7.78,-16.8,-.32]]){
 const o=tank.clone(true);o.position.set(x,.2,z);o.rotation.y=angle;scene.add(o);
}
box(d,joint,0,-1.03,1.05,29,.3,38);
const banks=(z)=>3.20+.19*Math.sin(z*.78)+.095*z;
for(const s of [-1,1]){
 for(let k=0;k<47;k++){
  const z=k*.505-7.6,x=s*(banks(z)+.48);
  const o=box(d,rock[k%5],x,-.28,z,1.31,.59,.476+seed(k*61)*.021);o.rotation.y=(seed(k*33)-.5)*.17;
  box(d,concrete[(k+1)%4],x+s*.44,.015,z,.43,.18,.489);
  if(k%3!==0){
   const b=mesh(d,new T.DodecahedronGeometry(1,0),rock[(k*3)%5],x-s*(.64+.23*seed(k)), -.57,z+.113);
   b.scale.set(.28+.23*seed(k*2),.126+.11*seed(k*4),.47);b.rotation.z=seed(k*3)*1.38;
  }
 }
 // Immutable continuity reference from the Plumb Intake study, now terminating at a local header.
 box(d,iron,s*7.64,.02,-11.1,.68,.10,14.2);
 for(let k=0;k<52;k++)box(d,k%7?iron:rust,s*7.64,.09,-17.98+k*.265,.55,.042,.04);
 for(let k=0;k<7;k++){
  const x=s*(4.25+k*.505);box(d,brick[k%4],x,.29,-7.06,.49,1.54,.58);
  box(d,concrete[k%4],x,1.12,-7.08,.50,.14,.61);
 }
 for(let j=0;j<8;j++){
  const z=-5.77+j*2.58;
  rod(d,iron,[s*5.63,.12,z],[s*5.63,.88,z],.034,.027,7);
  box(d,rust,s*5.63,.13,z,.17,.045,.19);
  if(j<7)for(const y of [.47,.84])rod(d,y>.7?rust:iron,[s*5.63,y,z],[s*5.63,y,z+2.58],.033,.033,7);
 }
 for(let k=0;k<9;k++){
  const x=s*(4.46+k*.605);
  box(deck,concrete[k%4],x,-.072,2.56,.611,.144,19.64);
  for(let u=0;u<22;u++){
   const z=-6.96+u*.885;
   const o=box(d,concrete[(k+u)%4],x,.012,z,.576,.033,.849);
   if(k%4===1)o.rotation.y=(seed(k*91+u)-.5)*.015;
  }
 }
 for(let i=0;i<170;i++){
  const x=s*(9.43+seed(i*81+s)*13),z=-10+seed(i*33+43)*32;
  const o=mesh(d,new T.IcosahedronGeometry(1,0),foliage[i%4],x,-.53+.45*seed(i*91),z);o.scale.set(.9+.58*seed(i*34),.25+.77*seed(i*40),.51+.7*seed(i*23));
 }
}
for(let i=0;i<7;i++){
 const x=(i-3)*3.64;
 box(d,brick[i%4],x,1.79,-19.38,3.62,4.52,.62);
 box(d,brick[(i+1)%4],x,2.35,-19.67,3.59,3.4,.31);
 box(d,concrete[i%4],x,4.14,-19.36,3.63,.2,.75);
 if(i%2===0){
  box(d,dark,x,2.54,-19.033,1.84,1.04,.093);
  for(let k=0;k<6;k++)box(d,k%2?iron:rust,x+(k-2.5)*.28,2.54,-18.983,.235,.91,.020);
  for(const y of [2.09,2.54,2.99])box(d,joint,x,y,-18.967,1.8,.035,.06);
 }
 box(d,concrete[(i+3)%4],x-1.73,2.08,-18.94,.19,4.03,.28);
 box(d,rock[i%5],x,3.48,-18.975,3.58,.083,.196);
 for(let j=0;j<5;j++)box(d,brick[(i+j)%4],x+(.15+i%2*.3),.56+j*.224,-19.051,3.15,.205,.036);
}
for(const x of [-11,-6.2,7.1,10]){
 const h=2.3+Math.abs(x*.24);
 rod(d,dark,[x,0,-17],[x,h,-17],.17,.17,12);rod(d,rust,[x,h-.25,-17],[x,h,-17],.22,.22,12);
}
for(const s of [-1,1]){
 const points=[[s*7.64,.16,-9.4],[s*7.64,.54,-10],[s*7.58,1.97,-11.32],[s*6.75,2.39,-12.88],[s*4.9,2.4,-14.1]].map(p=>new T.Vector3(...p));
 mesh(d,new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.117,10,false),iron);
 for(const t of [.09,.26,.41,.57,.73,.90]){
  const path=new T.CatmullRomCurve3(points),a=path.getPoint(t),b=path.getTangent(t).multiplyScalar(.047);
  rod(d,rust,a.clone().sub(b).toArray(),a.add(b).toArray(),.151,.151,10);
 }
}
for(let i=0;i<66;i++){
 const x=(seed(i*301+5)-.5)*66,z=-23-seed(i*19+14)*23, h=2.9+seed(i*43)*6.2;
 rod(d,rock[i%5],[x,-1,z],[x,h*.53,z],.12,.038,7);
 for(let k=0;k<4;k++){
  const o=mesh(d,new T.ConeGeometry(h*(.29-.044*k),h*(.49-.052*k),7),foliage[(i+k)%4],x,h*(.24+.139*k),z);
  o.rotation.y=i*.63+k*.57;
 }
}
const stand=mat('#7c846d',.95);
box(d,stand,0,-1.24,4,85,.24,81);
const bridge=new T.Group();
const xLen=9.22,z0=5.69;
box(bridge,iron,0,-.105,z0,xLen,.21,2.04);
for(let k=0;k<20;k++)box(d,concrete[(k*3)%4],-4.35+k*.457,.012,z0,.434,.025,1.94);
for(const s of [-1,1]){
 const z=z0+s*.98;
 for(let k=0;k<=6;k++){
  const x=(k-3)*1.49;rod(d,iron,[x,.025,z],[x,.85,z],.046,.042,8);
  box(d,rust,x,.036,z,.144,.05,.144);
 }
 for(const h of [.46,.84])rod(d,h>.7?rust:iron,[-4.5,h,z],[4.5,h,z],.044,.044,9);
}
const sets=[0,1,2,3].map(reeds);
for(let i=0;i<155;i++){
 const s=i%2?-1:1,z=-5.22+seed(i*31+37)*20.78;
 if(Math.abs(z-z0)<1.36)continue;
 const x=s*(banks(z)-.49-seed(i*351)*.87);
 if(z<-3.2&&Math.abs(x)<2.6)continue;
 const b=sets[i%4].clone();b.position.set(x,-.65-.09*seed(i*34),z);b.rotation.y=i*2.3999;b.scale.setScalar(.51+seed(i*127+10)*.65);d.add(b);
}
const D=batch(d),deckMesh=batch(deck),bridgeMesh=batch(bridge);
scene.add(D,deckMesh,bridgeMesh);
const waterMaterial=new T.ShaderMaterial({
 uniforms:{tick:{value:0}},
 vertexShader:`varying vec3 pt; void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 pt; uniform float tick;
 void main(){
 vec2 p=pt.xz;
 float v=sin(p.y*8.9+p.x*1.1+sin(p.x*8.1+p.y*.83)*.35-tick*2.6);
 float u=sin(p.x*13.4+p.y*3.6+sin(p.y*1.22)*2.1+tick*.83);
 float highlights=pow(.5+.5*v,15.)*(.39+.44*sin(p.x*66.+p.y*11.)*.5+.12*u);
 float sheet=.5+.5*sin(p.x*.37+p.y*.43+u*.02);
 vec3 c=mix(vec3(.052,.121,.105),vec3(.176,.306,.255),sheet);
 c+=vec3(.20,.232,.191)*highlights;
 float crest=exp(-abs(p.y+5.90)*2.8)*smoothstep(.55,1.,sin(22.*p.x+p.y*18.-tick*4.3))*.32;
 c+=vec3(.30,.36,.31)*crest;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const wp=[],wi=[];
for(let i=0;i<=96;i++){const z=-6.52+i*.257;for(const s of [-1,1])wp.push(s*(banks(z)+.025),-.58,z);if(i<96){const a=2*i;wi.push(a,a+2,a+1,a+1,a+2,a+3)}}
const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(wp,3));wg.setIndex(wi);mesh(scene,wg,waterMaterial);
scene.updateMatrixWorld(true);
const ray=new T.Raycaster(),v=(...a)=>new T.Vector3(...a);
let deckHits=0,bridgeHits=0,deckProbes=0,bridgeProbes=0;
for(const s of [-1,1])for(let i=0;i<44;i++)for(let j=0;j<7;j++){
 ray.set(v(s*(6.08+j*.327),1,-5.92+i*.39),v(0,-1,0));deckHits+=+!!ray.intersectObject(deckMesh,true).length;deckProbes++
}
for(let i=0;i<=44;i++)for(let j=0;j<9;j++){
 ray.set(v(-4.33+i*.197,1,z0-.8+j*.20),v(0,-1,0));bridgeHits+=+!!ray.intersectObject(bridgeMesh,true).length;bridgeProbes++
}
const poses={
 outlet:[[-6.07,2.61,2.76],[-.49,.78,-5.6]],
 bank:[[2.48,1.13,3.6],[1.3,.32,-2.9]],
 crossing:[[5.23,3.25,9.23],[-1.8,.43,5.58]]
};
function render(){
 cam.position.set(...poses[view][0]);cam.lookAt(...poses[view][1]);cam.aspect=innerWidth/innerHeight;
 cam.fov=cam.aspect<.8?72:55;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(scene,cam);
}
addEventListener('resize',render);render();
window.outfallTick=t=>{waterMaterial.uniforms.tick.value=t;r.render(scene,cam)};
window.outfallProof=()=>({view,deckProbes,deckHits,bridgeProbes,bridgeHits,clipWidthMeters:9.22,preservedChannelX:[-7.64,7.64],clock:waterMaterial.uniforms.tick.value,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
if(params.get('run')==='1'){const update=t=>{window.outfallTick(t/1000);requestAnimationFrame(update)};requestAnimationFrame(update)}
