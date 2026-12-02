import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { deck,cabinet,deckAt,cabinetAt,deckSpec,seed,box,beam } from './kit.mjs';
import { cameraPose, mountTransfer } from '../slag-transfer/install.mjs';
const query=new URLSearchParams(location.search);
const view=query.get('view')??'arrival',transfer=query.get('slag'),restore=transfer==='before';
const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.06,170);
const r=new T.WebGLRenderer({antialias:true});r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.03;
r.setPixelRatio(Math.min(1.5,devicePixelRatio));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
document.body.append(r.domElement);
scene.background=new T.Color('#6c828e');scene.fog=new T.FogExp2('#788990',.011);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(r);
scene.environment=pmrem.fromScene(room,.11).texture;scene.environmentIntensity=.59;room.dispose();pmrem.dispose();
const sphere=new T.Mesh(new T.SphereGeometry(132,38,19),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;
 float h(vec2 p){return fract(sin(dot(p,vec2(121.3,67.5)))*43758.55);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(p);float e=max(0.,d.y);vec2 q=d.xz/(.20+e)*3.0;
 float g=n(q)*.55+n(q*2.06)*.27+n(q*4.11)*.13+n(q*8.23)*.05;
 vec3 base=mix(vec3(.49,.62,.67),vec3(.097,.25,.38),sqrt(e));
 float light=pow(max(0.,dot(d,normalize(vec3(-.7,.2,-.50)))),5.);
 vec3 layer=mix(vec3(.24,.31,.38),vec3(.98,.72,.42),light*.79+g*.23);
 base=mix(base,layer,smoothstep(.39,.67,g)*.82*smoothstep(-.1,.24,e));
 gl_FragColor=vec4(base,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));sphere.renderOrder=-95;scene.add(sphere);
scene.add(new T.HemisphereLight('#c3d6ef','#7a6b58',.80));
const sun=new T.DirectionalLight('#ffd5a1',2.28);
sun.position.set(19,28,-38);sun.target.position.set(37,0,-24);
Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-31,top:31,near:.1,far:88});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.00022;sun.castShadow=true;scene.add(sun,sun.target);
const ch=new T.Color();
const mat=(color,roughness=.88,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const mDark=mat('#242d30',.63,.45),mBrass=mat('#a98248',.65,.13),mOrange=mat('#bb7551',.80,.20);
const mFrame=mat('#494642',.62,.45),mRoof=mat('#535958',.86,.20),mPlinth=mat('#8b7961',.93,.04);
const mRib=mat('#74675b',.77,.37),mShadow=mat('#202328',.96),mLamp=new T.MeshStandardMaterial({color:'#f3c487',emissive:'#ffb34b',emissiveIntensity:.37,roughness:.68});
function modelBounds(o){return new T.Box3().setFromObject(o,true)}
let loader=new GLTFLoader();
const donorRoot='../../public/assets/wildshard-art/';
const load=async n=>(await loader.loadAsync(donorRoot+n+'.glb')).scene;
function place(source,x,y,z,yaw=0,s=1){
 const g=source.clone(true);g.position.set(x,y,z);g.rotation.y=yaw;g.scale.setScalar(s);
 g.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=true}});
 g.updateMatrixWorld(true);g.position.y+=y-modelBounds(g).min.y;g.updateMatrixWorld(true);scene.add(g);return g;
}
function repeated(source,rows,shadow=true){
 const sourceBox=modelBounds(source);source.updateMatrixWorld(true);
 const matrix=new T.Matrix4(),trans=new T.Object3D();
 source.traverse(m=>{
  if(!m.isMesh)return;
  const batch=new T.InstancedMesh(m.geometry,m.material,rows.length);
  rows.forEach(([x,y,z,yaw=0,s=1],i)=>{
   trans.position.set(x,y-sourceBox.min.y*s,z);trans.scale.setScalar(s);trans.rotation.y=yaw;trans.updateMatrix();
   batch.setMatrixAt(i,matrix.multiplyMatrices(trans.matrix,m.matrixWorld));
  });
  batch.castShadow=shadow;batch.receiveShadow=true;scene.add(batch);
 });
}
function artBatch(input){
 const bins=new Map();input.updateMatrixWorld(true);
 for(const o of input.children){
  const geo=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);
  if(o.material.map===null)geo.deleteAttribute('uv');
  if(!bins.has(o.material))bins.set(o.material,new Map());
  const m=bins.get(o.material),k=Object.keys(geo.attributes).sort().join(',');
  if(!m.has(k))m.set(k,[]);m.get(k).push(geo);
 }
 const group=new T.Group();group.name=input.name;
 for(const [mat,parts] of bins)for(const geos of parts.values()){
  group.add(new T.Mesh(mergeGeometries(geos),mat));geos.forEach(g=>g.dispose());
 }
 return group;
}
function floorMap(style){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const ctx=c.getContext('2d'),concrete=style==='concrete';
 ctx.fillStyle=concrete?'#9e8e78':'#414748';ctx.fillRect(0,0,1024,1024);
 for(let i=0;i<44500;i++){
  const x=seed(i*13+10)*1024,z=seed(i*19+11)*1024,m=seed(i*23+17);
  ctx.globalAlpha=.08+m*.21;ctx.fillStyle=i%2?'#c9ac88':'#403b31';ctx.fillRect(x,z,.5+m*(concrete?3.8:1.6),.4+m*2.4);
 }
 for(let i=0;i<118;i++){
  const x=seed(i*17+978)*1024,z=seed(i*11+607)*1024,k=seed(i*47+52);
  ctx.globalAlpha=.08;ctx.fillStyle=i%2?'#443f36':'#c9bc9f';ctx.beginPath();
  ctx.ellipse(x,z,6+k*85,5+k*40,k*6.28,0,6.28);ctx.fill();
 }
 if(concrete)for(const [x,z,k] of [[260,180,1],[787,447,1.64],[152,793,.78]]){
  ctx.beginPath();ctx.globalAlpha=.27;ctx.strokeStyle='#484033';ctx.lineWidth=2.7;
  for(let j=0;j<24;j++){const xx=x+j*8.4*k,zz=z+j*2.2*k+(seed(j*141)-.5)*18*k;if(j)ctx.lineTo(xx,zz);else ctx.moveTo(xx,zz)}
  ctx.stroke();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
const floorMats={};
function slab(label,x0,x1,z0,z1,y,style,tile){
 if(!floorMats[style])floorMats[style]=floorMap(style);
 const map=floorMats[style].clone();map.repeat.set((x1-x0)/tile,(z1-z0)/tile);
 const o=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),new T.MeshStandardMaterial({map,roughness:style==='concrete'?.88:.79}));
 o.name=label;o.rotation.x=-Math.PI/2;o.position.set((x0+x1)/2,y,(z0+z1)/2);o.receiveShadow=true;scene.add(o);return o;
}
const puddleMat=new T.MeshStandardMaterial({color:'#506469',roughness:.23,metalness:.54,transparent:true,opacity:.75});
puddleMat.onBeforeCompile=s=>{
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 uvWet;')
  .replace('#include <uv_vertex>','#include <uv_vertex>\nuvWet=uv;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 uvWet;')
 .replace('#include <color_fragment>',`#include <color_fragment>
 float edge=length(uvWet-.5)*2.;
 float silt=sin(uvWet.x*15.+uvWet.y*17.)*.083;
 diffuseColor.rgb *= 0.92+(.25*uvWet.y+silt);
 diffuseColor.a *= (1.-smoothstep(.56,.99,edge+silt));`);
};
function puddle(x,z,wx,wz,k){
 const p=[0,0,0],ix=[],uv=[.5,.5];
 for(let i=0;i<=26;i++){
  const a=i/26*Math.PI*2,r=.87+.14*seed(k+(i%26)*29);
  p.push(Math.cos(a)*wx*r,0,-Math.sin(a)*wz*r);
  uv.push(.5+.5*Math.cos(a),.5+.5*Math.sin(a));if(i)ix.push(0,i,i+1);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const o=new T.Mesh(g,puddleMat);o.position.set(x,.007,z);o.receiveShadow=true;scene.add(o);
}
function stillWater(x,z,w,d){
 const verts=[0,0,0],uv=[.5,.5],idx=[];
 for(let i=0;i<=48;i++){
  const j=i%48,t=j/48*Math.PI*2;
  const rad=.9+.10*Math.sin(t*5+.8)+.045*Math.sin(t*9+1.2);
  verts.push(Math.cos(t)*w*rad,Math.sin(t)*d*rad,0);
  uv.push(.5+.5*Math.cos(t),.5+.5*Math.sin(t));
  if(i)idx.push(0,i,i+1);
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
  .setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const base=Reflector.ReflectorShader;
 const shader={uniforms:base.uniforms,
  vertexShader:base.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv; varying vec2 edgeUV;')
   .replace('vUv = textureMatrix','edgeUV=uv; vUv = textureMatrix'),
  fragmentShader:base.fragmentShader.replace('varying vec4 vUv;','varying vec4 vUv; varying vec2 edgeUV;')
   .replace('vec4 base = texture2DProj( tDiffuse, vUv );',`vec2 uvP=vUv.xy/vUv.w;
     vec2 b=vec2(.0014,.0019);
     uvP += vec2(sin(uvP.y*73.),sin(uvP.x*167.+uvP.y*13.))*.0018;
     vec4 base=(texture2D(tDiffuse,uvP)*2.+texture2D(tDiffuse,uvP+b)+texture2D(tDiffuse,uvP-b))*.25;`)
   .replace('1.0 );\n\n\t\t\t#include <tonemapping_fragment>', '(.83-.15*smoothstep(.2,.6,edgeUV.y))*(1.-smoothstep(.67,.99,2.*length(edgeUV-.5))) );\n\n\t\t\t#include <tonemapping_fragment>')
 };
 const reflector=new Reflector(geo,{textureWidth:520,textureHeight:320,color:'#615d53',multisample:0,clipBias:.001,shader});
 reflector.material.transparent=true;reflector.material.depthWrite=false;
 reflector.rotation.x=-Math.PI/2;reflector.position.set(x,.011,z);reflector.renderOrder=2;scene.add(reflector);
 return reflector;
}
function boxLit(name,x,y,z,w,h,d,m,rz=0,ry=0){
 const o=box(scene,name,x,y,z,w,h,d,m,rz,ry);o.castShadow=true;o.receiveShadow=true;return o;
}
function wallShed(x,z,w,d,k){
 // Shed fronts face the weighbridge. Roofs and ribbing remain scenery, not an export.
 boxLit('Poured loading plinth',x,.26,z,w+.4,.52,d+.65,mPlinth);
 const h=5.10+k*.18;
 boxLit('Ironwork warehouse mass',x,h/2+.44,z,w,h,d,mRib);
 boxLit('Dark loading recess',x+.48,1.75,z+d*.503,w*.46,2.67,.045,mShadow);
 const n=Math.floor(w/.28), ribs=new T.InstancedMesh(new T.BoxGeometry(.045,h-.16,.104),mRoof,n);
 const tmp=new T.Matrix4();
 for(let i=0;i<n;i++){
  const xx=x-w/2+(i+.5)*w/n;
  const yy=Math.abs(xx-x-.48)<w*.233?(h-2.7)/2+3.13:h/2+.54;
  tmp.makeScale(1,Math.abs(xx-x-.48)<w*.233?(h-2.7)/h:1,1).setPosition(xx,yy,z+d*.515);
  ribs.setMatrixAt(i,tmp);ribs.setColorAt(i,ch.setHSL(.08,.10,.48+seed(i+k*16)*.19));
 }
 ribs.castShadow=true;ribs.receiveShadow=true;scene.add(ribs);
 for(const s of [-1,1]){
  const roof=boxLit('Standing-seam warehouse roof',x,h+.90,z+s*d*.25,w+.66,.134,d*.56,mRoof);
  roof.rotation.x=s*.19;
  boxLit('Oxide warehouse verge',x+s*(w*.5+.06),h-.04,z+d*.515,.28,.27,.23,mOrange);
  boxLit('Forklift wear rail',x+.48+s*w*.25,1.61,z+d*.53,.14,2.58,.16,mBrass);
 }
 boxLit('Warehouse loading fascia',x,h-.03,z+d*.519,w+.20,.29,.22,mOrange);
 const light=boxLit('Industrial bulkhead',x+.48,3.34,z+d*.534,.48,.185,.20,mLamp);light.castShadow=false;
}
function paint(x,z,w,d,ry=0,shadow='#c49648'){
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({color:shadow,roughness:.93}));
 o.rotation.x=-Math.PI/2;o.rotateZ(ry);o.position.set(x,.010,z);o.receiveShadow=true;scene.add(o);
 return o;
}
function resize(){
 const phone=innerWidth/innerHeight<.8;camera.aspect=innerWidth/innerHeight;
 camera.fov=phone?65:52;
 if(transfer){
  cameraPose(camera,view,phone);
 }else if(view==='scale'){
  camera.position.set(phone?41.55:42.60,1.72,phone?-24.25:-23.7);
  camera.lookAt(38.21,phone?1.14:1.03,-30.30);
 }else if(view==='deck'){
  camera.position.set(phone?32.61:32.17,2.28,phone?-17.80:-16.64);
  camera.lookAt(36.49,1.23,-30.45);
 }else{
  camera.position.set(phone?31.6:28.2,1.79,phone?-6.55:-5.54);
  camera.lookAt(36.8,1.67,-26.3);
 }
 sphere.position.copy(camera.position);camera.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);
}
try{
 const plan=await fetch('../../project/layouts/e1-first-cover-cradle-proof.json').then(r=>r.json());
 const keys=['e1-first-cover-cradle','wsc-prop-009-stacked-pallets','wsc-module-018-road-gate-gantry',
  'wsc-prop-053-robot-dock','wsc-module-024-floodlight-tower','wsc-prop-054-yard-shed',
  'wsc-module-023-corrugated-yard-fence','wsc-prop-058-shipping-container','haul-crate','wsc-prop-013-tall-industrial-lamp',
  'wsc-prop-010-traffic-cone','wsc-prop-046-conifer-tree-far'];
 const [cover,pallets,gantry,dock,tower,shed,rail,container,crate,lamp,cone,tree]=await Promise.all(keys.map(load));
 slab('Industrial grade',-37,160,-117,30,-.080,'concrete',18);
 const asphalt=slab('17 m archived Iron Road envelope',plan.ROAD.x0,111,-plan.ROAD.half,plan.ROAD.half,0,'asphalt',13);
 const slabFns=[
  slab('Apron west',10,deckAt[0]-1.8,-48,-8.5,0,'concrete',9.5),
  slab('Apron east',deckAt[0]+1.8,65,-48,-8.5,0,'concrete',9.5),
  slab('Near bridge landing',deckAt[0]-1.8,deckAt[0]+1.8,deckAt[2]+4.175,-8.5,0,'concrete',9.5),
  slab('Far bridge landing',deckAt[0]-1.8,deckAt[0]+1.8,-48,deckAt[2]-4.175,0,'concrete',9.5)
 ];
 // Below the installed deck, never above it. Visible only in the narrow perimeter clearance.
 slab('Bridge bearing recess',deckAt[0]-1.8,deckAt[0]+1.8,deckAt[2]-4.2,deckAt[2]+4.2,-.105,'asphalt',6);
 const coverBounds=plan.rows.map(({x,z,ry})=>modelBounds(place(cover,x,0,z,ry)));
 for(let i=0;i<29;i++){
  const x=10.5+i*1.855;
  paint(x,-8.52,1.31,.08,0,'#c99443');
 }
 for(const x of [33.18,38.25])for(let i=0;i<10;i++)paint(x,-9.4-2.78*i,.072,1.9,0,'#c29851');
 for(const x of [31.92,40.49])for(let j=0;j<10;j++)paint(x,-22.8-j*.44,.21,.08,.52,'#aa7937');
 for(let i=0;i<22;i++){
  const x=13+seed(i*7+21)*49,z=-12-29*seed(i*11+1);
  if(Math.abs(x-deckAt[0])<2.03)continue;
  puddle(x,z,.55+seed(i+34)*1.60,.24+seed(i+45)*1.15,i);
 }
 for(const [x,z,sx,sz] of [[30.3,-16.4,2.35,.48],[39.8,-19.2,1.51,.87],[30.3,-33.4,1.37,.52],[44.2,-32.0,2.58,1.21],[25.2,-25.4,.95,.45],[38.0,-38.5,1.25,.93]])puddle(x,z,sx,sz,x+z);
 for(const [x,z,w,d,k] of [[23.7,-46.2,18.6,7.2,1],[46.5,-47.2,14.2,8.6,2],[66.5,-43,15.7,8.4,3]])wallShed(x,z,w,d,k);
 repeated(pallets,[[25,-34,-.13,1.04],[17,-32,.2,1.0],[47,-34,.13,1],[47,-19,.08,.87],[53,-26,.17,1.17],[57,-41,-.16,1.1]].map(([x,z,yaw,s])=>[x,0,z,yaw,s]));
 repeated(crate,[[20,-27,.12,.91],[25,-32,.19,1.2],[45,-28,.07,1.17],[55,-19,.43,.96],[48,-37,-.09,1.17]].filter(([x])=>!transfer||restore||x!==20).map(([x,z,yaw,s])=>[x,0,z,yaw,s]));
 place(gantry,35.65,0,-40,0,.96);place(dock,46,0,-34,.64,1.03);
 place(tower,54.8,0,-37,.27,.94);place(lamp,transfer&&!restore?26.9:24.3,0,transfer&&!restore?-20.60:-22,0,.91);
 place(shed,12.9,0,-32,.28,.92);
 repeated(rail,Array.from({length:4},(_,j)=>[61.9,0,-13.5-j*4.1,Math.PI/2,1]));
 repeated(container,[[57,-28,1],[62,-37,.87],[57,-32,1]].map(([x,z,k])=>[x,0,z,Math.PI/2,k]));
 repeated(cone,[[38.16,-24.7],[38.19,-31.7],[33.17,-31.7],[45.9,-21.4]].map(([x,z])=>[x,0,z,0,.86]));
 repeated(tree,Array.from({length:23},(_,j)=>[-4+j*4.1,-.08,-55-seed(510+j*3)*28,seed(j*71)*6.28,.58+.65*seed(j)]),false);
 for(let j=0;j<10;j++){
  const hill=new T.Mesh(new T.SphereGeometry(1,24,10),mat(j%2?'#586b6d':'#67736e'));
  hill.scale.set(16+seed(j+6)*14,5+seed(j*7)*9,10+seed(j+3)*12);
  hill.position.set(-18+j*14,-4,-74-seed(j+18)*21);scene.add(hill);
 }
 const bridge=artBatch(deck()),gauge=artBatch(cabinet());bridge.position.set(...deckAt);gauge.position.set(...cabinetAt);gauge.rotation.y=-.14;
 for(const item of [bridge,gauge]){
  item.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
  scene.add(item);
 }
 stillWater(31.8,-18.8,2.78,2.17);
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),deckCandidates=[asphalt,...slabFns,bridge];
 let maxY=-Infinity,minY=Infinity,rays=0,deckRays=0;
 for(let i=0;i<=118;i++){
  const z=-6.5-i*.25;
  for(const x of [deckAt[0]-.65,deckAt[0],deckAt[0]+.65]){
   ray.set(new T.Vector3(x,1.5,z),down);
   const hit=ray.intersectObjects(deckCandidates,true)[0];
   if(!hit)throw Error('Gap on weighbridge study line '+[x,z]);
   minY=Math.min(hit.point.y,minY);maxY=Math.max(hit.point.y,maxY);rays++;
   if(z<deckAt[2]-0.1+3.93&&z>deckAt[2]+0.1-3.93&&hit.object.parent===bridge)deckRays++;
  }
 }
 if(transfer)window.transferProof=await mountTransfer({T,scene,loader,plan,coverBounds,ground:deckCandidates,before:restore});
 const coverClearance=Math.min(...coverBounds.map(b=>Math.max(deckAt[0]-b.max.x,b.min.x-deckAt[0])))-.65;
 window.freightProof=()=>({view,routeRays:rays,bridgeRays:deckRays,
  minGround:+minY.toFixed(4),maxGround:+maxY.toFixed(4),coverClearance:+coverClearance.toFixed(3),
  bridgeDimensions:[deckSpec.width,deckSpec.length],archivedCover:plan.rows.length,
  roadWidth:plan.ROAD.half*2,triangles:r.info.render.triangles,draws:r.info.render.calls,
  screenshotOnly:true});
 resize();r.render(scene,camera);addEventListener('resize',()=>{resize();r.render(scene,camera)});
 document.documentElement.dataset.ready='true';
}catch(e){document.querySelector('#error').textContent=e.message;throw e}
