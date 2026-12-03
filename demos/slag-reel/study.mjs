import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {foundation,reel,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search), scene=new T.Scene();
scene.background=new T.Color(0x8f9b9d);scene.fog=new T.FogExp2(0x9d9c94,.019);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.03;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.append(gl.domElement);
const room=new RoomEnvironment(),pm=new T.PMREMGenerator(gl);scene.environment=pm.fromScene(room,.1).texture;scene.environmentIntensity=.41;room.dispose();pm.dispose();
scene.add(new T.HemisphereLight(0xc6d6dd,0x806a50,1.04));
const sun=new T.DirectionalLight(0xffd4a2,2.86);sun.position.set(-12,8,19);sun.target.position.set(0,0,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-31,right:29,bottom:-29,top:26,near:1,far:77});sun.shadow.normalBias=.027;scene.add(sun,sun.target);
const loader=new GLTFLoader(), load=async name=>(await loader.loadAsync('../../project/'+name+'.glb')).scene;
const [pit,lantern]=await Promise.all(['e8b-big-pallet-pit','e8b-pit-shoulder-lantern'].map(load));scene.add(pit);
const fixture=[];
for(const x of [-3.55,3.55])for(const z of [-15.6,15.6]){
 const m=lantern.clone(true);m.position.set(x,0,z);scene.add(m);fixture.push(m);
}
for(const m of [pit,...fixture])m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
const rng=rand(69134);
function surface(color,tones){
 const c=document.createElement('canvas');c.width=c.height=384;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,c.width,c.height);
 for(let i=0;i<2500;i++){
  const x=rng()*384,z=rng()*384,s=.7+rng()*5;
  ctx.globalAlpha=.12+rng()*.24;ctx.fillStyle=tones[i%tones.length];
  if(i<120){
   ctx.beginPath();ctx.ellipse(x,z,s*7,s*3,rng()*6,0,Math.PI*2);ctx.fill();
  }else ctx.fillRect(x,z,s,s*(.55+rng()*.85));
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;return tex;
}
const groundTex=surface('#605246',['#61564a','#302c28','#827461','#69594d']);
const worn=surface('#7f786f',['#857a6c','#514c44','#978a78','#6e6450']);groundTex.repeat.set(22,21);worn.repeat.set(2,1);
const turf=new T.Mesh(new T.PlaneGeometry(126,128),new T.MeshStandardMaterial({map:groundTex,roughness:1}));
turf.rotation.x=-Math.PI/2;turf.position.y=-.033;turf.receiveShadow=true;scene.add(turf);
const hull=new T.BoxGeometry(1,1,1),stone=new T.MeshStandardMaterial({map:worn,roughness:.94}),gray=new T.MeshStandardMaterial({color:0x555d53,roughness:.9}),oxide=new T.MeshStandardMaterial({color:0x876846,roughness:.79,metalness:.22}),wood=new T.MeshStandardMaterial({color:0x71543c,roughness:.9});
function stage(g,m,x,y,z,sx,sy,sz,ry=0){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.y=ry;o.receiveShadow=true;o.castShadow=true;scene.add(o);return o;
}
const pavement=[];
for(let i=0;i<5;i++)for(let j=0;j<12;j++){
 const x=(i-2)*1.205,z=13.9+j*.98;
 pavement.push(stage(hull,stone,x,-.018,z,1.191,.061,.967));
}
const pipe=new T.CylinderGeometry(1,1,1,20),lid=new T.ConeGeometry(1,1,20),oxideDark=new T.MeshStandardMaterial({color:0x454239,metalness:.24,roughness:.88});
for(let i=0;i<14;i++){
 const x=(i-7)*5.05+rng(),z=-21-15*rng(),h=2.3+rng()*5,d=3+rng()*5,w=3+rng()*5;
 stage(hull,gray,x,h*.5,z,w,h,d);
 stage(hull,i%4?gray:oxide,x,h+.18,z,w+.36,.33,d+.23);
 // Sunlit cornices and darker structure against the fog, rather than bare boxes.
 stage(hull,oxideDark,x,h*.73,z+d*.5+.024,w*.98,.13,.102);
 for(let k=-1;k<=1;k++){
  stage(hull,oxideDark,x+k*w*.31,h*.49,z+d*.5+.03,w*.22,h*.37,.10);
  stage(hull,oxide,x+k*w*.31,h*.66,z+d*.5+.12,w*.23,.08,.22);
 }
 if(i%3!==1){
  const rise=4.7+rng()*3,r=.66+rng()*.3, xx=x+w*.18,zz=z-d*.18;
  stage(pipe,oxideDark,xx,h+rise*.34,zz,r,rise*.68,r);
  for(const q of [.16,.39,.62])stage(pipe,oxide,xx,h+rise*q,zz,r*1.08,.08,r*1.08);
  stage(lid,gray,xx,h+rise*.74,zz,r*1.13,r*.48,r*1.13);
 }
}
for(let i=0;i<6;i++){
 const x=(i%2===0?-1:1)*(16+rng()*10),z=-17+rng()*21;
 const n=2+i%3;for(let j=0;j<n;j++)for(let k=0;k<5;k++){
  stage(hull,wood,x+(.5-k*.25),.095+j*.204,z,.159,.089,1.29);
  if(k%2===0)stage(hull,wood,x+(.5-k*.25),.19+j*.204,z,.17,.093,1.2);
 }
}
const base=foundation(),drum=reel(),rack=new T.Group();
rack.position.set(6.55,-.035,18.18);rack.rotateY(-.32);
drum.position.set(0,.436,.211);rack.add(base,drum);scene.add(rack);
const second=foundation();second.position.set(8.75,-.035,20.02);second.scale.set(.74,.76,.88);second.rotateY(.33);scene.add(second);
scene.updateMatrixWorld(true);
// Review-stage gravel and dry vegetation stay to the side of the passage.
const grit=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xb3a08e,roughness:1}),365);
const dummy=new T.Object3D(),shade=new T.Color(),gravel=rand(556291);
for(let n=0;n<grit.count;n++){
 const k=gravel(),x=4.12+gravel()*14,z=15.95+gravel()*10;
 const l=.022+Math.pow(gravel(),3)*.14;
 dummy.position.set(x,-.025,z);
 dummy.rotation.set(gravel()*3,gravel()*6,gravel()*2);dummy.scale.set(l,l*(.33+gravel()*.35),l*(.51+gravel()*.69));dummy.updateMatrix();
 grit.setMatrixAt(n,dummy.matrix);shade.setScalar(.27+k*.61);grit.setColorAt(n,shade);
}
grit.receiveShadow=true;scene.add(grit);
const dry=new T.InstancedMesh(new T.PlaneGeometry(1,1,1,1),new T.MeshStandardMaterial({color:0xb19255,side:T.DoubleSide,roughness:1}),420);
for(let i=0;i<42;i++){
 const x=5.04+gravel()*11,z=16.1+gravel()*10;
 for(let j=0;j<10;j++){
  const k=.11+gravel()*.22,r=gravel()*6.28;
  dummy.position.set(x+Math.sin(r)*.058,k*.26-.027,z+Math.cos(r)*.058);
  dummy.rotation.set(gravel()*.56,r,.23+gravel()*.37);dummy.scale.set(.012+gravel()*.012,k,1);dummy.updateMatrix();dry.setMatrixAt(i*10+j,dummy.matrix);
  shade.setScalar(.41+gravel()*.51);dry.setColorAt(i*10+j,shade);
 }
}
scene.add(dry);
const bb=o=>new T.Box3().setFromObject(o,true),cast=new T.Raycaster(),art=[rack,second],old=[pit,...fixture,...pavement,turf],D=V(0,-1,0);
function hit(p,d,far,objects){cast.set(p,d);cast.far=far;return cast.intersectObjects(objects,true);}
let floors=0,stripes=0;
for(let i=0;i<128;i++)for(const x of [-2.77,-1.38,0,1.38,2.77]){
 const p=V(x,2.13,-23.4+i*.369), before=hit(p,D,2.5,old)[0]?.point.y,after=hit(p,D,2.5,[...old,...art])[0]?.point.y;
 if(!Number.isFinite(before)||before!==after)throw Error('Passage floor changed '+p.toArray());
 floors++;
}
for(const y of [.15,.67,1.07,1.48,1.88,2.3]) for(let j=0;j<55;j++){
 const p=V(-2.8+j*5.6/54,y,-23.4);
 if(hit(p,V(0,0,1),47,[pit,...fixture,...art]).length)throw Error('Lost 5.6m clearance '+p.toArray());
 stripes++;
}
for(const o of art){
 const b=bb(o);
 if(b.min.x<4.10||b.min.z<16.40||[pit,...fixture].some(d=>b.intersectsBox(bb(d))))throw Error('Contact with original mouth/rim');
 if(Math.abs(hit(o.position.clone().setY(.21),D,1,[turf])[0]?.point.y+.033)>.003)throw Error('Footing floats over stage');
}
window.study={scope:'Static south service verge review staged against the exact archived E8b pit and threshold lanterns. No new playable collision, traversal, encounter or physical-device test.',
 origin:[96,0,-206],pitDimensions:bb(pit).getSize(V()).toArray(),lanterns:fixture.map(o=>o.position.toArray()),passageWidth:5.6,floorSamples:floors,clearanceChecks:stripes,footingStations:art.map(o=>({position:o.position.toArray(),bounds:[bb(o).min.toArray(),bb(o).max.toArray()]}))};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-110-slag-reel-footing.glb',foundation()],['wsc-prop-169-slag-salvage-reel.glb',reel()]]){
  const x=await new GLTFExporter().parseAsync(m,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=bb(m),b=bb(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('GLB dimensions changed');
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){if(!n.geometry.hasAttribute('color'))throw Error('Baked patina lost');meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }return out;
};
for(const o of [...art,grit,dry])o.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[8.96,3.43,24.65],[5.9,1.05,17.75],54]:[[10.4,3.9,25.7],[4.9,1.30,15.30],52],
 detail:tall?[[9.0,2.56,24.48],[6.62,.91,18.24],56]:[[8.96,2.8,22.7],[6.55,.89,18.23],48],
 wide:tall?[[10.6,9.4,27.3],[3.9,.64,13.95],57]:[[10.8,9.2,28.3],[2.05,.68,11.45],54]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.09,156);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
