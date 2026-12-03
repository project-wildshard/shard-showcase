import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {bench,stand,benchAt,standAt,rand} from './kit.mjs';
import {lotBackdrop,wetPatch} from './yard.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search), scene=new T.Scene();
scene.background=new T.Color(0xb2b8b2);scene.fog=new T.FogExp2(0xa8b2ab,.022);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.11;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.append(gl.domElement);
scene.add(new T.HemisphereLight(0xe2f0f5,0x695952,2.05));
const sun=new T.DirectionalLight(0xffd3a0,2.87);sun.position.set(-8,10,6);sun.target.position.set(-2,0,0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,bottom:-12,top:12,near:.2,far:60});sun.shadow.normalBias=.019;scene.add(sun,sun.target);
const lamp=new T.PointLight(0xffbb72,13,4.5,2);lamp.position.set(.22,2,.035);scene.add(lamp);
const localBase=args.has('repo')?'../../public/assets/wildshard-art/':'../../project/';
const sourceLayout=args.has('repo')?'../../project/layouts/e5b-keycard-shed-walk.json':'../../project/e5b-keycard-shed-walk.json';
const loader=new GLTFLoader(), names=['e5b-keycard-shed-open','wsc-kit-006-foreman-desk','wsc-kit-006-vault-keycard','wsc-prop-058-shipping-container','wsc-module-023-corrugated-yard-fence'];
const [archive,models]=await Promise.all([(await fetch(sourceLayout)).json(),Promise.all(names.map(async n=>(await loader.loadAsync(localBase+n+'.glb')).scene))]);
function place(proto,x,y,z,ry=0,s=1){
 const o=proto.clone(true);o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);
 o.traverse(n=>{if(n.isMesh){n.castShadow=n.receiveShadow=true;if(!Array.isArray(n.material)){n.material=n.material.clone();n.material.side=T.DoubleSide;}}});scene.add(o);return o;
}
const shell=place(models[0],0,0,0),desk=place(models[1],...archive.geometry.desk_gltf_translation_m),card=place(models[2],...archive.geometry.card_gltf_translation_m);
place(models[3],5.71,0,-2.3,.085);place(models[3],-6.5,0,-5.66,Math.PI*.5);place(models[4],0,0,-4.73);
const random=rand(404842);
function surface(){
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#7c807a';ctx.fillRect(0,0,512,512);
 for(let i=0;i<22000;i++){
  const x=random()*512,z=random()*512,s=.55+random()*2.6;
  ctx.globalAlpha=.08+random()*.37;ctx.fillStyle=['#52594f','#a9a58a','#e0d1b7','#6b6d67','#3f4946'][i%5];
  if(i<170){ctx.globalAlpha*=.28;ctx.beginPath();ctx.ellipse(x,z,s*13,s*5,random()*6,0,Math.PI*2);ctx.fill();}
  else ctx.fillRect(x,z,s,s*(.32+random()*.65));
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(12,12);t.anisotropy=8;return t;
}
const apron=new T.Mesh(new T.BoxGeometry(47,.17,43),new T.MeshStandardMaterial({map:surface(),roughness:.90}));
apron.position.set(-1,-.089,0);apron.receiveShadow=true;scene.add(apron);
const P=(color,roughness=.85,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const limestone=[P(0x66675e),P(0x788178),P(0x5c635b),P(0x838372)];
const crack=P(0x555b53),stripe=P(0xbca576,.71), grate=P(0x4c5351,.68,.26), soil=P(0x555541), hill=[P(0x64776d),P(0x59685e),P(0x6d7a73)];
function mesh(g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;scene.add(o);return o}
const bg=new T.BoxGeometry(1,1,1), W=(m,x,y,z,w,h,d,ry=0)=>{const o=mesh(bg,m,x,y,z);o.scale.set(w,h,d);o.rotation.y=ry;return o};
for(let i=0;i<19;i++){
 let z=i*.95-7.2;W(limestone[i%4],3.49,.069,z,.45,.145,.926);
 W(stripe,2.41,.0028,z,.054,.011,.62);
}
for(let i=0;i<31;i++){const x=-9+random()*6.4,z=1.88+random()*8.2;W(crack,x,.001,z,.10+.77*random(),.003,.005,random()*3);}
for(let i=0;i<21;i++){W(grate,-6.05+i*.185,.002,4.52,.139,.018,.145);W(limestone[i%4],-6.05+i*.185,.000,4.63,.16,.01,.028)}
for(let i=0;i<8;i++)W(stripe,.75,.0011,2.61+i*.24,.66-.043*i,.008,.031).castShadow=false;
const puddles=[0x555d5b,0x525c5d,0x56605d].map((c,i)=>new T.MeshStandardMaterial({map:wetPatch(i+113,c),transparent:true,depthWrite:false,roughness:.20,metalness:.17}));
for(let i=0;i<16;i++){
 const o=mesh(new T.PlaneGeometry(1,1),puddles[i%3],-6.1+random()*4.67,.0037,4.32+random()*3.51);
 o.scale.set(.12+random()*1.19,.13+random()*.67,1);o.rotation.set(-Math.PI/2,0,random()*6);o.castShadow=false;
}
// Worn concrete work pad and expansion joints, offset from the door.
const rubbed=new T.MeshStandardMaterial({map:surface(),color:0xc8cbc5,roughness:.84});
rubbed.map.repeat.set(1.5,1.5);
const workPad=mesh(new T.PlaneGeometry(5.95,3.1),rubbed,-4.03,-.0032,3.29);
workPad.rotation.x=-Math.PI/2;workPad.castShadow=false;
for(const z of [1.74,4.84])W(crack,-4.03,-.0027,z,5.93,.002,.027);
for(const x of [-6.999,-4.03,-1.055])W(crack,x,-.0027,3.29,.027,.002,3.095);
lotBackdrop(scene,mesh,P);
const newBench=bench(),newStand=stand();newBench.position.copy(benchAt);newStand.position.copy(standAt);newStand.rotation.y=-.16;scene.add(newBench,newStand);
scene.updateMatrixWorld(true);
const bb=o=>new T.Box3().setFromObject(o,true), ray=new T.Raycaster(), added=[newBench,newStand], original=[shell,desk,card];
const surfaceObjects=[apron,shell];
function cast(o,d,range,objects){ray.set(o,d);ray.far=range;return ray.intersectObjects(objects,true)}
let floors=0,sweeps=0,cardLines=0;
for(let i=0;i<81;i++)for(let j=0;j<13;j++){
 const p=V(.22+j*.088,2.18,1.40+i*.092),d=V(0,-1,0);
 const y=cast(p,d,2.25,surfaceObjects)[0]?.point.y,q=cast(p,d,2.25,[...surfaceObjects,...added])[0]?.point.y;
 if(!Number.isFinite(y)||!Number.isFinite(q)||Math.abs(y-q)>1e-9)throw Error('Door approach obstruction');
 floors++;
}
for(let i=0;i<31;i++)for(const y of [.2,.6,.95,1.24,1.65,2.0]){
 if(cast(V(.125+i*(1.25/30),y,8.1),V(0,0,-1),6.7,added).length)throw Error('Door sweep blocked');
 sweeps++;
}
const cardParts=new Set();card.traverse(o=>{if(o.isMesh)cardParts.add(o)});
for(const q of archive.cases.filter(q=>q.useOpen&&q.cardVisible)){
 const [x,y,z]=q.atDesk,eye=V(x,y+1.59,z),d=card.position.clone().add(V(0,.008,0)).sub(eye),dist=d.length();
 d.normalize();const a=cast(eye,d,dist+.03,original)[0],b=cast(eye,d,dist+.03,[...original,...added])[0];
 if(!a||!b||!cardParts.has(a.object)||a.object!==b.object||a.distance!==b.distance)throw Error('Archived card line changed');
 cardLines++;
}
const bounds=bb(newBench).union(bb(newStand)), standBox=bb(newStand), benchBox=bb(newBench);
if(bounds.max.x>=.125||bounds.min.z<=1.55||benchBox.intersectsBox(standBox)||standBox.intersectsBox(bb(shell))||benchBox.intersectsBox(bb(shell)))throw Error('Dressing footprint overlap: '+JSON.stringify([bounds,standBox,benchBox,bb(shell)]));
window.study={scope:'Exact archive shed, desk and keycard; decorative off-axis alcove, with stored containers and fence as context. Static study only. No native map, runtime movement, pickup or phone playtest.',archiveRef:'ce84783dc9633a548b199a528f724e6937beeca0',desk:desk.position.toArray(),card:card.position.toArray(),bench:benchAt.toArray(),stand:standAt.toArray(),archivedOpeningWidth:archive.geometry.walkable_clear_width_m,clearOfApproach:.125-bounds.max.x,approachFloorSamples:floors,openingSweeps:sweeps,archivedCardEyelines:cardLines};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-102-cinder-wash-clinker-bench.glb',newBench],['wsc-prop-161-cinder-wash-enamel-washstand.glb',newStand]]){
  const o=m.clone(true);o.position.setScalar(0);o.rotation.set(0,0,0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=bb(o),b=bb(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('Re-import bounds drift: '+filename);
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
for(const o of added)o.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[.52,3.58,14.5],[-2.43,1.18,1.95],69]:[[2.7,3.03,8.12],[-2.15,1.17,2.08],55],
 detail:tall?[[-.02,1.74,4.98],[-1.68,.68,2.90],58]:[[-.35,1.68,5.19],[-2.97,.65,3.02],54],
 wide:tall?[[-7.2,6.99,13.83],[-2.59,.95,1.42],66]:[[-6.9,5.30,9.18],[-2.37,1.09,1.48],57]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.06,110);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
