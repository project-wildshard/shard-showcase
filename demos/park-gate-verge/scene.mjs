import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,rainCell,rod,seed,wayfinder} from './kit.mjs';
import {at,tangent,basis,length,buildGateWalk} from './gate-walk.mjs';
import {buildOverlook,distantOak} from './overlook.mjs';
import {isInHollow,mountHollow,pose as hollowPose} from '../foxglove-hollow/hollow.mjs';
const query=new URLSearchParams(location.search),hollow=query.get('hollow'),oldHollow=hollow==='before',crossing=query.has('crossing')||Boolean(hollow),overlook=query.has('overlook');

const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.05,210);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(renderer.domElement);
scene.fog=new T.FogExp2('#a1c0cc',.0081);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);
scene.environment=pm.fromScene(env,.13).texture;scene.environmentIntensity=.47;env.dispose();pm.dispose();
const sky=new T.Mesh(new T.SphereGeometry(165,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.55);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);vec2 q=d.xz/(.16+e)*2.21;vec3 b=mix(vec3(.66,.84,.84),vec3(.114,.386,.61),smoothstep(0.,.85,sqrt(e)));
 float a=n(q*.61)*.43+n(q*1.55)*.31+n(q*3.05)*.16+n(q*7.04)*.10;
 float m=smoothstep(.57,.68,a)*smoothstep(.04,.24,e);
 vec3 c=mix(vec3(.71,.81,.78),vec3(1.,1.,.96),smoothstep(.48,.76,a));
 gl_FragColor=vec4(mix(b,c,m*.88),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;scene.add(sky);
const hemi=new T.HemisphereLight('#cfe6ff','#8d8451',.84);
const sun=new T.DirectionalLight('#fff0cd',2.4);sun.position.set(-42,44,17);sun.target.position.set(0,0,22);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-39,right:39,top:36,bottom:-33,near:1,far:115});
if(crossing){
 sun.position.set(-49,36,-51);sun.target.position.set(-42,0,-24);
 Object.assign(sun.shadow.camera,{left:-61,right:61,top:40,bottom:-42,far:113});
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
}
if(overlook){
 sun.position.set(-39,23,38);sun.target.position.set(-27,0,55);
 Object.assign(sun.shadow.camera,{left:-34,right:34,top:32,bottom:-30,far:92});
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
}
if(hollow){
 renderer.toneMappingExposure=1.11;
 hemi.intensity=.88;
 sun.color.set('#ffdfae');sun.intensity=2.56;
 sun.position.set(-95,22,-5);sun.target.position.set(-50,0,-29);
 Object.assign(sun.shadow.camera,{left:-37,right:37,top:24,bottom:-24,far:89});
}
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;sun.shadow.bias=-.00015;scene.add(hemi,sun,sun.target);

function grain(dirt){
 const c=document.createElement('canvas');c.width=c.height=640;
 const x=c.getContext('2d');x.fillStyle=dirt?'#627045':'#a7987f';x.fillRect(0,0,640,640);
 for(let i=0;i<110;i++){
  const px=seed(i*41+9)*640,pz=seed(i*19+21)*640, s=seed(i*7+32);
  x.fillStyle=i%2?(dirt?'#8b9255':'#dfc8a3'):(dirt?'#394c33':'#675d4c');x.globalAlpha=.12;
  x.beginPath();x.ellipse(px,pz,12+s*65,10+s*31,seed(i*33)*6.28,0,6.28);x.fill();
 }
 for(let i=0;i<13500;i++){
  const px=seed(i*43)*640,pz=seed(i*31)*640,s=seed(i*71);
  x.fillStyle=i%2?'#ded6a9':'#413e32';x.globalAlpha=.07+s*.21;x.fillRect(px,pz,s*2.8+.4,.35+s*1.8);
 }
 if(!dirt){
  x.globalAlpha=.45;x.strokeStyle='#514b40';x.lineWidth=1.2;
  x.beginPath();x.moveTo(0,.7);x.lineTo(640,.7);x.moveTo(.7,0);x.lineTo(.7,640);x.stroke();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
const groundT=grain(true),pathT=grain(false);
function floor(x,z,w,d,y,tex,period){
 const map=tex.clone();map.repeat.set(w/period,d/period);
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map,roughness:.94}));
 o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o;
}
floor(10,22,225,208,-.073,groundT,9);
const pad=floor(14,50,78,112,0,pathT,5.2);
const paving=[];
function walkway(z0,z1,x0,x1,width){
 const dz=z1-z0,dx=x1-x0,len=Math.hypot(dz,dx);
 const o=floor((x0+x1)/2,(z0+z1)/2,width,len,.026,pathT,3.6);
 o.rotation.set(-Math.PI/2,0,Math.atan2(dx,dz),'XYZ');o.updateMatrixWorld(true);paving.push(o);
}
walkway(-38,-13,10.3,5.1,6.8);walkway(-13,4,5.1,.8,6.8);
// Source art axis: local [x,z] = [mapZ − 143, −mapX − 112].
const loader=new GLTFLoader();
const names=['wsc-prop-031-hover-run-up-strip','wsc-module-007-hover-kicker','wsc-module-007-hover-kicker-36','wsc-module-007-hover-kicker-48','wsc-kit-003-d7-launch-wall','wsc-prop-012-deciduous-tree','wsc-prop-046-conifer-tree-far','wsc-prop-047-wildflower-clump','wsc-prop-036-landscape-boulder'];
const donors={};
for(const name of names)donors[name]=(await loader.loadAsync('../../public/assets/wildshard-art/'+name+'.glb')).scene;
const mb=o=>new T.Box3().setFromObject(o,true);
function add(src,x,y,z,rotation=0,scale=1,level=false){
 const g=src.clone(true);g.position.set(x,y,z);g.rotation.y=rotation;g.scale.setScalar(scale);
 if(level)g.position.y+=y-mb(g).min.y;
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(g);return g;
}
const palette={
 'Alternating pale cyan tile':'#257776','Pale cyan surface tile':'#267c7d',
 'Light turquoise edges':'#7ad7cc','Muted cyan chevrons':'#8bded5','Satin blue seam':'#24494a',
 'HOVER orange':'#c87438','HOVER lightorange':'#de8e49','HOVER darkorange':'#9b5b34'
};
for(const name of [names[0],names[4]])donors[name].traverse(o=>{
 const materials=Array.isArray(o.material)?o.material:o.material?[o.material]:[];
 for(const m of materials)if(palette[m.name])m.color.set(palette[m.name]);
});
const lanes=[];
for(const [i,x] of [-11,0,11].entries()){
 const st=add(donors[names[0]],x,0,22.5,Math.PI);
 const k=donors[names[i+1]], after=add(k,x,0,45+mb(k).max.z,Math.PI);
 const b=mb(st), kb=mb(after);
 lanes.push({x,span:[b.min.z,b.max.z],width:b.max.x-b.min.x,toe:kb.min.z,crest:kb.max.y});
}
const wall=donors[names[4]],wallBox=mb(wall),wallSize=wallBox.getSize(new T.Vector3());
const wallAxis=wallSize.z>wallSize.x?'z':'x';
add(wall,-.5,0,99.5,wallAxis==='z'?Math.PI/2:0,1,true);
add(wall,-.5,0,116.5,wallAxis==='z'?-Math.PI/2:Math.PI,1,true);
const greenA=mat('#68753f'),greenB=mat('#434e36'),clay=mat('#6c583c'),trim=mat('#e5bb77'),cyan=mat('#7fac9b',.65,.24),rust=mat('#b05d38');
const stuff=new T.Group();
const kerb=mat('#ac9871'),paver=mat('#65705d'),paint=mat('#79a090',.79);
function center(z){return z<-13?5.1+(-13-z)*5.2/25:z<4?5.1-(z+13)*4.3/17:0}
for(const side of [-1,1])for(let k=crossing?5:0;k<35;k++){
 const z=-37.4+k*1.16,x=center(z)+side*3.33;
 const o=box(stuff,k%4===0?paver:kerb,x,.022,z,.31,.068,1.09);
 o.rotation.y=z<-13?-.205:-.248;
 if(k%3===0)box(stuff,paint,x-side*.26,.028,z,.073,.010,.71).rotation.y=o.rotation.y;
}
for(let j=0;j<10;j++){
 const x=-21+j*4.66,z=117;
 rod(stuff,clay,[x,4.3,z],[x,6.42,z],.052,.040);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([x,6.38,z,x+.85,6.23,z+.21,x,5.96,z],3));
 geo.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,.75,0,0],2));geo.computeVertexNormals();
 rust.side=T.DoubleSide;stuff.add(new T.Mesh(geo,rust));
}
for(const [x,z,hx,hz] of [[-21,10,7,8],[22,10,7,8],[-21,40,7,11],[22,43,6,12],[-32,74,11,12],[33,77,13,11],[34,-22,9,12],[-18,-25,11,12],[20,115,23,16],[-22,120,27,16]]){
 const geom=new T.IcosahedronGeometry(1,3);
 const pa=geom.attributes.position;
 for(let i=0;i<pa.count;i++){
  const yy=Math.max(0,pa.getY(i)),xx=pa.getX(i),zz=pa.getZ(i);
  pa.setXYZ(i,xx*hx,.045+yy*(.74+.37*Math.sin(x))*2.65,zz*hz);
 }
 geom.computeVertexNormals();const m=new T.Mesh(geom,greenA);m.position.set(x,-.025,z);stuff.add(m);
}
for(const [i,edge] of [[0,-1],[1,1]]){
 for(let j=0;j<12;j++){
  const z=6+j*3.62,x=edge*(18.7+Math.sin(j*.5)*.9);
  box(stuff,j%3?trim:cyan,x,.042,z,.12,.035,2.0);
 }
 for(let j=0;j<4;j++){
  const z=18+j*7.4,x=edge*(23.6+.8*Math.sin(j));
  rod(stuff,clay,[x,0,z],[x,1.05,z],.075,.059);
  box(stuff,trim,x,1.035,z,.16,.10,.16);
  if(j>0){const zp=z-7.4,xp=edge*(23.6+.8*Math.sin(j-1));
   for(const y of [.54,.78])rod(stuff,clay,[xp,y,zp],[x,y,z],.029,.026,7);
  }
 }
}
for(let i=0;i<80;i++){
 const side=i%2?-1:1,z=-14+seed(i*23+1)*87,x=side*(18+seed(i*121)*15);
 if(z<4&&Math.abs(x)<14)continue;
 for(let j=0;j<4;j++){
  const x0=x+(seed(i*101+j)*2-1)*.66,z0=z+(seed(i*17+j)*2-1)*.66,h=.18+seed(i*29+j)*.35;
  rod(stuff,j%2?greenB:greenA,[x0,-.01,z0],[x0+.12,h,z0-.11],.037,.005,3);
 }
}
scene.add(batch(stuff));
const treeRows=[[],[]];
for(let i=0;i<48;i++){
 const side=i%2?-1:1,z=-27+seed(i*58+11)*173,x=side*(18+seed(i*41+7)*29);
 treeRows[i%5===0?0:1].push([x,.08,z,seed(i*9)*6.28,.71+seed(i*31+71)*.65]);
}
treeRows[0].push([3.15,.03,-31,.3,1.31],[15.2,.06,-28,2.3,1.15],[-5.5,.07,-15,1.8,1.08],[13,.08,-9,2.8,.95],[-15,.13,9,1.2,1.22]);
treeRows[1].push([-3.85,.02,-22,2.48,.88],[1.21,.03,-33,3.2,.72],[16.8,.09,-18,1.2,.94]);
function forest(src,rows){
 src.updateMatrixWorld(true);const low=mb(src).min.y,t=new T.Object3D(),m=new T.Matrix4();
 src.traverse(o=>{if(!o.isMesh)return;
  const batch=new T.InstancedMesh(o.geometry,o.material,rows.length);
  rows.forEach(([x,y,z,r,s],i)=>{t.position.set(x,y-low*s,z);t.rotation.y=r;t.scale.setScalar(s);t.updateMatrix();batch.setMatrixAt(i,m.multiplyMatrices(t.matrix,o.matrixWorld))});
  batch.castShadow=true;batch.receiveShadow=true;scene.add(batch);
 });
}
const overlookView=query.get('view')||'wing';
function treeInPocket(x,z){return x< -15&&Math.abs(z-54)<18&&x> -51;}
function farTreeRows(rows){return rows.filter(([x,y,z])=>!treeInPocket(x,z));}
if(overlook&&!query.has('fulltrees')){
 const near=(rows)=>rows.filter(([x,y,z])=>treeInPocket(x,z)&&Math.hypot(x+26,z-54)>7);
 forest(donors[names[5]],near(treeRows[0]));forest(distantOak(),farTreeRows(treeRows[0]));
 forest(donors[names[6]],treeRows[1].filter(([x,y,z])=>!treeInPocket(x,z)||Math.hypot(x+32,z-53)>7));
}else{
 forest(donors[names[5]],overlook?treeRows[0].filter(([x,y,z])=>!treeInPocket(x,z)||Math.hypot(x+26,z-54)>7):treeRows[0]);
 forest(donors[names[6]],treeRows[1].filter(([x,y,z])=>!overlook||!treeInPocket(x,z)||Math.hypot(x+32,z-53)>7));
}
const overlookProof=overlook?buildOverlook({scene,paving:[pad],add}):null;
for(const [i,row] of [[-19.2,13],[-22.5,24],[19.3,16],[20.5,26],[16.0,-7.0],[-9.8,-18],[9.4,-13],[18.8,6]].entries()){
 add(donors[names[7]],row[0],.108,row[1],seed(i*11)*6.28,.92+seed(i*13)*.4,true);
 add(donors[names[8]],row[0]+(row[0]>0?1:-1),.01,row[1]+1.5,seed(i*27)*6.28,.45+seed(i*13)*.4,true);
}
const rain=rainCell(),sign=wayfinder();
const cells=[[-3.9,-6.25,.24],[7.65,-4.4,-.14],[8.65,-9.5,-.26],[-1.9,-13.8,.21],[12.1,-16.35,-.13],[-.5,-22,.17]];
const fixtures=cells.map(([x,z,r])=>add(rain,x,.014,z,r,1));
fixtures.push(add(sign,-3.05,0,-7.45,Math.PI-.2));
fixtures.push(add(sign,10.68,0,-16.9,Math.PI-.1));
const newRoute=crossing?buildGateWalk({scene,pathT,forest,add,omitScenery:hollow&&!oldHollow?isInHollow:undefined,green:{
 broad:donors[names[5]],pine:donors[names[6]],flower:donors[names[7]],rock:donors[names[8]]
}}):null;
const mounted=hollow?mountHollow({scene,walk:newRoute.walk,forest,trees:donors[names[5]],before:oldHollow}):null;
if(mounted){window.hollowProof=mounted.proof;window.hollowAssets={bank:mounted.bank,plant:mounted.plant};}
const groundRay=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
scene.updateMatrixWorld(true);
const bounds=fixtures.map(mb);
let hits=0,clear=Infinity,maximumGap=0,last=[];
for(let i=0;i<=172;i++){
 const z=-37.05+i*.465,x=z<-13?5.1+(-13-z)*5.2/25:z<4?5.1-(z+13)*4.3/17:0;
 for(let j=-2;j<=2;j++){
  p.set(x+j*.44,2,z);groundRay.set(p,down);
  // For the paving-to-concrete seam, test both paved surfaces directly.
  const q=groundRay.intersectObjects([...paving,pad],false)[0];
  if(q){hits++;if(last[j+2]!==undefined)maximumGap=Math.max(maximumGap,Math.abs(last[j+2]-q.point.y));last[j+2]=q.point.y}
  for(const a of bounds){
    const b=a,dx=Math.max(b.min.x-p.x,0,p.x-b.max.x),dz=Math.max(b.min.z-z,0,z-b.max.z);
    clear=Math.min(clear,Math.hypot(dx,dz));
  }
 }
}
const views={
 trail:{from:[8.5,1.87,-26],to:[3.8,2.6,10]},
 runup:{from:[-.28,1.64,11.2],to:[0,3.65,52]},
 verge:{from:[.5,1.48,-12],to:[-3.5,.85,-6.85]},
};
let crossingProof=null;
if(newRoute){
 let surfaceHits=0,checked=0,clearanceChecks=0,blocked=0;
 for(let i=0;i<=180;i++){
  const f=(i+.25)/180.5,p=at(f),d=tangent(f),side=new T.Vector3(-d.z,0,d.x);
  for(let j=-3;j<=3;j++){
   const origin=p.clone().addScaledVector(side,j*.53);origin.y=1.90;groundRay.set(origin,down);checked++;
   if(groundRay.intersectObject(newRoute.walk,false)[0])surfaceHits++;
  }
  for(const y of [.25,.91,1.72]){
   const origin=p.clone().addScaledVector(side,-1.04);origin.y=y;groundRay.set(origin,side);groundRay.far=2.08;clearanceChecks++;
   if(groundRay.intersectObjects(newRoute.groundFixtures,true).length)blocked++;
   groundRay.far=Infinity;
  }
 }
 groundRay.set(new T.Vector3(10.3,2,-37.86),down);
 crossingProof={basis,length,surfaceHits,checked,clearanceChecks,blocked,benches:newRoute.benchCount,
  trees:newRoute.treeCount,pathJoin:groundRay.intersectObjects(paving,false).length};
}
const view=overlook?overlookView:query.get('view')??(hollow?'bank':crossing?'grove':'trail');
const preset=views[view]??views.trail;
let travel=.43;
if(newRoute&&view==='grove'){
 const hud=document.createElement('label');hud.id='park-controls';
 hud.innerHTML='<span>Park Gate to Juniper Verge</span><input aria-label="Move along the access trail" type="range" min="0" max="1000" value="430">';
 document.body.append(hud);hud.querySelector('input').addEventListener('input',e=>{travel=e.target.valueAsNumber/1000;render();});
}
let pw=0,ph=0;
function render(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 const phone=camera.aspect<.65,p=at(travel),d=tangent(travel);
 const shot=overlook?(view==='terrace'
  ?{from:phone?[-27.7,2.30,43.65]:[-24.8,2.30,43.65],to:[-30.4,1.53,49.73]}
  :view==='runout'
  ?{from:phone?[-36.45,3.27,58.0]:[-36.15,3.29,60.2],to:[-11,2.98,47]}
  :{from:phone?[-20.22,2.18,46.87]:[-19.2,2.31,44.73],to:[-28.7,2.12,54.1]})
  :!newRoute?preset:view==='gatewalk'
  ?{from:[-94,1.87,-17.62],to:[-81,4.40,-16.56]}
  :view==='rest'
  ?{from:phone?[-43.8,1.75,-24.20]:[-42.55,1.79,-25.0],to:[-46.50,.88,-20.35]}
  :view==='junction'
  ?{from:phone?[4.65,2.1,-39.52]:[1.57,2.03,-40.66],to:[7.2,1.35,-25.9]}
  :{from:[p.x,1.79,p.z],to:[p.x+d.x*12,1.72,p.z+d.z*12]};
 camera.fov=overlook?(phone?64:54):newRoute?(phone?69:56):54;camera.updateProjectionMatrix();
 camera.position.set(...shot.from);camera.lookAt(...shot.to);
 if(hollow){hollowPose(camera,view,phone);camera.updateProjectionMatrix()}
 sky.position.set(camera.position.x,0,camera.position.z);
 if(pw!==innerWidth||ph!==innerHeight){pw=innerWidth;ph=innerHeight;renderer.setSize(pw,ph);}
 renderer.render(scene,camera);
}
window.addEventListener('resize',render);
render();
window.parkProof=()=>({view,lanes,wallSize:wallSize.toArray(),wallAxis,cellCount:cells.length,wayfinders:2,
 trailProbeCount:865,trailHits:hits,trailFixtureClearance:+clear.toFixed(3),maxTrailStep:+maximumGap.toFixed(4),
 crossingProof,overlookProof,camera:camera.position.toArray(),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';

export const parkStage={scene,camera,renderer,sky,sun,newRoute,render};
