import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {headwall,column} from './kit.mjs';
const V=(...p)=>new T.Vector3(...p),url='../../project/layouts/';
const [spec,fit]=await Promise.all(['e13-band3-scrip-anchors.json','e13-band3-scrip-fit-proof.json'].map(p=>fetch(url+p).then(r=>r.json())));
const anchor=spec.anchors[0],check=fit.sites[0],view=new URLSearchParams(location.search).get('view')??'turnout';
const sc=new T.Scene(), cam=new T.PerspectiveCamera(53,1,.04,260),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.1).texture;sc.environmentIntensity=.43;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#abaea4',.0128);
const sky=new Sky();sky.scale.setScalar(220);const U=sky.material.uniforms;U.sunPosition.value.set(-2.8,1.68,5);U.turbidity.value=4.6;U.rayleigh.value=2.0;U.mieCoefficient.value=.009;sc.add(sky);
sc.add(new T.HemisphereLight('#d9e5ed','#777666',1.55));
const sun=new T.DirectionalLight('#ffdfac',2.76);sun.position.set(-17,15,17);sun.target.position.set(4,0,4);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:22,bottom:-22,far:84});sun.shadow.normalBias=.033;
const ld=new GLTFLoader(), assets='../../public/assets/wildshard-art/';
const [ch,loadCrate,raised]=await Promise.all(['e1d-band1-scrip-opening.glb','haul-crate.glb','e3-suspended-pillar-screen.glb'].map(f=>ld.loadAsync(assets+f)));
function add(o,x,y,z,a=0){o.position.set(x,y,z);o.rotation.y=a;sc.add(o);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o}
add(ch.scene,0,0,0,T.MathUtils.degToRad(check.yaw_degrees));
const pos=p=>[p.x-anchor.three_xz[0],p.z-anchor.three_xz[1]];
const B=o=>new T.Box3().setFromObject(o,true);
const cr=loadCrate.scene,cb=B(cr),cp=cb.getCenter(V());cr.position.set(...V(-cp.x,-cb.min.y,-cp.z).toArray());
const crate=new T.Group();crate.add(cr);const [cx,cz]=pos(anchor.crates[0]);add(crate,cx,0,cz);
const coverMat=mat('#62706b',.94),dark=mat('#46514e',.91,.24),rust=mat('#866a4f',.86,.29),yellow=mat('#b3a16c',.73,.24);
const proxy=[];
for(const c of anchor.cover){
 const [x,z]=pos(c);
 if(c.kind==='pillars'){add(raised.scene,x,0,z,c.ry);proxy.push(raised.scene);continue;}
 const g=new T.Group();
 box(g,coverMat,0,1.5,0,12,3,.6);
 for(const x2 of [-5.78,5.78])box(g,dark,x2,1.45,.33,.26,2.9,.09);
 for(let i=0;i<18;i++)box(g,i%6?dark:rust,(i-8.5)*.62,1.42,.318,.061,2.65,.044);
 box(g,yellow,0,2.66,.326,11.3,.072,.061);
 proxy.push(add(batch(g),x,0,z,c.ry));
}
const culvert=add(headwall(),7.92,0,8.1,-.12), ruler=add(column(),5.05,.019,8.77,-.19);
const f=new T.Group(),sub=new T.Group(),fol=new T.Group(),distance=new T.Group();
const bedStyles=['#838073','#7e7d70','#868471','#777c6c','#8b8b7a'].map(c=>mat(c,.94));
const stone=['#697168','#697d72','#616b60','#827a6b','#516258'].map(c=>mat(c,.94));
const blades=['#596f5e','#78866e','#818b63','#516855'].map(c=>mat(c,.95));
const wet=mat('#3e655d',.25,.31),glint=['#618578','#789487','#52766a'].map(c=>mat(c,.38,.23));
const field=box(new T.Group(),bedStyles[0],4,-.092,1,105,.184,105);field.receiveShadow=true;sc.add(field);
for(let k=0;k<17;k++)for(let i=0;i<10;i++){
 const x=-8.8+i*1.48+(k%2)*.40,z=1.52+k*1.39;
 box(f,bedStyles[seed(i+17*k)<.37?(i+3*k)%5:0],x,-.020,z,1.453,.053,1.359);
}
for(let i=0;i<21;i++){
 const z=8.92+i*.49;
 box(sub,stone[0],7.93,.042,z,3.08,.084,.50);
 for(const x of [6.53,9.35]){
  box(sub,stone[(i+2)%5],x,.127+i%2*.012,z,.30,.245,.466);
  if(i%5===0)box(sub,yellow,x,.262,z,.322,.026,.14);
 }
 box(sub,wet,7.94,.098+.002*(i%2),z,2.49,.034,.502);
 for(let j=0;j<3;j++){
  const x=6.98+j*.76+seed(i*11+j)*.31;
  const o=box(sub,glint[(i+j)%3],x,.116,z+(seed(i*71+j)-.5)*.410,.12+seed(i*22+j)*.55,.002,.009);
  o.rotation.y=(seed(i*43+j)-.5)*.15;
 }
}
for(const x of [5.07,10.25])for(let i=0;i<9;i++){
 const z=5.02+i*1.73,h=.11+seed(i+927)*.08;
 box(sub,stone[(i+1)%5],x,.04,z,.29,.08,1.68);
 if(i%3===0&&i>0)box(sub,stone[0],x+.25,.079,z-.31,.65,h,.51);
}
for(let i=0;i<158;i++){
 const z=3+seed(i*37+20)*24,x=i%2?10.63+seed(i*59)*8.8:-11.5+seed(i*42)*3.7;
 for(let j=0;j<3;j++){
  const a=j*2.3+i,h=.19+seed(i*57+j)*.49;
  rod(fol,blades[(i+j)%4],[x,.01,z],[x+Math.sin(a)*h*.40,h,z+Math.cos(a)*h*.40],.029,.001,4);
 }
 if(i%7===0){
  const o=mesh(fol,new T.IcosahedronGeometry(.21+seed(i*11)*.46,1),stone[i%5],x,.14,z);
  o.scale.set(1.24,.49,.76);o.rotation.y=i;
 }
}
// Add a natural ditch bank outside the spur. Reeds rise in irregular
// drifts instead of interrupting the service lane or the chest approach.
const soil=mat('#5b6658',.95),seeds=mat('#aa9d6d',.88);
for(let i=0;i<14;i++){
 const z=9.38+i*.73,x=10.03+.22*Math.sin(i*.53);
 const rock=mesh(fol,new T.IcosahedronGeometry(.69+seed(i+77)*.30,1),stone[i%5],x+.57,.095,z);
 rock.scale.set(1.06,.51,.85);rock.rotation.y=2.4*i;
 for(let j=0;j<5;j++){
  const px=x+.30+seed(i*37+j)*.67,pz=z+(j-2)*.119,h=.27+seed(i*21+j)*.59;
  rod(fol,blades[j%4],[px,.13,pz],[px+.18,h,pz+.093],.017,.009,5);
  if(j%3===0)rod(fol,seeds,[px+.18,h,pz+.093],[px+.21,h+.108,pz+.116],.029,.021,6);
 }
}
for(let i=0;i<9;i++){
 const x=-28+i*8.25,z=-39-seed(i*48)*9.4;
 const a=mesh(distance,new T.IcosahedronGeometry(1,2),soil,x,-1.6,z);a.scale.set(9.4,6.1+seed(i)*8.3,8.93);a.rotation.y=i;
}
for(const [x,z,w,h] of [[-17,-18,11,7.2],[-5,-26,12,6.8],[12,-24,13,8.5],[22,-19,9.4,6.1],[30,-7,8.8,8.4]]){
 box(distance,stone[0],x,h/2,z,w,h,7);
 for(const s of [-1,1]){
  let o=box(distance,dark,x,h+.52,z+s*1.85,w+.58,.17,4.08);o.rotation.x=s*.27;
 }
 for(let i=0;i<6;i++){
  const q=x+(i-2.5)*w*.148;
  box(distance,dark,q,h*.72,z+3.52,w*.095,1.10,.105);
  box(distance,rust,q,h*.72-.6,z+3.64,w*.11,.10,.201);
  if(i%2===0)rod(distance,stone[3],[q,.03,z+3.74],[q,h-.22,z+3.74],.072,.068,7);
 }
}
for(const [x,z,h] of [[19,-26,16.6],[-18,-26,14.1],[29,-21,15.3]]){
 rod(distance,rust,[x,0,z],[x,h,z],.57,.40,19);
 for(const y of [h-.14,h-.78,h*.44])rod(distance,dark,[x,y-.12,z],[x,y,z],.49,.49,16);
}
const tiles=batch(f),stream=batch(sub),reed=batch(fol);sc.add(tiles,stream,reed,batch(distance));weather([tiles],field);sc.updateMatrixWorld(true);
const mixer=new T.AnimationMixer(ch.scene),clip=ch.animations[0],action=mixer.clipAction(clip);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();
const lid=ch.scene.getObjectByName('E1d_ScripChest_Lid');if(!lid)throw Error('Missing tracked chest lid');
const obstacles=[culvert,ruler,stream,reed],boxes=obstacles.map(B);
let lidPass=0;
for(let i=0;i<109;i++){mixer.setTime(clip.duration*i/108);ch.scene.updateMatrixWorld(true);const b=B(lid);if(!boxes.some(t=>t.intersectsBox(b)))lidPass++;}
mixer.stopAllAction();mixer.clipAction(clip).play();mixer.setTime(view==='cache'?clip.duration*.84:0);
const rc=new T.Raycaster(),rayOver=(a,b,items)=>{
 const d=b.clone().sub(a);rc.set(a,d.clone().normalize());rc.near=0;rc.far=d.length()-.002;return rc.intersectObjects(items,true)[0];
};
let approachPass=0,turnoutPass=0,foot=0;
for(let i=0;i<11;i++)for(let j=0;j<16;j++){
 const x=(i-5)*check.continuous_approach_clear_width_m/10,z=T.MathUtils.lerp(...check.approach_front_z_offsets_m,j/15);
 if(!rayOver(V(x,2.18,z),V(x,.02,z),[...obstacles,...proxy,crate]))approachPass++;
}
for(let i=0;i<15;i++)for(let j=0;j<29;j++){
 const x=-1.05+i*.348,z=3.08+j*.46;
 if(!rayOver(V(x,2.2,z),V(x,.075,z),obstacles))turnoutPass++;
 const q=rayOver(V(x,.20,z),V(x,-.12,z),[tiles,field]);if(q&&q.point.y>=-.001&&q.point.y<.075)foot++;
}
const draw=()=>{const p=innerWidth/innerHeight<.72;
 const poses={
  turnout:[p?[1.45,3.77,17.0]:[.47,3.95,17.53],p?[5.24,1.14,7.14]:[4.27,1.38,5.42]],
  culvert:[p?[6.94,2.09,14.63]:[5.34,2.61,14.79],[7.18,1.02,8.85]],
  cache:[p?[1.87,2.0,5.52]:[2.53,2.47,5.22],[.08,.72,-.16]]
 };
 const [a,b]=poses[view];cam.fov=p?60:53;cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam)
};
window.addEventListener('resize',draw);draw();
window.spurProof=()=>({view,anchor:anchor.three_xz,yaw:check.yaw_degrees,lidPass,lidSamples:109,approachPass,approachSamples:176,turnoutPass,foot,turnoutSamples:435,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
