import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,pipe,rod,rookSign,seed,shopMarquee} from './kit.mjs';

import {buildWest,plan,positionAt} from './west-stitch.mjs';
import {buildEast,eastPlan} from './east-stitch.mjs';
import {buildCommons} from './commons.mjs';
const query=new URLSearchParams(location.search), commons=query.has('commons'),east=query.has('east'),town=query.has('town')||east||commons;
const path=t=>positionAt(t,east?eastPlan.route:plan.route);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.035,town?280:85);
scene.background=new T.Color('#80aaba');scene.fog=new T.Fog('#afbfba',town?43:28,town?105:69);
const r=new T.WebGLRenderer({antialias:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.07;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));document.body.append(r.domElement);
const env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
scene.environment=pm.fromScene(env,.09).texture;scene.environmentIntensity=.40;env.dispose();pm.dispose();
const sun=new T.DirectionalLight('#ffe1b5',2.85);
sun.position.set(-11,16,9);sun.target.position.set(-.3,1,-2);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-23,right:23,top:17,bottom:-17,near:.5,far:43});
if(town){
 sun.position.set(-1,36,27);sun.target.position.set(12,2,-1);
 Object.assign(sun.shadow.camera,{left:-41,right:40,top:32,bottom:-31,far:100});
 sun.shadow.mapSize.set(3072,3072);
 if(commons){
  sun.position.set(-7,19,-29);sun.target.position.set(26,1,1);
  sun.color.set('#ffd6a5');sun.intensity=2.65;
 }
 if(east||commons){
  sun.shadow.mapSize.set(2048,2048);
  r.shadowMap.autoUpdate=false; r.shadowMap.needsUpdate=true;
  if(east){sun.position.set(85,45,34);sun.target.position.set(55,2,0);}
  Object.assign(sun.shadow.camera,{left:-41,right:41,top:30,bottom:-37,far:115});
 }

}
sun.shadow.normalBias=.033;scene.add(sun,sun.target,new T.HemisphereLight('#bde9ff','#b79769',.88));
// Frozen weather gradient and soft fair-weather cloud shapes in world space; no image dependency.
const sky=new T.Mesh(new T.SphereGeometry(town?170:71,40,22),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,fog:false,uniforms:{
  horizon:{value:new T.Color('#d2ddd6')},zenith:{value:new T.Color('#628eac')},cloud:{value:new T.Color('#f5eadc')}
 },
 vertexShader:`varying vec3 vSky;void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
 fragmentShader:`uniform vec3 horizon,zenith,cloud;varying vec3 vSky;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
 void main(){vec3 d=normalize(vSky);float h=max(d.y,0.0);
 vec3 base=mix(horizon,zenith,pow(clamp(h*2.45,0.0,1.0),0.50));
 vec2 p=(d.xz/(0.16+h))*vec2(1.54,0.78)+vec2(4.90,10.15);
 float q=0.57*n(p)+0.27*n(p*2.1)+0.11*n(p*4.18)+0.05*n(p*8.42);
 float mask=smoothstep(0.56,0.72,q)*smoothstep(0.018,0.215,h)*0.71;
 gl_FragColor=vec4(mix(base,cloud,mask),1.0);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));sky.renderOrder=-100;scene.add(sky);

const all=new T.Group(),blocked=[], floor=new T.Group();
const ochre=mat('#b97544',.84), verm=mat('#985539',.86), antique=mat('#b9a081',.91);
const teal=mat('#266b65',.77,.17), dark=mat('#294344',.78,.26), ink=mat('#1a2e31',.87,.15), walnut=mat('#624331',.84);
const brass=mat('#96653d',.58,.57), stone=mat('#8a8070',.92), cream=mat('#d0b38b',.87), patina=mat('#607567',.82,.36);
const windowDark=mat('#263d3d',.38,.53), amber=new T.MeshStandardMaterial({color:'#dda86e',emissive:'#ce7526',emissiveIntensity:.48,roughness:.41});
const pavers=['#827966','#877f6b','#9b8d76','#968d81','#9a8b7b','#a39a87','#aaa18c','#7e8179'].map(n=>mat(n,.96));
const zOrigin=-64; // world x = local x - 64; z is unchanged
function place(o,x,y,z,a=0,parent=scene){
 const v=o.clone(true);v.position.set(x,y,z);v.rotation.y=a;v.traverse(s=>{if(s.isMesh){s.castShadow=s.receiveShadow=true}});parent.add(v);return v;
}
function tile(g,m,x,y,z,w,h,d){
 const o=box(g,m,x,y,z,w,h,d),a=o.geometry.attributes;
 for(let j=0;j<a.uv.count;j++){
  const X=x+a.position.getX(j),Y=y+a.position.getY(j),Z=z+a.position.getZ(j);
  a.uv.setXY(j,(Math.abs(a.normal.getX(j))>.5?Z:X)*.53,(Math.abs(a.normal.getY(j))>.5?Z:Y)*.53);
 }
 return o;
}
const c=document.createElement('canvas');c.width=c.height=512;
const ctx=c.getContext('2d');ctx.fillStyle='#cbc2ae';ctx.fillRect(0,0,512,512);
for(let i=0;i<16000;i++){
 const v=seed(i*389);ctx.globalAlpha=.021+.21*v;ctx.fillStyle=i%3?'#574234':'#f4eee1';
 ctx.fillRect(seed(i*63+21)*512,seed(i*139+18)*512,.54+v*3.6,.35+v*2.1);
}
for(let i=0;i<145;i++){
 const v=seed(823*i);ctx.fillStyle=i%2?'#9b8674':'#e4d8bf';ctx.globalAlpha=.065+.19*v;
 ctx.beginPath();ctx.ellipse(seed(i*923+7)*512,seed(i*616+19)*512,4+v*24,1+v*50,v*.72,0,6.29);ctx.fill();
}
const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;
for(const m of [...pavers,ochre,verm,antique,cream,teal,walnut,patina,stone]){
 m.map=m.bumpMap=map;m.color.multiplyScalar(1.51);m.bumpScale=pavers.includes(m)?.024:.033;
}
function label(text,sub,g,w,h,x,y,z,color,ground){
 const c=document.createElement('canvas');c.width=768;c.height=193;
 const a=c.getContext('2d');
 a.fillStyle=ground;a.fillRect(0,0,768,193);a.strokeStyle=color;a.globalAlpha=.62;a.strokeRect(13,12,742,169);a.strokeRect(21,19,726,153);a.globalAlpha=1;
 a.textAlign='center';a.fillStyle=color;a.font='900 97px Georgia, serif';a.fillText(text,384,101,707);
 a.font='bold 30px sans-serif';a.fillText(sub,384,148,700);
 for(let i=0;i<2400;i++){
  a.globalAlpha=.038+seed(i*113)*.16;a.fillStyle=i%2?ground:color;
  a.fillRect(seed(i*74+19)*768,seed(i*27+71)*193,.4+seed(i*53)*5,.3+seed(i*62)*3);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.89}));
 o.position.set(x,y,z);g.add(o);
}
if(!town){
tile(floor,stone,-2,-.242,0,56,.37,28);
for(let i=0;i<66;i++){
 const x=-28.1+i*.786;
 for(let k=0;k<15;k++){
  const z=-5.84+k*.827+(i%2?.275:0),side=Math.abs(z)>2.47;
  const y=side?.013:-.043;
  tile(floor,pavers[Math.floor(seed(i*13+k*42)*pavers.length)],x,y,z,.774,.086,.805);
 }
}
for(const s of [-1,1]){
 for(let i=0;i<48;i++)tile(floor,pavers[i%8],-26.8+i*1.08,.008,s*2.83,1.057,.106,.295);
 for(let i=0;i<10;i++){
  const x=-25.14+i*5.15;
  tile(floor,ink,x,.063,s*2.83,.421,.015,.231);
  for(let j=-2;j<=2;j++)tile(floor,dark,x+j*.071,.075,s*2.83,.026,.018,.194);
 }
}
}
const assets=['wsc-arch-006-shop-interior-kit','w2b-rook-forge-tray','w2b-stock-wall','wsc-prop-006-west-flower-tub','w0b-closed-front-14m','town-gate-merchant-house','wsc-prop-021-timber-barrel','wsc-prop-012-deciduous-tree-far','wsc-prop-046-conifer-tree-far','wsc-gear-001-sword','wsc-gear-003-bow','wsc-gear-002-spear'];
const loader=new GLTFLoader();
const [oak,forge,stock,flowers,closed,house,barrel,tree,pine,sword,bow,spear]=await Promise.all(assets.map(async name=>(await loader.loadAsync('../../public/assets/wildshard-art/'+name+'.glb')).scene));
const bottom=o=>new T.Box3().setFromObject(o,true).min.y;
function extract(src,prefix){
 const root=new T.Group();src.updateMatrixWorld(true);
 src.traverse(o=>{if(o.isMesh&&o.name.startsWith(prefix)){const q=o.clone();o.matrixWorld.decompose(q.position,q.quaternion,q.scale);root.add(q)}});
 const bb=new T.Box3().setFromObject(root,true);
 if(bb.isEmpty())throw Error('No selected stock mesh '+prefix);
 const c=bb.getCenter(new T.Vector3());const group=new T.Group();root.position.set(-c.x,-bb.min.y,-c.z);group.add(root);return group;
}
function placeAligned(o,x,y,z,a=0){return place(o,x,y-bottom(o),z,a);}
const counter=extract(oak,'Oak_display_counter');
const counterFit=placeAligned(counter,-2.15,.056,4.70,0);blocked.push(counterFit);
const roots=[];
const lamps=new T.MeshStandardMaterial({color:'#ebbb73',emissive:'#e69947',emissiveIntensity:1.55,roughness:.33});
function buildShop(side){
 const g=new T.Group(),detail=new T.Group();g.add(detail);
 g.position.set(-.5,.056,side*6);g.rotation.y=side===-1?0:Math.PI;
 const rook=side===-1,base=rook?ochre:teal,upper=rook?verm:patina,h=rook?5.18:5.98;
 // 15 m archived frontage; the playable labels and interiors remain out of scope.
 tile(detail,base,0,h*.52,-3.65,15,h,5.95);
 for(const side of [-1,1])tile(detail,rook?verm:dark,side*4.30,1.35,-.319,6.4,2.60,.53);
 tile(detail,walnut,0,1.41,-.64,2.22,2.64,.055);
 for(let k=0;k<11;k++)tile(detail,ink,(k-5)*.193,1.655,-.607,.019,2.33,.025);
 tile(detail,upper,0,h*.50+1.31,-.32,15,h/2,.64);
 tile(detail,walnut,0,.93,.293,2.25,.102,.85);
 tile(detail,walnut,0,.47,.181,2.15,.864,.46);
 for(let k=0;k<9;k++)tile(detail,k%2?walnut:(rook?verm:teal),-.952+k*.238,.49,.425,.187,.775,.061);
 tile(detail,base,0,h*.52,-10.09,15,h,7.75);
 for(const x of [-7.35,7.35]){
  tile(detail,cream,x,2.16,-.04,.19,4.34,.30);
  for(let j=0;j<8;j++)tile(detail,j%2?stone:antique,x, .31+j*.51,.119,.30,.235,.075);
 }
 for(let row=0;row<2;row++)for(let j=0;j<24;j++){
  const m=(row+j)%3?stone:cream;
  tile(detail,m,-7.188+j*.62,.151+row*.27,.059,.600,.244,.235);
 }
 for(const x of [-6.21,-4.23,-2.20,2.2,4.23,6.21]){
  tile(detail,walnut,x,1.64,.039,1.89,1.79,.255);
  tile(detail,rook?windowDark:ink,x,1.69,.183,1.63,1.48,.043);
  for(const xx of [-.76,-.28,.28,.76]){
   tile(detail,walnut,x+xx,1.68,.222,.049,1.56,.05);
   if(Math.abs(x)<5.5)tile(detail,rook?amber:brass,x+xx*.85,1.39,.211,.037,.518,.034);
  }
  for(const y of [.91,1.55,2.43])tile(detail,walnut,x,y,.231,1.75,.048,.073);
  for(let q=0;q<7;q++)tile(detail,rook?base:dark,x-.72+q*.238,2.546,.248,.158,.094,.078);
  tile(detail,antique,x,.893,.262,1.924,.095,.259);
 }
 // Open recessed working counter (no walk-in space).
 tile(detail,ink,0,1.77,-.553,2.18,.069,.17);
 for(const x of [-1.02,1.02])tile(detail,walnut,x,1.55,.028,.145,2.69,.248);
 tile(detail,walnut,0,2.83,.108,2.41,.169,.255);
 for(let j=0;j<10;j++){
  const x=-6.65+j*1.48;
  tile(detail,upper,x,h-.83,.008,1.39,.66,.072);
  for(const y of [h-.57,h-1.13])tile(detail,j%2?brass:walnut,x,y,.088,1.36,.043,.031);
 }
 for(const y of [2.64,4.28,h]){
  tile(detail,walnut,0,y,.09,14.98,.092,.251);
  tile(detail,brass,0,y+.086,.105,14.96,.058,.197);
 }
 for(let j=0;j<36;j++){
  const x=-7.47+j*.426;
  const roof=tile(detail,j%3===0?antique:verm,x,h+.127,-.112,.399,.16,.73);
  roof.rotation.x=-.23;
  if(j%3===0)tile(detail,walnut,x,h-.18,.107,.067,.23,.306);
 }
 // New silhouette for the stitched overhead view. Original street presets
 // keep their existing frontage-only geometry.
 if(town){
  const panel=rook?verm:dark, seam=rook?antique:patina;
  const localRoof=6.86, angle=.251;
  for(const slope of [-1,1]){
   const z=-7.13+slope*3.43;
   const skin=tile(detail,panel,0,h+1.07,z,15.52,.136,localRoof+.38);
   skin.rotation.x=slope*angle;
   for(let i=0;i<27;i++){
    const rib=tile(detail,i%3===0?seam:panel,-7.52+i*.58,h+1.155,z,.054,.061,localRoof+.39);
    rib.rotation.x=slope*angle;
   }
   for(const e of [-1,1]){
    const fascia=tile(detail,walnut,e*7.733,h+1.018,z,.134,.23,localRoof+.39);
    fascia.rotation.x=slope*angle;
   }
  }
  for(const e of [-1,1]){
   const x=e*7.499;
   const face=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
    x,h+.035,-14.04,x,h+.035,-.220,x,h+1.91,-7.13
   ],3)).setAttribute('uv',new T.Float32BufferAttribute([0,0,3.8,0,1.9,.7],2));
   face.setIndex(e>0?[2,1,0]:[0,1,2]);face.computeVertexNormals();
   detail.add(new T.Mesh(face,rook?ochre:teal));
   rod(detail,walnut,[x,h+.12,-13.88],[x,h+1.90,-7.13],.05,.05,8);
   rod(detail,walnut,[x,h+1.90,-7.13],[x,h+.12,-.38],.05,.05,8);
  }
  rod(detail,seam,[-7.80,h+2.01,-7.13],[7.80,h+2.01,-7.13],.114,.114,12);
  tile(detail,rook?antique:patina,4.39,h+1.66,-9.55,.74,1.91,.62);
  tile(detail,walnut,4.39,h+2.58,-9.55,.89,.18,.76);
 }
 const fasciaY=rook?3.85:3.79;
 tile(detail,rook?antique:ink,0,fasciaY,.144,5.92,1.16,.090);
 label(rook?'TINKER ROOK':'OUTFITTER',rook?'UPGRADES  /  FORGE':'STOCK  /  TRADE',g,5.79,1.07,0,fasciaY,.201,rook?'#4b2a24':'#d8af73',rook?'#c38e5a':'#244644');
 if(rook)place(shopMarquee(),0,2.95,.19,0,g);
 else{
  // Deliberately different silhouette: iron-and-copper soffit instead of a striped canvas valance.
  for(let i=0;i<21;i++){
   const bx=(i-10)*.273;const hood=tile(detail,i%4===0?brass:patina,bx,3.08,.59,.286,.043,.90);
   hood.rotation.x=.403;tile(detail,ink,bx,2.889,1.025,.274,.095,.051);
  }
  for(const bx of [-2.63,0,2.63])rod(detail,walnut,[bx,2.55,.111],[bx,2.938,1.003],.050,.041,8);
 }
 for(const x of [-2.03,0,2.03]){
  pipe(detail,ink,[[x,4.68,.173],[x,4.76,.389],[x,4.67,.602],[x,4.52,.675]],.029);
  rod(detail,ink,[x,4.48,.681],[x,4.55,.681],.141,.079,14);
  rod(detail,lamps,[x,4.463,.681],[x,4.49,.681],.107,.091,14);
  const p=new T.PointLight('#ffad65',5.7,3.6,2);
  p.position.set(x,4.39,.681);g.add(p);
 }
 // Arched bracket and offset sign, high enough to leave the outside edge clear.
 if(rook){
  const lamp=new T.PointLight('#ffbc77',4.5,2.9,2);lamp.position.set(0,2.37,.12);g.add(lamp);
  for(const x of [-.73,.57]){
   rod(detail,brass,[x,2.60,-.18],[x,2.38,-.18],.019,.018,7);
   rod(detail,ink,[x,2.31,-.18],[x,2.38,-.18],.106,.071,10);
   rod(detail,lamps,[x,2.268,-.18],[x,2.316,-.18],.079,.062,10);
  }
  place(rookSign(),4.45,2.97,1.12,.64,g);
  pipe(detail,ink,[[4.10,3.81,.16],[4.22,3.93,.46],[4.38,3.89,.92],[4.58,3.76,1.38]],.041);
  for(const x of [4.23,4.66]) rod(detail,brass,[x,3.60,1.13],[x,3.84,1.02],.013,.013,7);
 }
 for(const x of [-6.76,6.76]){
  pipe(detail,patina,[[x,h+.07,.163],[x,h-.37,.34],[x,h*.54,.34],[x,.45,.34],[x-.18,.16,.54]],.055);
  for(const y of [.43,1.85,3.97])tile(detail,walnut,x,y,.243,.195,.07,.212);
 }
 g.remove(detail);g.add(batch(detail));scene.add(g);roots.push(g);
}
buildShop(-1);buildShop(1);

const props=[
 [flowers,-5.5,-4.81,0],[flowers,4.33,4.80,.24],[flowers,5.48,-5.24,-.3],
 [barrel,2.34,-4.51,.1],[barrel,3.04,-4.88,-.26]
];
for(const [o,x,z,a] of props)blocked.push(placeAligned(o,x,.056,z,a));
const fitForge=placeAligned(forge,-.49,1.045,-5.55,0);blocked.push(fitForge);
const fitStock=placeAligned(stock,-.61,.056,5.41,0);blocked.push(fitStock);
for(const [o,x,y,z,angle] of [[spear,-1.46,1.37,5.13,0],[sword,-.61,1.20,5.15,0],[bow,.14,1.43,5.13,0]]){
 blocked.push(place(o,x,y,z,angle));
}
function instance(src,placements,cast=true){
 src.updateMatrixWorld(true);const base=bottom(src),up=new T.Vector3(0,1,0);
 const instances=[];
 const ts=placements.map(([x,y,z,angle,scale=1])=>new T.Matrix4().compose(new T.Vector3(x,y-base*scale,z),new T.Quaternion().setFromAxisAngle(up,angle),new T.Vector3(scale,scale,scale)));
 src.traverse(o=>{
  if(!o.isMesh)return;
  const m=new T.InstancedMesh(o.geometry,o.material,placements.length);
  ts.forEach((tr,i)=>m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(tr,o.matrixWorld)));
  m.computeBoundingSphere();m.castShadow=cast;m.receiveShadow=true;scene.add(m);instances.push(m);
 });
 return instances;
}
if(!town){
const residences=[];
for(const s of [-1,1])for(const [x,z] of [[-17.9,10.1],[12.75,10.1],[22.1,9.8],[31,8.9]]){
 residences.push([x,.056,s*z,s===-1?0:Math.PI]);
}
instance(house,residences);
instance(tree,[[-10.3,0,-7.5,.2,.81],[7.95,0,-7.7,1.4,.9],[10.34,0,7.43,1.1,.86],[24.6,0,-5.65,1.17],[23.8,0,6.65,.1],[34.4,0,-3.1,1,.92],[39.4,0,4.9,.2,1.05]]);
instance(pine,[[36,0,-7,0,1.2],[37,0,8,.8],[44,0,-2,.2],[43,0,7,1.76],[47,0,-9,1.2]],false);
tile(all,stone,37.8,-.064,0,24,.12,27);
tile(all,stone,-1.2,-.30,0,105,.28,75);}
const west=town?await buildWest({scene,floor,tile,pavers,stone,loader,placeAligned,instance,house,tree,east,commons}):null;
const eastward=east?await buildEast({scene,floor,tile,pavers,loader,instance,pine}):null;
const civic=commons?await buildCommons({scene,loader}):null;
const paved=batch(floor);scene.add(paved);

// Existing closed-shop module (canonical lot behind each active shop).
for(const s of [-1,1])placeAligned(closed,-17.88,.056,s*6.15,s===-1?0:Math.PI);
function pennants(points){
 pipe(all,walnut,points,.013,40);
 for(let j=1;j<9;j++){
  const z=points[0][2]+j*(points[2][2]-points[0][2])/10;
  const k=Math.abs(z)/5.8,y=4.78+.88*k*k;
  const x=points[0][0];
  const v=new Float32Array([x,y,z-.15,x,y,z+.15,x+.048,y-.31,z-.042]);
  const m=(j%3===0?brass:(j%3===1?verm:teal)).clone();m.side=T.DoubleSide;
  const G=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(v,3));
  G.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,.45,0],2));G.computeVertexNormals();
  all.add(new T.Mesh(G,m));
 }
}
for(const x of [-9.85,7.08])pennants([[x,5.66,-5.8],[x,4.78,0],[x,5.66,5.8]]);
scene.add(batch(all));
scene.updateMatrixWorld(true);
const probes=new T.Raycaster(),down=new T.Vector3(0,-1,0);
let total=0,hits=0,min=Infinity,max=-Infinity;
for(let i=0;i<81;i++)for(let j=-4;j<=4;j++){
 probes.set(new T.Vector3(-22+i*.50,1.6,j*.38),down);const hit=probes.intersectObject(paved,true)[0];
 total++;if(hit){hits++;min=Math.min(min,hit.point.y);max=Math.max(max,hit.point.y)}
}
const bbox=object=>new T.Box3().setFromObject(object,true);
let clearance=Infinity;
for(const o of [...blocked,...roots]) {
 const bounds=bbox(o),nearest=bounds.min.z>0?bounds.min.z:bounds.max.z<0?-bounds.max.z:0;
 clearance=Math.min(nearest,clearance);
}
const [lo,hi]=[bbox(counterFit).min,bbox(counterFit).max];
const counterCenter=[(lo.x+hi.x)/2+zOrigin,lo.y,(lo.z+hi.z)/2];
const views={
 street:{from:[-11.30,1.73,-.31],to:[1.31,2.57,-3.85]},
 rook:{from:[4.23,1.76,-.07],to:[.96,2.80,-5.56]},
 outfitter:{from:[-4.44,1.70,-.83],to:[-.90,2.62,5.58]},
};
const view=query.get('view')??'street',preset=views[view]??views.street;
let fraction=east?.21:.12, traversal=null;
if(west&&!commons){
 const hud=document.createElement('label');hud.id='west-controls';
 hud.innerHTML='<span>Main Street to Brasswick</span><input aria-label="Walk from the shops to the plaza" type="range" min="0" max="1000" value="120">';
 if(east){
  hud.querySelector('span').textContent='Brasswick Square to East Gate';
  const input=hud.querySelector('input');input.setAttribute('aria-label','Follow the art route through East Gate');input.value='210';
 }
 document.body.append(hud);
 hud.querySelector('input').addEventListener('input',e=>{fraction=e.target.valueAsNumber/1000;render();});
 let floorCount=0,floorHits=0,clearanceChecks=0,blockedRays=0;
 const across=new T.Vector3(0,0,1);
 const steps=east?124:80;
 for(let i=0;i<=steps;i++){
  const {x,z,dx,dz}=path(i/steps);
  const u=east?-dz:0,v=east?dx:1;
  across.set(u,0,v);
  for(let j=-3;j<=3;j++){
   probes.set(new T.Vector3(x+u*j*.26,1.4,z+v*j*.26),down);
   floorCount++;
   const hit=probes.intersectObject(paved,true)[0];
   if(hit&&hit.point.y>=-.005&&hit.point.y<.10)floorHits++;
  }
  for(const y of [.22,.93,1.72]){
   probes.set(new T.Vector3(x-u*.9,y,z-v*.9),across);
   probes.far=1.8;clearanceChecks++;
   if(probes.intersectObjects([...blocked,...roots,...west.obstacles,...(eastward?.obstacles??[])],true).length)blockedRays++;
   probes.far=Infinity;
  }
 }
 traversal={length:path(0).length,floorCount,floorHits,clearanceChecks,blockedRays};
}

let lastWidth=0,lastHeight=0;
const civicPoses={
  commons:{from:[15.8,1.94,-1.2],to:[26.3,1.82,-14.65],phone:[15.96,1.99,-4.14],phoneTo:[23.25,1.99,-14.65]},
  trophies:{from:[19.70,1.85,-11.45],to:[22.2,1.91,-17.60],phone:[21.3,1.93,-9.7]},
  quests:{from:[30.9,1.83,10.14],to:[28.0,2.14,16.78],phone:[29.5,1.91,9.30]},
  contracts:{from:[34.7,1.88,-10.5],to:[38.1,1.95,-16.82],phone:[36.7,1.91,-9.80]},
  feats:{from:[7.19,1.83,-8.12],to:[10.34,1.31,-11.99],phone:[8.78,1.84,-8.25]},
};
let civicProof=null;
if(civic){
  let sampled=0,floorHits=0,blocked=0;
  const desks=[];
  for(const [key,root] of Object.entries(civic.roots)){
   desks.push({key,xz:[root.position.x-64,root.position.z],yaw:root.rotation.y});
   const forward=new T.Vector3(Math.sin(root.rotation.y),0,Math.cos(root.rotation.y));
   const across=new T.Vector3(forward.z,0,-forward.x);
   for(let i=0;i<17;i++)for(let j=-2;j<=2;j++){
    const origin=new T.Vector3(root.position.x,1.66,root.position.z).addScaledVector(forward,1.37+i*.205).addScaledVector(across,j*.29);
    probes.set(origin,down);sampled++;
    if(probes.intersectObject(paved,true)[0])floorHits++;
    probes.set(origin,forward);probes.far=.28;
    if(probes.intersectObjects([...west.obstacles,...civic.obstacles],true).length)blocked++;
    probes.far=Infinity;
   }
  }
  civicProof={desks,emptyFrameCount:civic.slots.length,sampled,floorHits,blocked};
}
function render(){
 camera.aspect=innerWidth/innerHeight;
 const portrait=camera.aspect<.65;
 const phone=portrait&&view==='rook'?{from:[3.30,1.85,1.55],to:[.95,2.66,-5.22]}:portrait&&view==='outfitter'?{from:[-3.60,1.78,-1.44],to:[-.93,2.56,5.57]}:null;
 const p=path(fraction);
 const art=west?view==='square'
  ?{from:portrait?[17.4,1.92,7.1]:[16.05,2.05,6.2],to:[28.1,5.66,-3.9]}
  :view==='overview'
  ?{from:portrait?[-18,37,47]:[-22,34,45],to:portrait?[15,3,-.2]:[13.5,3.1,-.4]}
  :{from:[p.x,1.753,p.z],to:[31.5,6.35,-1.1]}:null;
 const gateShot=east?(view==='gate'
   ?{from:portrait?[44.6,1.86,1.85]:[43.7,1.90,1.45],to:[57,4.45,.05]}
   :view==='overlook'
   ?{from:portrait?[29,27,40]:[30,27,35],to:[53,3.4,.25]}
   :{from:[p.x,1.753,p.z],to:[p.x+Math.max(5,14*p.dx),Math.min(4.06,2.21+Math.max(0,1.85-Math.abs(p.x-56)*.12)),T.MathUtils.lerp(p.z,0,.79)]}):null;
 const cv=civicPoses[view]??civicPoses.commons;
 const shot=civic?{from:portrait?cv.phone:cv.from,to:portrait?(cv.phoneTo??cv.to):cv.to}:gateShot??art??phone??preset;
 camera.fov=civic?(portrait?69:53):west?(portrait?72:57):phone?70:58;camera.updateProjectionMatrix();
 camera.position.set(...shot.from);camera.lookAt(...shot.to);
 if(lastWidth!==innerWidth||lastHeight!==innerHeight){
  r.setSize(innerWidth,innerHeight);lastWidth=innerWidth;lastHeight=innerHeight;
 }
 r.render(scene,camera);
}
window.addEventListener('resize',render);render();
window.galleryProof=()=>({view,total,hits,min,max,fixtureCenterlineSetback:clearance,counterCenter,
 shopLotsWorld:[[-72,-57,-20,-6],[-72,-57,6,20]],reservedKeeperPointsWorld:[[-64,-3.5],[-64,3.5]],
 town:!!west,traversal,civicProof,plan:west?plan:null,eastPlan:east?eastPlan:null,gateSpanMinY:eastward?.gateSpanMinY,gateOrigin:eastward?.gateOrigin,obeliskHeight:west?.height,hiddenWater:west?.hidden,routeCamera:west?camera.position.toArray():null,
 draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
