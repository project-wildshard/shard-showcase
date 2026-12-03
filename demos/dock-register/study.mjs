import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {placard,exhaust} from './kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z), B=o=>new T.Box3().setFromObject(o,true), args=new URLSearchParams(location.search);
const scene=new T.Scene(), cam=new T.PerspectiveCamera(43,innerWidth/innerHeight,.055,122), renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;document.body.append(renderer.domElement);
const room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(room,.08).texture;scene.environmentIntensity=.48;room.dispose();pm.dispose();
scene.background=new T.Color(0x536774);scene.fog=new T.Fog(0x536774,45,105);scene.add(new T.HemisphereLight(0xcfe3ef,0x62615b,1.48));
const loader=new GLTFLoader(),layout=await fetch('wsc-scene-007-c1-loading.json').then(r=>r.json()),shutter=await fetch('e11c-c1-dock-shutters.json').then(r=>r.json()),apron=await fetch('e11c-c1-dock-apron.json').then(r=>r.json());
const donors={host:'wsc-scene-007-c1-loading-yard',leaf:'e11c-c1-dock-shutter-leaf',relay:'e11c-c1-dock-relay-strip',drain:'e11c-c1-dock-drain-cap',paint:'e11c-c1-dock-side-mark'};
const src=Object.fromEntries(await Promise.all(Object.entries(donors).map(async ([k,f])=>[k,(await loader.loadAsync('../../public/assets/wildshard-art/'+f+'.glb')).scene])));
function place(g,x,y,z,yaw=0){
 const p=new T.Group();p.add(g.clone(true));p.position.set(x,y,z);p.rotation.y=yaw;p.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(p);return p;
}
const origin=layout.origin_world_x_y_z,host=place(src.host,0,0,0),oldApron=apron.placements.map(p=>place(src[p.overlay],p.three_x_y_z[0]-origin[0],p.three_x_y_z[1]-origin[1],p.three_x_y_z[2]-origin[2],p.blender_yaw));
const defs=Object.entries(layout.door_x_z).map(([id,[wx,wz]])=>({id,x:wx-origin[0],z:wz-origin[2],sign:id==='D1'?1:-1}));
const rc=new T.Raycaster();
function hit(o,k,max,items){rc.set(o,k);rc.far=max;return rc.intersectObjects(items,true)[0];}
const daylight=new T.DirectionalLight(0xffd3a0,2.0);daylight.castShadow=true;daylight.shadow.mapSize.set(2048,2048);daylight.shadow.normalBias=.035;daylight.shadow.bias=-.00034;Object.assign(daylight.shadow.camera,{left:-8,right:8,top:8,bottom:-7,near:.15,far:26});scene.add(daylight,daylight.target);
const proof=[];
for(const d of defs){
 const {x,z,sign,id}=d,yaw=sign*Math.PI/2;
 d.open=[-1,1].map(k=>place(src.leaf,x-sign*.98,0,z+k*shutter.leaf.open_local_half_offset_m,yaw));
 d.closed=[-1,1].map(k=>place(src.leaf,x-sign*.98,0,z+k*shutter.leaf.closed_local_half_offset_m,yaw));
 d.relay=place(src.relay,x+sign*.916,4.21,z,yaw);
 scene.updateMatrixWorld(true);
 const localForward=V(-sign,0,0);
 function fit(kind,offsets,heights,dx,dy,tol){
  const debug=[];for(const off of offsets)for(const y of heights){
   const trial=[];
   for(const dz of (kind==='placard'?[-1.165,-1.12,-1.075,1.075,1.12,1.165]:[-dx,0,dx]))for(const dh of [-dy,0,dy]){
    trial.push(hit(V(x+sign*4,y+dh-(kind==='placard'?.545:0),z+off+dz),localForward,5.7,[host])?.point.x);
   }
   debug.push([off,y,trial]);if(!trial.every(Number.isFinite))continue;
   const span=Math.max(...trial)-Math.min(...trial),front=Math.max(...trial.map(t=>sign*(t-x)));
   if(span>tol||front<-.35||front>1.52)continue;
   const plane=x+sign*front;
   const g=kind==='placard'?placard(id):exhaust();
   g.position.set(plane+sign*(kind==='placard'?.010:.004),y,z+off);g.rotation.y=yaw;scene.add(g);scene.updateMatrixWorld(true);
   const b=B(g), relay=B(d.relay);
   const clash=kind==='placard'?y-.254<=relay.max.y+.040:Math.min(Math.abs(b.min.z-z),Math.abs(b.max.z-z))<2.52;
   debug.push({span,front,clash,box:[b.min.toArray(),b.max.toArray()],relay:[relay.min.toArray(),relay.max.toArray()]});if(clash||g.children.some(child=>B(child).intersectsBox(relay))||[...d.open,...d.closed].some(o=>B(o).intersectsBox(b))){scene.remove(g);continue;}
   const seats=g.children.filter(c=>c.name.endsWith('shoe')).map(c=>B(c));
   const deepest=Math.min(...seats.map(c=>sign*(sign>0?c.min.x:c.max.x))), support=Math.min(...trial.map(t=>sign*t));
   if(!seats.length||deepest>support+.001){scene.remove(g);continue;}
   return {g,center:g.position.toArray(),span,probes:trial.length,surface:plane,shoeCount:seats.length,bounds:[b.min.toArray(),b.max.toArray()]};
  }
  throw Error('No '+kind+' side fit for '+id+' '+JSON.stringify(debug));
 }
 d.plaque=fit('placard',[0],[4.78,4.86,4.70,4.89],.89,.061,.053);
 d.duct=fit('duct',d.sign>0?[-3.72,3.72,-3.34,3.34,-4.65,4.65]:[3.72,-3.72,3.34,-3.34,4.65,-4.65],[3.77,3.60,3.42,4.18,4.54],.405,.405,.067);
 const added=[d.plaque.g,d.duct.g];
 let open=0,closed=0,floors=0;
 const floorSet=[host,...oldApron],down=V(0,-1,0);
 for(const off of [-2.22,-1.22,-.12,.12,1.22,2.22])for(const h of [.28,1.05,1.85,2.65,3.48]){
  const o=V(x+sign*1.44,h,z+off);
  const before=hit(o,localForward,3.1,[host,...d.open]),after=hit(o,localForward,3.1,[host,...d.open,...added]);
  const ca=hit(o,localForward,3.1,[host,...d.closed]),cb=hit(o,localForward,3.1,[host,...d.closed,...added]);
  if(before||after||!ca||!cb||ca.point.distanceTo(cb.point)>1e-7)throw Error('Original shutter pose changed '+id);
  open++;closed++;
 }
 for(let i=0;i<12;i++)for(let j=-8;j<=8;j++){
  const o=V(x+sign*(1.85+i*.34),1.93,z+j*.30), a=hit(o,down,2.3,floorSet), b=hit(o,down,2.3,[...floorSet,...added]);
  if(!a||!b||a.point.distanceTo(b.point)>1e-8)throw Error('Original center apron changed '+id);
  floors++;
 }
 const publicFit=({g,...f})=>f;
 proof.push({id,apertureOpen:open,apertureClosed:closed,approachFloorSamples:floors,placard:publicFit(d.plaque),exhaust:publicFit(d.duct)});
}
window.study={scope:'C1 visual fit of decorative enamel identification and side-bay vents, exact prior static shutter states; no door, waves, map or runtime edits.',references:['6540883f4581199dab73d91563f0a245e4ee7fc8','7d992fe0f54d70d81e16fbc911bd784e4eef2165'],worldOrigin:origin,apronOverlays:oldApron.length,docks:proof};
window.exportModels=async()=>{
 const labelPack=new T.Group();labelPack.name='Interchangeable placards D1 and D2';const p=placard('D1'),q=placard('D2');q.position.x=2.35;labelPack.add(p,q);
 const a=[];
 for(const [i,g] of [exhaust(),labelPack].entries()){
  const data=await new GLTFExporter().parseAsync(g,{binary:true,onlyVisible:true});
  const re=await new GLTFLoader().parseAsync(data,''),bb=B(re.scene),src=B(g);
  if(bb.min.distanceTo(src.min)>2e-5||bb.max.distanceTo(src.max)>2e-5)throw Error('GLB bounds changed');
  let triangles=0,meshes=0,textureFaces=0;re.scene.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;if(o.material?.map)textureFaces++;}});
  if(i&&textureFaces!==2)throw Error('Expected both enamel plates');
  const bytes=new Uint8Array(data);let raw='';for(let j=0;j<bytes.length;j+=16384)raw+=String.fromCharCode(...bytes.subarray(j,j+16384));
  a.push({filename:i?'wsc-prop-167-c1-enamel-dock-register.glb':'wsc-module-108-c1-louvered-exhaust.glb',triangles,meshes,textureFaces,min:bb.min.toArray(),max:bb.max.toArray(),bytes:bytes.length,b64:btoa(raw)});
 }
 return a;
};
const portrait=innerWidth<620, shot=args.get('view')??'approach',dock=defs[shot==='wide'?1:0],{x,z,sign}=dock;
for(const d of defs){
 d.open.forEach(o=>o.visible=shot!=='wide'||d.id!=='D2');
 d.closed.forEach(o=>o.visible=shot==='wide'&&d.id==='D2');
 if(args.has('before')){d.duct.g.visible=false;d.plaque.g.visible=false;}
}
const ventZ=dock.duct.center[2];
const dir=Math.sign(ventZ-z);
if(portrait&&shot!=='detail'){cam.fov=47;cam.updateProjectionMatrix();}
const targets={approach:{p:[x+sign*(portrait?16.3:10.8),3.58,z+(portrait?dir*.90:-4.2)],t:[x,2.6,z+(portrait?dir*1.14:-.55)]},detail:portrait?{p:[x+sign*4.58,4.51,ventZ-dir*.91],t:[x,3.67,ventZ+dir*.14]}:{p:[x+sign*7.25,4.69,z+(ventZ-z)*.46],t:[x,4.10,z+(ventZ-z)*.42]},wide:{p:[x+sign*(portrait?17.1:12.4),3.94,z+(portrait?dir*1.40:4.5)],t:[x,2.58,z+(portrait?dir*1.13:.4)]}};
const {p,t}=targets[shot];cam.position.set(...p);cam.lookAt(...t);
daylight.position.set(x+sign*7,9,z-5.3);daylight.target.position.set(x,2,z);daylight.target.updateMatrixWorld(true);
const interior=new T.PointLight(0xffb763,12,13,2);interior.position.set(x-sign*2.2,2.9,z);scene.add(interior);
renderer.render(scene,cam);document.documentElement.dataset.ready='true';
