import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,anchor,vent,rod,seed} from './kit.mjs';

const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.05,210);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.015;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(renderer.domElement);
scene.fog=new T.FogExp2('#b8aea3',.0142);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
scene.environment=pm.fromScene(env,.13).texture;scene.environmentIntensity=.47;env.dispose();pm.dispose();
const sky=new T.Mesh(new T.SphereGeometry(165,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.55);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);vec2 q=d.xz/(.16+e)*2.21;vec3 b=mix(vec3(.64,.55,.48),vec3(.084,.181,.295),smoothstep(0.,.85,sqrt(e)));
 float a=n(q*.61)*.43+n(q*1.55)*.31+n(q*3.05)*.16+n(q*7.04)*.10;
 float m=smoothstep(.57,.68,a)*smoothstep(.04,.24,e);
 vec3 c=mix(vec3(.24,.31,.37),vec3(.88,.68,.51),smoothstep(.48,.76,a));
 gl_FragColor=vec4(mix(b,c,m*.88),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
const hemi=new T.HemisphereLight('#c0d5fd','#926e57',.94);
const sun=new T.DirectionalLight('#ffd29c',2.52);sun.position.set(22,31,-31);sun.target.position.set(16,14,3);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-39,right:39,top:36,bottom:-33,near:1,far:115});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;sun.shadow.bias=-.00015;scene.add(hemi,sun,sun.target);

const A=new T.Vector3(0,18,0),B=new T.Vector3(22,18,-1),D=B.clone().sub(A),L=D.length();
const U=D.clone().normalize(),P=new T.Vector3(-U.z,0,U.x);
const yaw=-Math.atan2(U.z,U.x);
const shell=mat('#485b52',.79,.49),weather=mat('#637365',.72,.39),roof=mat('#615b49',.87,.36);
const oldMetal=mat('#3b4540',.64,.55),curb=mat('#9f7c4f',.66,.41),bronze=mat('#a68050',.74,.32),panel=mat('#303d38',.81,.43);
const boards=['#77533c','#8b6143','#aa794f','#865b42','#966544'].map(c=>mat(c,.86,.04));
const hemp=mat('#a48b69',.94),crease=mat('#503929',.91),alga=mat('#60634e',.94);
const lampGlow=new T.MeshStandardMaterial({color:'#f0be6a',roughness:.63,emissive:'#e99c41',emissiveIntensity:2.1});
function surfaceMap(shellStyle){
 const c=document.createElement('canvas');c.width=c.height=768;
 const k=c.getContext('2d');
 k.fillStyle=shellStyle?'#acb2a1':'#9c947d';k.fillRect(0,0,768,768);
 for(let i=0;i<13000;i++){
  const h=seed(i*17+5),x=seed(i*37+3)*768,y=seed(i*41+11)*768;
  k.fillStyle=i%2?'#34342c':'#deca9d';k.globalAlpha=.025+h*.13;
  k.fillRect(x,y,.5+h*1.95,shellStyle?3+h*23:.5+h*1.5);
 }
 for(let i=0;i<250;i++){
  const h=seed(i*11+7),x=seed(i*13+71)*768,y=seed(i*19+61)*768;
  k.fillStyle=i%2?'#d8cfb2':'#514a3d';k.globalAlpha=.065+h*.07;
  k.beginPath();k.ellipse(x,y,2+h*22,2+h*(shellStyle?50:13),0,0,Math.PI*2);k.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
 t.repeat.set(shellStyle?7:5,shellStyle?2:5);return t;
}
shell.map=surfaceMap(true);shell.color.set('#61776b');
roof.map=surfaceMap(false);roof.color.set('#83775e');
const construction=new T.Group(),deck=[],fixtures=[];
function mesh(g,geo,m,x,y,z){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;
}
function v(x,y,z){return [x,y,z]}
function point(t,w=0,up=0){
 const p=A.clone().addScaledVector(D,t).addScaledVector(P,w);
 p.y=Math.fround(18-.65*4*t*(1-t)+up);return p;
}
function rail(g,m,a,b,r){
 return rod(g,m,a.toArray(),b.toArray(),r,r,9);
}
const deckCollision=new T.Group();scene.add(deckCollision);deckCollision.visible=false;
for(let i=0;i<54;i++){
 const u=(i+.5)/54,p=point(u,0,-.073),b=box(construction,boards[Math.floor(seed(i+181)*boards.length)],p.x,p.y,p.z,L/54-.026,.146,1.60);
 b.rotation.y=yaw;
 const col=box(deckCollision,oldMetal,p.x,p.y,p.z,L/54-.026,.146,1.60);col.rotation.y=yaw;deck.push(col);
 for(const end of [-1,1]){
  const q=point(u,end*.675,.0012);
  rod(construction,oldMetal,v(q.x,q.y-.005,q.z),v(q.x,q.y+.006,q.z),.020,.017,6);
 }
 if(i%2===0){
  const q=point(u,(seed(i*28+7)-.5)*.9,.002);
  box(construction,crease,q.x,q.y,q.z,L/54*.61,.003,.009+seed(i*38)*.011).rotation.y=yaw+.005*(i%3-1);
 }
}
for(const s of [-1,1]){
 for(let k=0;k<54;k++){
  const p=point(k/54,s*.894,1.12),q=point((k+1)/54,s*.894,1.12);
  rail(construction,hemp,p,q,.050);
  rail(construction,crease,point(k/54,s*.755,-.134),point((k+1)/54,s*.755,-.134),.044);
  if(k%3===0)rail(construction,hemp,p,point(k/54,s*.77,-.046),.023);
 }
}
const tank={x:38,z:-1,r:16,deckY:18};
mesh(construction,new T.CylinderGeometry(15.96,15.96,17.7,96),shell,tank.x,8.85,tank.z);
mesh(construction,new T.CylinderGeometry(16,16,.30,96),roof,tank.x,17.85,tank.z);
for(const y of [.64,5.8,11.6,17.65])mesh(construction,new T.CylinderGeometry(16.025,16.025,.157,96,1,true),oldMetal,tank.x,y,tank.z);
for(let i=0;i<38;i++){
 const a=i*Math.PI*2/38,x=tank.x+15.99*Math.cos(a),z=tank.z+15.99*Math.sin(a);
 rod(construction,i%3===0?weather:oldMetal,[x,.25,z],[x,17.69,z],.054,.055,7);
}
for(let i=0;i<64;i++){
 const a=i*Math.PI/32,b=(i+1)*Math.PI/32;
 if(Math.max(Math.abs(a-Math.PI),Math.abs(b-Math.PI))<.205)continue;
 const at=(t,y)=>[tank.x+15.66*Math.cos(t),y,tank.z+15.66*Math.sin(t)];
 for(const y of [18.48,19.075])rod(construction,oldMetal,at(a,y),at(b,y),.039,.043,7);
 if(i%2===0)rod(construction,oldMetal,at(a,18),at(a,19.134),.058,.068,7);
 for(let j=0;j<2;j++){
  const v0=at(a,18.029),v1=at(b,18.029);
  if(j===0)rod(construction,curb,v0,v1,.032,.032,6);
 }
}
for(let i=-5;i<=5;i++){
 const z=i*2.64-1,length=2*Math.sqrt(Math.max(0,tank.r**2-(z+1)**2))-.12;
 box(construction,i%3===0?curb:panel,tank.x,18.002,z,length,.012,.042);
}
box(construction,panel,-4.5,17.48,.15,9.0,1.0,6.8);
box(deckCollision,oldMetal,-4.5,17.90,.15,9,.20,6.8);
for(let i=0;i<5;i++)box(construction,bronze,-4.5,17.993,(i-2)*1.29,8.91,.014,.048);
for(const x of [-8.4,-2.3])for(const z of [-2.67,2.72]){
 box(construction,oldMetal,x,8.8,z,.49,16.88,.51);
 box(construction,curb,x,15.96,z,.81,.44,.79);
}
for(const z of [-2.67,2.72]){
 rod(construction,weather,[-8.4,13.2,z],[-2.3,3.1,z],.14,.15,6);
 rod(construction,weather,[-2.3,13.2,z],[-8.4,3.1,z],.14,.15,6);
 for(const x of [-8.7,-7.3,-5.9,-4.5,-3.1,-1.7,-.38])rod(construction,oldMetal,[x,18,z],[x,19.13,z],.055,.055,7);
 for(const y of [18.42,19.13])rod(construction,bronze,[-8.7,y,z],[-.38,y,z],.048,.049,7);
}
for(const t of [0,1]){
 const p=point(t,0,-.058);
 const o=box(construction,boards[2],p.x,p.y,p.z,.65,.14,1.60);o.rotation.y=yaw;
 const c=box(deckCollision,oldMetal,p.x,p.y,p.z,.65,.14,1.60);c.rotation.y=yaw;deck.push(c);
}
function fixture(model,x,y,z,r){
 const g=model.clone(true);g.position.set(x,y,z);g.rotation.y=r;scene.add(g);fixtures.push(g);return g;
}
const shoe=anchor(),cowl=vent();
fixture(shoe,-.16,18,0,Math.PI/2+yaw);
fixture(shoe,22.16,18,-1,-Math.PI/2+yaw);
for(const [x,z,r] of [[27.3,-4.6,.34],[29.6,3,-.12],[36.2,-5.12,.32]])fixture(cowl,x,18.012,z,r);
for(const [x,z] of [[-.33,-1.45],[-.35,1.34],[22.28,-2.44],[22.25,.45],[29,-5],[34,4.7],[39,-5.5]]){
 rod(construction,oldMetal,[x,18,z],[x,19.14,z],.047,.042,8);
 box(construction,oldMetal,x,19.116,z,.23,.38,.227);
 box(construction,lampGlow,x,19.118,z,.189,.203,.247);
 box(construction,bronze,x,19.313,z,.273,.062,.273);
 const glow=new T.PointLight('#ffbf77',13,5.3,1.75);glow.position.set(x,19.17,z);scene.add(glow);
}
scene.add(batch(construction));
const shadow=mat('#4a5346'),green=mat('#555e4e'),edge=mat('#655d4b');
const ground=new T.Group(),loader=new GLTFLoader();
const names=['wsc-prop-046-conifer-tree-far','wsc-prop-054-yard-shed','wsc-prop-012-deciduous-tree-far'];
const [fir,shed,tree]=await Promise.all(names.map(async n=>(await loader.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene));
const g=new T.Mesh(new T.PlaneGeometry(420,410),shadow);g.rotateX(-Math.PI/2);g.position.set(30,-.026,-20);g.receiveShadow=true;scene.add(g);
for(let i=0;i<34;i++){
 const x=-33+seed(i*91+3)*131,z=-25-seed(i*17+21)*88;
 const geom=new T.SphereGeometry(1,21,11), o=new T.Mesh(geom,[shadow,green,edge][i%3]);
 o.scale.set(9+seed(i*23)*27,2.3+seed(i*67)*7.2,9+seed(i*33)*28);o.position.set(x,.04,z);ground.add(o);
}
for(let i=0;i<14;i++) {
 const x=-7+seed(i*14)*31,z=8+seed(i*24)*26;
 box(ground,edge,x,.02,z,1.1+seed(i*8)*.6,.061,1.4+seed(i*29));
}
for(let i=0;i<19;i++){
 const x=-40+seed(i*13+51)*167,z=37+seed(i*17+77)*67;
 const o=new T.Mesh(new T.SphereGeometry(1,20,12),[shadow,green,edge][i%3]);
 o.scale.set(12+seed(i*31)*24,2.5+seed(i*43)*8.9,8+seed(i*41)*18);o.position.set(x,-.24,z);ground.add(o);
}
scene.add(batch(ground));
const bounds=o=>new T.Box3().setFromObject(o,true);
function repeatModel(src,rows){
 src.updateMatrixWorld(true);const m=new T.Matrix4(),t=new T.Object3D(),low=bounds(src).min.y;
 src.traverse(o=>{
  if(!o.isMesh)return;
  const b=new T.InstancedMesh(o.geometry,o.material,rows.length);
  rows.forEach(([x,y,z,s,r],i)=>{t.position.set(x,y-s*low,z);t.scale.setScalar(s);t.rotation.y=r;t.updateMatrix();b.setMatrixAt(i,m.multiplyMatrices(t.matrix,o.matrixWorld))});
  b.castShadow=true;b.receiveShadow=true;scene.add(b);
 });
}
repeatModel(fir,Array.from({length:73},(_,i)=>[-36+seed(i*37)*146,.7+seed(i*27)*2.8,-18-seed(i*69)*66,.67+seed(i*81)*.84,seed(i*29)*6.28]));
repeatModel(tree,Array.from({length:15},(_,i)=>[-18+seed(i*77)*94,0,5+seed(i*83)*32,.70+seed(i*31)*.37,seed(i*49)*6.28]));
repeatModel(shed,[[-11.2,0,15.1,1,.27],[16.2,0,25.3,1,-.22],[39.9,0,-37.1,1,Math.PI-.48]]);
scene.updateMatrixWorld(true);
const down=new T.Vector3(0,-1,0),rays=new T.Raycaster(),rPos=new T.Vector3();
let hit=0,total=0,drop=Infinity;
for(let i=0;i<54;i++)for(let j=-2;j<=2;j++){
 const t=(i+.5)/54, p=point(t,j*.29,1.2);
 rPos.copy(p);rays.set(rPos,down);total++;
 const q=rays.intersectObject(deck[i],false)[0];
 if(q){hit++;drop=Math.min(drop,q.point.y)}
}
const shoeBounds=bounds(shoe).getSize(new T.Vector3()).toArray();
const support=bounds(shoe).min.y;
const views={
 crossing:{from:[-3.9,19.73,.22],to:[18,18.14,-.49]},
 silhouette:{from:[6.5,22.3,25.4],to:[13.4,13.9,-.47]},
 roof:{from:[23.5,19.55,2.15],to:[28.65,18.51,-2.24]},
};
const view=new URLSearchParams(location.search).get('view')??'crossing', preset=views[view]??views.crossing;
function render(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 camera.position.set(...preset.from);camera.lookAt(...preset.to);
 sky.position.set(preset.from[0],0,preset.from[2]);renderer.setSize(innerWidth,innerHeight);renderer.render(scene,camera);
}
window.addEventListener('resize',render);render();
window.roofProof=()=>({view,span:L,plankCount:54,probes:total,hits:hit,minDeckY:drop,shoeBounds,shoeMinimumY:support,
 plankWidth:1.6,tankRadius:16,tankRoofY:18,shoeCt:2,ventCt:3,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';
