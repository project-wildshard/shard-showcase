import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed,windingHead,windVane} from './kit.mjs';

const view=new URLSearchParams(location.search).get('view')??'approach';
const sc=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.1,450),R=new T.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(1.5,devicePixelRatio));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.append(R.domElement);
sc.background=new T.Color('#b5cdd5');sc.fog=new T.FogExp2('#abc4ca',.0095);
const sky=new Sky();sky.scale.setScalar(400);
const S=sky.material.uniforms;S.sunPosition.value.set(-52,31,21);S.turbidity.value=3.4;S.rayleigh.value=2.15;S.mieCoefficient.value=.009;sc.add(sky);
sc.add(new T.HemisphereLight('#e2efff','#8c7c57',1.84));
const sun=new T.DirectionalLight('#ffdfb1',2.43);sun.position.set(-33,48,-26);sun.target.position.set(-2,9,0);sc.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,top:25,bottom:-25,near:2,far:104});sun.shadow.normalBias=.037;
const cfg=await fetch('../../project/layouts/w6a-station5-ride.json').then(r=>r.json()),L=new GLTFLoader();
const load=async n=>(await L.loadAsync('../../public/assets/wildshard-art/'+n+'.glb')).scene;
const [spinner,lip]=await Promise.all([load('wsc-kit-002-station4-spinner'),load('w6a-spinner-lift-lip')]);
const W=[-157,0,-103];const local=p=>p.map((v,i)=>v-W[i]);
const attach=(m,p)=>{m.position.set(...p);m.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});sc.add(m);return m};
attach(spinner,local([cfg.origin[0],0,cfg.origin[2]]));attach(lip,local([cfg.lip[1],6,cfg.lip[3]]));
const steel=mat('#394a48',.69,.46),dark=mat('#42413b',.88,.27),iron=mat('#794d37',.70,.47),trim=mat('#bc9150',.62,.45);
const gl=mat('#79684e',.84,.12),rope=mat('#857149',.91,.03);
const cedar=['#906c52','#83624c','#a27b5c','#786350','#af8567'].map(c=>mat(c,.86));
const stones=['#716f60','#777965','#656e5e','#9a8b72','#7c7462'].map(c=>mat(c,.94));
const grass=['#5e7257','#71885b','#526c54','#778353','#82946a'].map(c=>mat(c,.98));
const flowers=['#d5ad4c','#c6933e','#e7c975'].map(c=>mat(c,.86));

const d=new T.Group(),fixtures=[];
const socket=mat('#596667',.68,.48);

function decoded(a){const [,x,y,z,hx,hy,hz]=a;return [...local([x,y,z]),hx,hy,hz]}
const [ux,uy,uz,uhx,uhy,uhz]=decoded(cfg.upper),[bx,by,bz,bhx,bhy,bhz]=decoded(cfg.raisedBeam);
const cageY=view==='summit'||view==='detail'?18:6;
const slab=new T.Group();
box(slab,steel,ux,uy-.002,uz,uhx*2,uhy*2-.004,uhz*2);
box(slab,iron,0,cageY-.202,0,5.5,.396,6.2);
for(let i=0;i<17;i++){
 const z=-4.72+i*.59;
 box(slab,cedar[i%5],ux,17.985,z,7.93,.03,.561);
}
for(let i=0;i<12;i++){
 const z=-2.85+i*.516;
 box(slab,cedar[(i+1)%5],0,cageY-.015,z,5.44,.03,.486);
}
for(const s of [-1,1]){
 for(const x of [-2.29,-.74,.74,2.29])rod(d,steel,[x,cageY,s*2.75],[x,cageY+1.15,s*2.75],.046,.04);
 for(const y of [cageY+.56,cageY+1.1])rod(d,y>cageY+1?trim:steel,[-2.38,y,s*2.75],[2.38,y,s*2.75],.043,.043);
 for(const x of [-2.6,2.6]){
  rod(d,rope,[x,cageY+.12,s*2.95],[x*.28,20.77,s*.42],.033,.033);
  rod(d,steel,[x,0,s*3.5],[x,20.2,s*3.5],.17,.15,8);
  box(d,stones[0],x,.34,s*3.5,.87,.68,.87);
  for(let y=2;y<20;y+=2.2)box(d,iron,x,y,s*3.5,.46,.10,.44);
 }
 for(const x of [-10.72,-8.7,-6.72,-4.72,-3.32]){
  rod(d,steel,[x,18,s*4.58],[x,19.03,s*4.58],.06,.054,8);
  box(d,iron,x,18.025,s*4.58,.225,.05,.20);
 }
 for(const y of [18.51,18.97])rod(d,y>18.8?trim:steel,[-10.8,y,s*4.58],[-3.25,y,s*4.58],.054,.054);
 rod(d,steel,[-2.57,16.7,s*3.5],[2.57,13.6,s*3.5],.072,.072,8);
 rod(d,steel,[2.57,9.2,s*3.5],[-2.57,11.8,s*3.5],.072,.072,8);
 for(const x of [-2.84,2.84]){
  box(d,iron,x,by-.32,0,.34,.63,7.36);box(d,trim,x,by-.18,s*3.58,.37,.045,.35);
 }
 for(const x of [-9.9,-5.1]){
  rod(d,iron,[x,17.6,s*3.95],[x-2.82,14.88,s*4.27],.163,.163,10);
  rod(d,steel,[x,17.6,s*3.95],[x+.17,17.6,0],.093,.093,8);
 }
}
box(d,steel,bx,by,bz,2*bhx,2*bhy,2*bhz);
for(const [,x,y,z,hx,hy,hz] of cfg.guideExtensions)box(d,steel,...local([x,y,z]),2*hx,2*hy,2*hz);
for(const x of [-1.31,1.31]){
 box(d,socket,x,20.842,.4,.32,.082,1.35);
 for(const z of [-.12,.9])rod(d,iron,[x,20.875,z],[x,20.928,z],.064,.054,8);
}
for(const z of [-1.55,1.55]){
 rod(d,steel,[-2.5,20.838,z],[2.5,20.838,z],.048,.048,9);
 for(const x of [-2.42,-1.62,1.62,2.42])box(d,iron,x,20.847,z,.19,.05,.15);
}
const drum=attach(windingHead(),[.04,20.82,.4]);fixtures.push(drum);
for(const [x,z,a] of [[-9.8,-4.11,.08],[-5.15,4.1,1.3]]){
 const v=attach(windVane(),[x,18,z]);v.rotation.y=a;fixtures.push(v);
}

function ridge(x,z){return 15.24+.58*Math.sin(x*.34+z*.25)+.62*Math.cos(z*.43)-.017*(z+1.2)**2}
const ridgeG=new T.PlaneGeometry(101,102,75,73);ridgeG.rotateX(-Math.PI/2);ridgeG.translate(-43,0,0);
const A=ridgeG.attributes.position,colors=[],col=new T.Color();
for(let i=0;i<A.count;i++){
 const x=A.getX(i),z=A.getZ(i);
 const ex=-10.35-2.5*Math.sin(z*.125)-.035*(z+1)**2;
 const lip=ex-x;
 const steep=T.MathUtils.smoothstep(lip,-2.7,5.3);
 const y=(-4.7+1.8*Math.sin(x*.081+z*.107))*(1-steep)+(ridge(x,z)-Math.max(0,Math.abs(z)-10)*.27)*steep;
 A.setY(i,y+(seed(i*17)-.5)*(.85+.65*(1-steep)));
 const mix=Math.pow(T.MathUtils.smoothstep(steep,.53,.98),2);
 col.setHSL(.109+.116*mix+seed(i*19)*.029,.13+.16*mix,.285+seed(i*27)*.08);
 colors.push(col.r,col.g,col.b);
}
ridgeG.setAttribute('color',new T.Float32BufferAttribute(colors,3));ridgeG.computeVertexNormals();
const bank=mesh(sc,ridgeG,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));bank.receiveShadow=true;bank.castShadow=true;
for(let i=0;i<9;i++){
 const x=-11.42-i*.56,z=-2.76+i*.073,top=17.99-i*.26;
 const a=mesh(d,new T.DodecahedronGeometry(1.0,0),stones[i%5],x,top-1.77,z);
 a.scale.set(.82,1.96,1.84);a.rotation.y=i*.42;
}
const bend=[
 [-10.5,17.87,-2.8],[-12.8,17.35,-2.8],[-15.4,16.1,-2.22],[-18.3,15.88,-1.85],[-22.2,15.86,.5],[-27.0,15.66,2.42]
];
for(let i=0;i<bend.length-1;i++){
 const [x,y,z]=bend[i],[a,b,c]=bend[i+1];
 for(let j=0;j<9;j++){
  const t=j/9,sx=x+(a-x)*t,sy=y+(b-y)*t,sz=z+(c-z)*t;
  const p=mesh(d,new T.DodecahedronGeometry(.85,0),stones[(j+i)%5],sx,sy-.12,sz);
  p.scale.set(.77,.21,1.32);p.rotation.y=.88+seed(i*6+j)*.7;
 }
}
for(let i=0;i<10;i++)for(let j=0;j<12;j++){
 const x=-11.72-i*1.03,z=-8.8+j*1.55+(seed(j+i*21)-.5)*.86;
 const y=ridge(x,z)+seed(i*421+j*663)*.96;
 const g=new T.DodecahedronGeometry(.92,0),a=mesh(d,g,stones[(i+j*3)%5],x,y-1.86,z);
 a.scale.set(1.31,2.7-1.21*seed(i*11+j),1.31);
 a.rotation.set(.06+seed(i+j)*.24,seed(i+j*9)*3,.1+seed(i*9+j)*.32);

}
for(let i=0;i<310;i++){
 const x=-14.4-seed(i*11+53)*24,z=-10+seed(i*13+22)*20,y=ridge(x,z)-.19;
 if(Math.abs(z-(-2.8+(Math.max(0,-x-14))*.35))<1.2)continue;
 const a=mesh(d,new T.IcosahedronGeometry(.53,0),grass[i%5],x,y,z);
 a.scale.set(1.3+seed(i*4),.31+.5*seed(i+7),1.19);a.rotation.y=i*1.47;
 if(i%4===0)for(let k=0;k<7;k++)mesh(d,new T.IcosahedronGeometry(.071,0),flowers[k%3],x+(seed(i*7+k)-.5)*.75,y+.25+seed(i*6+k)*.21,z+(seed(i*9+k)-.5)*.76);
}
function ground(){
 const g=new T.PlaneGeometry(149,139,52,48);g.rotateX(-Math.PI/2);g.translate(-4,0,3);const a=g.attributes.position;
 const cols=[],c=new T.Color();
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i);
  const swell=2.3*Math.sin(.039*x-.071*z)+2.2*Math.cos(.095*z)-1.3*Math.sin(.16*x+.065*z);
  a.setY(i,-3.9+swell);c.setHSL(.219+.029*seed(i),.19+.11*seed(i+2),.295+.11*seed(i+31));cols.push(c.r,c.g,c.b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 const o=mesh(sc,g,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));o.receiveShadow=true;
}
ground();
for(let i=0;i<73;i++){
 const x=(seed(113*i+7)-.56)*89,z=10+seed(93*i+1)*44;
 const aa=new T.Group();const h=2.5+seed(i*7)*3.5,base=-3.2+1.8*Math.sin(x*.07+z*.13);
 rod(aa,dark,[x,base,z],[x,base+h*.51,z],.109,.053,6);
 for(let k=0;k<4;k++){
  const m=mesh(aa,new T.ConeGeometry(h*(.29-.043*k),h*(.51-.039*k),6),grass[(i+k)%4],x,base+h*(.37+.134*k),z);
  m.rotation.y=i+k*.82;
 }
 d.add(aa);
}
sc.add(batch(d),batch(slab));
sc.updateMatrixWorld(true);
const pRay=new T.Raycaster(),v=(...a)=>new T.Vector3(...a);
const floor=batch(slab);floor.updateMatrixWorld(true);
let samples=0,hits=0,worst=0;
for(const [cx,cy,cz,hx,hz] of [[0,cageY,0,2.64,2.98],[ux,18,uz,3.88,4.86]]) {
 for(let i=0;i<15;i++)for(let j=0;j<13;j++){
  const x=cx+(i/14*2-1)*hx,z=cz+(j/12*2-1)*hz;pRay.set(v(x,cy+.06,z),v(0,-1,0));pRay.far=.12;
  const h=pRay.intersectObject(floor,true)[0];samples++;if(h){hits++;worst=Math.max(worst,Math.abs(h.point.y-cy))}
 }
}
let clear=0, clearCount=0;
for(const h of [18.10,18.45,19,19.4,19.85])for(let j=-7;j<=7;j++){
 const z=j*.19;pRay.set(v(-9,h,z),v(1,0,0));pRay.far=10.9;clearCount++;
 if(!pRay.intersectObjects(fixtures,true).length)clear++;
}
const cams={
 approach:[[21,12.85,-22],[-2.9,11.6,.3]],
 summit:[[-5.58,20.14,1.49],[-13.32,17.78,-1.92]],
 detail:[[-3.68,22.17,3.72],[.0,21.06,.18]]
};
function render(){
 const [eye,at]=cams[view]??cams.approach;camera.position.set(...eye);camera.lookAt(...at);camera.aspect=innerWidth/innerHeight;
 camera.fov=camera.aspect<.8?73:57;camera.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);R.render(sc,camera);
}
addEventListener('resize',render);render();
window.gorseProof=()=>({view,cageY,samples,hits,worst,clear,clearCount,headroom:by-bhy-18,receiverCenter:cfg.upper.slice(1,4),cageTrack:cfg.row.track.position,draws:R.info.render.calls,triangles:R.info.render.triangles});
document.documentElement.dataset.ready='true';
