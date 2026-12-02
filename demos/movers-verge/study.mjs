import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {verge,gimbal,vergeAt,gimbalAt,rand} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search);
const scene=new T.Scene();scene.background=new T.Color(0xaec5c3);scene.fog=new T.FogExp2(0xaec2af,.023);
const gl=new T.WebGLRenderer({antialias:true});gl.setPixelRatio(1);gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.1;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
document.body.append(gl.domElement);
scene.add(new T.HemisphereLight(0xdaecd9,0x807355,1.93));
const sun=new T.DirectionalLight(0xffdcac,3);sun.position.set(-13,19,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-28,right:25,bottom:-27,top:25,near:1,far:64});sun.shadow.normalBias=.019;scene.add(sun);
const loader=new GLTFLoader();
const load=async slug=>(await loader.loadAsync('../../project/w6d-movers-'+slug+'.glb')).scene;
const [pad,board]=await Promise.all(['start-pad','record-board'].map(load));
pad.rotation.y=Math.atan2(10,13);board.position.set(8,0,-6);board.rotation.y=Math.atan2(-.8,.6);
for(const m of [pad,board])m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(pad,board);
const ldir=V(-10,0,-13).normalize(), side=V(-ldir.z,0,ldir.x);
const geom=new T.PlaneGeometry(115,115,160,160);geom.rotateX(-Math.PI/2);
const r=rand(59), colors=[], a=new T.Color(0x637345), b=new T.Color(0x384e36);
const verts=geom.attributes.position;
for(let i=0;i<verts.count;i++){
 const x=verts.getX(i),z=verts.getZ(i),s=.49+.21*Math.sin(x*.7+z*.25)*Math.sin(z*.66)+.09*Math.sin(x*.82-z*.68)+.16*r();
 const c=a.clone().lerp(b,s);colors.push(c.r,c.g,c.b);
}
geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
const ground=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));
ground.position.y=-.009;ground.receiveShadow=true;scene.add(ground);
const stone=new T.MeshStandardMaterial({color:0x98896d,roughness:1}),wood=new T.MeshStandardMaterial({color:0x9e9876,roughness:.98});
const darkWood=new T.MeshStandardMaterial({color:0x534339,roughness:.95});
const patch=new T.MeshStandardMaterial({color:0x7b765a,roughness:.94});
const block=new T.BoxGeometry(1,1,1);
function stage(g,m,x,y,z,sx=1,sy=1,sz=1){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;
}
// Faded paver launch lane, fence and wooded banks are reconstructed context from the W6d overview, not archived meshes.
const lane=stage(block,stone,ldir.x*3,-.018,ldir.z*3,5.95,.035,29);lane.rotation.y=pad.rotation.y;
for(let i=0;i<220;i++){
 const along=(r()-.31)*27,across=(r()-.5)*5.80,p=ldir.clone().multiplyScalar(along).addScaledVector(side,across);
 stage(block,patch,p.x,.0001,p.z,.11+.15*r(),.003,.10+.22*r()).rotation.y=r()*3.14;
}
for(let t=0;t<15;t++){
 const x=-3+t*2.44,z=-8.87+.052*x;
 stage(block,wood,x,.44,z,.155,.88,.165);stage(block,wood,x,.908,z,.219,.075,.222);
 if(t<14)for(const y of [.30,.64])stage(block,wood,x+1.22,y,z+.061,2.43,.119,.087).rotation.y=-.052;
}
const trunk=new T.CylinderGeometry(.071,.222,1,8);
const leaves=new T.IcosahedronGeometry(1,2);
const greens=[0x334a36,0x455c43,0x64754e,0x72885f].map(color=>new T.MeshStandardMaterial({color,roughness:1}));
for(let i=0;i<44;i++){
 const x=-32+r()*69,z=-18-r()*37,h=2.7+r()*3.4;
 stage(trunk,darkWood,x,h*.42,z,1.1,h*.85,1.1);
 for(let j=0;j<7;j++){
  const angle=j*2.4,d=j?r()*1.95:0,w=1+r()*1.18;
  stage(leaves,greens[j%4],x+Math.cos(angle)*d,h+r()*1.04,z+Math.sin(angle)*d,w,w*.65,w*.87).rotation.y=r()*6;
 }
}
const rim=verge(),dial=gimbal();rim.position.copy(vergeAt);dial.position.copy(gimbalAt);scene.add(rim,dial);scene.updateMatrixWorld(true);
const rays=new T.Raycaster(),added=[rim,dial];
const cast=(p,d,n,set)=>{rays.set(p,d);rays.far=n;return rays.intersectObjects(set,true);};
let floorSamples=0, clear=0;
for(let i=0;i<=120;i++)for(const x of [-2.75,-1.5,0,1.5,2.75]){
 const p=ldir.clone().multiplyScalar(-8+i*.19).addScaledVector(side,x);p.y=1.4;
 const base=cast(p,V(0,-1,0),2,[pad,lane,ground])[0]?.point.y,after=cast(p,V(0,-1,0),2,[pad,lane,ground,...added])[0]?.point.y;
 if(base===undefined||Math.abs(base-after)>1e-7)throw Error('Launch strip floor changed: '+p.toArray());
 floorSamples++;
}
for(const y of [.08,.29,.50,.85,1.25,1.62,2.0])for(let x=-2.95;x<=2.95;x+=.117){
 const p=ldir.clone().multiplyScalar(-8).addScaledVector(side,x);p.y=y;
 if(cast(p,ldir,23,added).length)throw Error('Novel geometry in preserved six-metre start and launch strip');
 clear++;
}
const eye=V(0,1.70,0), face=V(8,2.25,-6).lerp(eye,.027);
for(let t=-4;t<=4;t++){
 const q=face.clone().addScaledVector(V(.6,0,.8),t*.225),d=q.clone().sub(eye);
 if(cast(eye,d.clone().normalize(),d.length(),added).length)throw Error('Blocked sightline to record display');
}
const BB=x=>new T.Box3().setFromObject(x,true);
const radius=Math.min(...Array.from({length:180},(_,i)=>{
 const t=i*Math.PI/90, a=V(3*Math.cos(t),0,3*Math.sin(t));return BB(rim).distanceToPoint(a);
}));
window.study={scope:'Static art fit study. Exact legacy start pad and board GLBs at archived XY locations and orientations; terrain, fence and distant trees are reference-based staging, not the full course. No runtime timing, collision, station, or deployment change.',origin:[-74,0,-90],board:[-66,0,-96],legacyAnchorSeparation:10,padRadius:3,launchAxis:ldir.toArray(),sources:{'w6d-movers-start-pad.glb':'8407a0ba51d66b9395183902559bfd05f2a2a3da17bafbaec355229346b4b806','w6d-movers-record-board.glb':'b2f95b7f313e8be33e50898e5f2a739e2a5b8beed4fdaf04e37b01c6f5191097'},floorSamples,clearanceSweeps:clear,sightlineSamples:9,minPadEdgeToVergeBounds:radius,vergeLocalPosition:vergeAt.toArray(),instrumentLocalPosition:gimbalAt.toArray()};
window.exportModels=async()=>{
 const out=[];
 for(const [filename,m] of [['wsc-module-097-movers-verge.glb',rim],['wsc-prop-156-course-calibrator.glb',dial]]){
  const o=m.clone(true);o.position.setScalar(0);
  const x=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}),re=(await loader.parseAsync(x,'')).scene,a=BB(o),b=BB(re);
  if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('GLB re-import bounds drift: '+filename);
  let triangles=0,meshes=0;re.traverse(n=>{if(n.isMesh){meshes++;triangles+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3;}});
  const u=new Uint8Array(x);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
rim.visible=dial.visible=!args.has('before');
const tall=innerWidth<600;
const poses={
 approach:tall?[[10,3.3,11],[4.4,.8,.55],56]:[[9.7,3.42,12.3],[4.06,.8,-1.2],48],
 gimbal:tall?[[10.4,2.30,4.15],[9.03,.99,1.16],43]:[[10.4,2.34,4.44],[9.06,1.0,1.15],39],
 layout:tall?[[10.7,13.9,15.8],[2.06,0,-2.6],55]:[[7.0,11.1,13.6],[2.17,.3,-1.5],56]
};
const [eyePos,target,fov]=poses[args.get('view')]??poses.approach;
const cam=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.095,130);cam.position.set(...eyePos);cam.lookAt(...target);gl.render(scene,cam);
document.documentElement.dataset.ready='true';
