import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {basin,tap} from './kit.mjs';
import {washWater} from './water.mjs';
const files=['wsc-module-115-rook-limestone-washstand.glb','wsc-prop-174-rook-public-tap.glb'];
export async function overlay({T,scene,camera,renderer,bbox:mb,paved,blocked,roots,counterCenter,hits}){
 const V=(x,y,z)=>new T.Vector3(x,y,z),args=new URLSearchParams(location.search),ray=new T.Raycaster(),down=V(0,-1,0);
 const cast=(o,d,max,objs)=>{ray.set(o,d);ray.far=max;return ray.intersectObjects(objs,true)[0]};
 const shapes=[basin(),tap()],effect=washWater(),pos=V(-3.26,.056,-4.99);
 for(const x of [...shapes,effect.root]){x.position.copy(pos);scene.add(x)}
 scene.updateMatrixWorld(true);
 const fixtures=blocked.map(mb),bounds=shapes.map(mb);
 for(const b of bounds)if(b.max.z>=-4.35||b.min.z<=-5.65||fixtures.some(f=>f.intersectsBox(b)))throw Error('Washstand intrudes on another fixture: '+JSON.stringify({b,fixtures:fixtures.filter(f=>f.intersectsBox(b))}));
 let floors=0,aisle=0,footings=0,keeper=0,flow=0,maxLipDistance=0,minFlowY=Infinity,maxFlowY=-Infinity;
 for(let i=0;i<111;i++)for(let j=0;j<=20;j++){
  const o=V(-11.5+i*.205,2.5,-2.70+j*.270);
  const a=cast(o,down,3,[paved]),b=cast(o,down,3,[paved,...shapes]);
  if(!a||!b||Math.abs(a.point.y-b.point.y)>1e-9)throw Error('Street surface was changed');
  floors++;
 }
 for(let i=0;i<28;i++)for(const h of [.075,.20,.50,1.,1.50,2.05]){
  if(cast(V(-10,h,-2.99-i*1.30/27),V(1,0,0),20,shapes))throw Error('Curbside aisle narrowed');
  aisle++;
 }
 const seats=[];
 for(const x of [-.59,.59]){
  let support=0;
  for(const dx of [-.23,-.11,0,.11,.23])for(const z of [-.31,-.16,0,.16,.31]){
   const f=cast(V(pos.x+x+dx,2,pos.z+z),down,2.15,[paved]);
   if(!f||f.point.y>pos.y+.035)throw Error('Curb crosses stone bed '+JSON.stringify({x,dx,z,y:f?.point.y}));
   // The old pavers have open joints. Count stone contact rather than requiring every ray to hit a tile.
   if(Math.abs(f.point.y-pos.y)<.015)support++;
   footings++;
  }
  if(support<15)throw Error('Too little paver contact: '+support);
  seats.push(support);
 }
 for(const side of [-1,1])for(const x of [-.60,-.30,0,.30,.60])for(const hz of [3.36,3.50,3.64]){
  const o=V(x,1.67,side*hz),d=V(-.50,1.60,side*5.57).sub(o),len=d.length();
  const before=cast(o,d.normalize(),len,[...blocked,...roots]),after=cast(o,d,len,[...blocked,...roots,...shapes]);
  if(before?.object!==after?.object||before?.distance!==after?.distance)throw Error('Original keeper sightline changed');
  keeper++;
 }
 for(let j=0;j<64;j++){
  const a=effect.setTime(j*effect.period/64);
  if(a.low<.713||a.high>.924||a.depth>.164)throw Error('Splash leaves basin');
  maxLipDistance=Math.max(maxLipDistance,a.depth);minFlowY=Math.min(minFlowY,a.low);maxFlowY=Math.max(maxFlowY,a.high);flow++;
 }
 window.study={scope:'Static placement on the archived Rook Parade art slice. Flow is an animated effect only, not a map, collision, plumbing or game interaction change.',archive:'5a0c37ecdda79b60b48501430566b54f895632ce',originalLaneSamples:hits,originalOakCounter:counterCenter,unchangedStreetFloors:floors,curbAisleSweeps:aisle,foundationSamples:footings,stoneContactByFoot:seats,keeperSightlines:keeper,flowPhaseChecks:flow,visualFlowPeriod:effect.period,maxSplashDepthFromBowlCenter:maxLipDistance,minFlowY,maxFlowY,placement:pos.toArray(),bounds:bounds.map(b=>[b.min.toArray(),b.max.toArray()])};
 window.exportModels=async()=>{
  const out=[];
  for(let i=0;i<shapes.length;i++){
   const o=shapes[i].clone(true);o.position.setScalar(0);o.rotation.set(0,0,0);o.visible=true;
   const data=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true}), imported=(await new GLTFLoader().parseAsync(data,'')).scene,a=mb(o),b=mb(imported);
   if(a.min.distanceTo(b.min)>1e-5||a.max.distanceTo(b.max)>1e-5)throw Error('Reimport edited bounds');
   let triangles=0,meshes=0;imported.traverse(p=>{if(p.isMesh){meshes++;triangles+=(p.geometry.index?.count??p.geometry.attributes.position.count)/3}});
   const u=new Uint8Array(data);let raw='';for(let j=0;j<u.length;j+=16384)raw+=String.fromCharCode(...u.subarray(j,j+16384));
   out.push({filename:files[i],bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray(),b64:btoa(raw)});
  }return out;
 };
 if(args.has('before'))[...shapes,effect.root].forEach(o=>o.visible=false);
 const t=innerWidth<600;
 const cams={
  approach:t?[[-3.00,2.06,.22],[-3.24,1.48,-5.02],51]:[[-5.15,1.87,-.07],[-2.48,1.49,-5.10],57],
  detail:t?[[-2.37,1.68,-2.36],[-3.16,.79,-4.95],52]:[[-4.21,1.91,-2.62],[-3.31,.78,-4.98],53],
  wide:t?[[-7.50,3.05,-.33],[-2.69,1.38,-4.75],59]:[[-8.37,3.87,1.27],[-1.74,1.56,-4.44],56]};
 const [p,q,f]=cams[args.get('view')]??cams.approach;
 camera.fov=f;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(...p);camera.lookAt(...q);
 renderer.setSize(innerWidth,innerHeight);
 window.drawWashPhase=(n)=>{effect.setTime(n);renderer.render(scene,camera)};
 window.drawWashPhase(.23);
 document.documentElement.dataset.ready='true';
}
