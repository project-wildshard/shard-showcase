import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {crossarm,reel} from './kit.mjs';
const P='../../public/assets/wildshard-art/',V=(...a)=>new T.Vector3(...a);
const spec=await (await fetch('../../project/layouts/e6-duel-cover.json')).json();
const view=new URLSearchParams(location.search).get('view')??'gantry';
const sc=new T.Scene(), cam=new T.PerspectiveCamera(53,1,.045,290), r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(env,.10).texture;sc.environmentIntensity=.41;env.dispose();pm.dispose();
sc.fog=new T.FogExp2('#9ba9ab',.014);
const sky=new Sky();sky.scale.setScalar(220);const U=sky.material.uniforms;U.sunPosition.value.set(-6,2,6);U.turbidity.value=4.6;U.rayleigh.value=1.9;U.mieCoefficient.value=.009;sc.add(sky);
sc.add(new T.HemisphereLight('#dce0e6','#6e6965',1.27));
const sun=new T.DirectionalLight('#ffe0ae',2.88);sun.position.set(-12,20,7);sun.target.position.set(1,0,0);sc.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-29,right:29,top:26,bottom:-26,far:86});sun.shadow.normalBias=.038;
const ld=new GLTFLoader();
const [screen,low]=await Promise.all(['e6-sight-screen.glb','e6-low-cover-return.glb'].map(async f=>(await ld.loadAsync(P+f)).scene));
const local=(a,h=0)=>V(a[0]-spec.sightwall.xz[0],h,a[1]-spec.sightwall.xz[1]);
for(const [o,s] of [[screen,spec.sightwall],[low,spec.half]]){o.position.copy(local(s.xz));o.rotation.y=s.yaw;o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});sc.add(o)}
const bridge=crossarm();bridge.position.set(8.10,0,4.28);sc.add(bridge);
const coil=reel();coil.position.set(11.30,.07,7.29);coil.rotation.y=-.70;sc.add(coil);
const spare=reel();spare.position.set(12.91,.07,6.58);spare.rotation.y=-.47;sc.add(spare);
const w=new T.Group(),line=new T.Group(),near=new T.Group(),far=new T.Group();
const concrete=['#747b77','#697370','#7b7d70','#6d7071'].map(c=>mat(c,.92));
const glaze=mat('#546a67',.63,.44),dark=mat('#41494b',.84,.23),ox=mat('#825c49',.86,.30),gray=mat('#4f5555',.96),warm=mat('#b99458',.9,.06);
const field=box(w,concrete[0],0,-.052,0,65,.104,74);
const terrain=field;
w.remove(field);terrain.receiveShadow=true;sc.add(terrain);
for(let iz=-6;iz<=6;iz++)box(line,gray,0,.0014,iz*4.17,63,.003,.020);
for(let ix=-6;ix<=6;ix++)box(line,gray,ix*4.62,.0015,0,.025,.003,71);
for(const x of [5.08,11.1])for(let i=-8;i<=8;i++){
 const z=i*1.13;box(line,warm,x,.0023,z,.072,.0044,.70);
}
for(let i=0;i<8;i++){
 const x=8.12+(i-3.5)*.27;const o=box(line,i%2?warm:gray,x,.006,9.9,.137,.008,.63);o.rotation.y=-.46;
}
for(let i=0;i<27;i++){
 const z=-21+i*1.73,x=-17.65+Math.sin(i*.42)*.79;
 const a=box(near,i%4===0?ox:concrete[2],x,.20,z,1.57,.42,1.58);a.rotation.y=Math.sin(i*.65)*.21;
 if(i%3===0)rod(near,dark,[x,.42,z],[x,1.76,z],.041,.042,8);
}
for(const x of [-14.8,-12.8]){
 box(near,concrete[3],x,.088,11.13,.89,.175,4.36);
 for(const z of [9.59,11.13,12.67])box(near,warm,x,.177,z,.91,.007,.063);
}
for(const [x,z,h,wide] of [[-22,-12,7,7],[23,-16,10,10],[24,5,7.7,9],[-24,12,6.9,8],[-15,-24,8.2,9],[-8,-26,13,5],[22,16,5.6,7]]){
 box(far,concrete[1],x,h*.5,z,wide,h,5.1);
 box(far,ox,x,h+.03,z,wide+.22,.17,5.38);
 const side=x<0?1:-1;
 for(let i=0;i<7;i++)box(far,i%3?dark:glaze,x+side*(wide*.5+.021),h*.73,z+(i-3)*.57,.046,h*.18,.43);
 for(let i=0;i<9;i++)box(far,concrete[i%4],x+(i-4)*wide/9,h*.33,z+2.56,.13,h*.62,.09);
}
for(const [x,z,h] of [[22,-19,15],[-10,-27,14],[25,-9,16],[-21,-16,13],[-22,-20,16]]){
 rod(far,ox,[x,0,z],[x,h,z],.60,.43,18);
 for(const k of [.11,.84,1.47])rod(far,dark,[x,h-k-.12,z],[x,h-k,z],.46,.46,18);
}
for(let i=0;i<9;i++){
 const x=17+i*.47,z=-13.5;
 rod(far,glaze,[x,.1,z],[x,2.4+seed(i)*1.1,z],.068,.068,8);
}
// Loading sheds in the background give the eastward service aisle a
// destination and cover the raw ground-plane horizon in both compositions.
const faded=mat('#555f62',.94), muted=mat('#858070',.92), yellow=mat('#b49661',.83,.20);
for(let k=0;k<3;k++){
 const x=-8+13*k,z=-24.9,h=5.7+(k%2)*1.3;
 box(far,faded,x,h/2,z,12.4,h,7);
 box(far,muted,x,h+.05,z,12.74,.18,7.44);
 for(let i=0;i<3;i++){
  const q=x+(i-1)*3.77;
  box(far,dark,q,1.65,z+3.57,2.73,3.19,.14);
  for(let c=0;c<12;c++)box(far,c%3?faded:glaze,q,.24+c*.242,z+3.655,2.56,.098,.06);
  box(far,ox,q,3.47,z+3.71,3.07,.31,.27);
  for(const dx of [-1.52,1.52])rod(far,yellow,[q+dx,.02,z+4.36],[q+dx,.95,z+4.36],.066,.065,10);
 }
}
for(let i=0;i<8;i++){
 const x=(i-3)*6.7,z=-32.8;
 rod(far,glaze,[x,0,z],[x,2.18,z],.073,.066,8);
 if(i<7)for(const y of [.38,1.12,1.95])rod(far,dark,[x,y,z],[x+6.7,y,z],.019,.019,6);
}
for(let j=0;j<34;j++){
 const x=-11.5+seed(j+234)*24,z=-14+seed(j+111)*30;
 const a=box(line,concrete[j%4],x,.0019,z,.27+seed(j+753)*1.65,.0017,.16+seed(j+182)*.64);a.rotation.y=(seed(j+160)-.50)*.62;
}
for(const a of [w,line,near,far])sc.add(batch(a));
weather([],terrain);
sc.updateMatrixWorld(true);
const pos=()=>{const phone=innerWidth/innerHeight<.72;
 const poses={
  gantry:[[phone?8.8:13.8,phone?2.5:3.92,phone?17.8:15.4],[phone?7.9:4.4,2.23,1.3]],
  screen:[[phone?-1.0:-6.6,phone?2.6:2.92,phone?15.9:12.9],[.75,1.55,.55]],
  spool:[[phone?8.8:9.00,phone?1.85:2.33,phone?11.7:11.5],[11.51,.85,6.63]]
 };
 const [a,b]=poses[view]??poses.gantry;cam.fov=phone?63:52;cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);r.render(sc,cam);
};
window.addEventListener('resize',pos);pos();
const ray=new T.Raycaster(), set=(a,b)=>{const d=b.clone().sub(a);ray.set(a,d.normalize());ray.near=0;ray.far=a.distanceTo(b)-.001;};
const between=(h,obs)=>{set(local(spec.pack_midpoint_pair_xz[0],h),local(spec.pack_midpoint_pair_xz[1],h));return ray.intersectObjects(obs,true).length===0};
const screenProof=[1.7,3.1].map(h=>between(h,[screen,low]));
const assembledProof=[1.7,3.1].map(h=>between(h,[screen,low,bridge,coil,spare]));
let clearance=0,support=0,head=0,minHead=100;
for(let i=0;i<19;i++)for(let j=0;j<31;j++){
 const x=8.10+(i-9)*.23,z=-2+j*.43;
 set(V(x,2.55,z),V(x,.015,z));
 if(!ray.intersectObjects([bridge,coil,spare,screen,low],true).length)clearance++;
 set(V(x,.15,z),V(x,-.16,z));if(Math.abs(ray.intersectObject(terrain)[0]?.point.y??1)<.001)support++;
}
for(let i=0;i<21;i++)for(let j=0;j<9;j++){
 const x=8.10+(i-10)*.205,z=4.28+(j-4)*.10;
 // Ray down from the underside gap, not from above the truss.
 set(V(x,3.68,z),V(x,3.35,z));
 const test=ray.intersectObject(bridge,true)[0];if(!test||test.point.y>=3.55)head++;
 set(V(x,2.6,z),V(x,4.87,z));
 const hit=ray.intersectObject(bridge,true)[0];if(hit)minHead=Math.min(minHead,hit.point.y);
}
window.exchangeProof=()=>({view,screenProof,assembledProof,clearance,support,total:589,head,headTotal:189,minHead:+minHead.toFixed(4),draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
