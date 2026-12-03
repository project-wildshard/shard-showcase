import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {basin,plant,origin,halfX,halfZ,height,profile,yardColor,rng} from './kit.mjs';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const p=new URLSearchParams(location.search), on=!p.has('before');
const fixture=await fetch('../../project/layouts/e3-screen-grid-proof.json').then(r=>{if(!r.ok)throw Error('E3 fixture missing');return r.json()});
const loader=new GLTFLoader(), source=await loader.loadAsync('../../project/layouts/e3-suspended-pillar-screen.glb');
const scene=new T.Scene();scene.background=new T.Color(0x9b9f95);scene.fog=new T.FogExp2(0x959e93,.013);
const A=new T.Vector3(...origin);
const rel=(x,z)=>[x-A.x,z-A.z];
const engine=new T.WebGLRenderer({antialias:true});
engine.setPixelRatio(1);engine.setSize(innerWidth,innerHeight);
engine.toneMapping=T.ACESFilmicToneMapping;engine.toneMappingExposure=1.04;
engine.shadowMap.enabled=true;engine.shadowMap.type=T.PCFShadowMap;
document.body.append(engine.domElement);
const gen=new T.PMREMGenerator(engine),room=new RoomEnvironment();scene.environment=gen.fromScene(room,.1).texture;scene.environmentIntensity=.57;room.dispose();gen.dispose();
scene.add(new T.HemisphereLight(0xd2e0dd,0x6e5846,1.19));
const sun=new T.DirectionalLight(0xffd0a3,3.35);
sun.position.set(-16,8,-11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-27,right:27,top:17,bottom:-17,near:.7,far:58});
sun.shadow.normalBias=.045;sun.shadow.bias=-.0002;scene.add(sun);
// A precise rectangular seam permits direct before/after surface substitution.
const gx=[-72,-halfX,halfX,72],gz=[-72,-halfZ,halfZ,72],tiles=[];
for(let iz=0;iz<3;iz++)for(let ix=0;ix<3;ix++){
 const w=gx[ix+1]-gx[ix],d=gz[iz+1]-gz[iz],g=new T.PlaneGeometry(w,d,Math.ceil(w),Math.ceil(d));
 g.rotateX(-Math.PI/2);g.translate(gx[ix]+w/2,0,gz[iz]+d/2);tiles.push([g,ix===1&&iz===1]);
}


const rand=rng(476);
const scratch=document.createElement('canvas');scratch.width=scratch.height=256;const c=scratch.getContext('2d'),img=c.createImageData(256,256);
for(let i=0;i<img.data.length;i+=4){const v=Math.floor(152+rand()*103);img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255}
c.putImageData(img,0,0);const grain=new T.CanvasTexture(scratch);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(77,77);grain.colorSpace=T.SRGBColorSpace;grain.anisotropy=8;
const yardMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:grain});
let removed;const reviewGround=[];
for(const [g,inside] of tiles){
 const positions=g.attributes.position,colors=[];
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i),c=yardColor(x,z);
  colors.push(c.r,c.g,c.b);
  g.attributes.uv.setXY(i,x/150+.5,z/150+.5);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const o=new T.Mesh(g,yardMat);o.receiveShadow=true;scene.add(o);
 if(inside)removed=o;else reviewGround.push(o);
}

// Distant landscape is staging beyond the north zone line, and never exported.
const ridgeMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
for(let layer=0;layer<3;layer++){
 const geo=new T.PlaneGeometry(210,43,84,15);geo.rotateX(-Math.PI/2);
 const a=geo.attributes.position,c=[];
 for(let i=0;i<a.count;i++){
  const x=a.getX(i)-1,z=a.getZ(i),amplitude=1.2+layer*.8;
  const taper=Math.sin((z+21.5)/43*Math.PI);
  const y=taper*(1.9+layer*3.4+amplitude*(1.3+Math.sin(x*.12+layer)+Math.cos(x*.24-layer)*.33+Math.sin(x*.27+z*.29)*.23)+rand()*.25);
  a.setXYZ(i,x,y-.16,z-78-layer*19);
  const cc=new T.Color([0x69665b,0x66716b,0x718080][layer]).multiplyScalar(.90+rand()*.19);c.push(cc.r,cc.g,cc.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();scene.add(new T.Mesh(geo,ridgeMat));
}
const clones=[];
for(const row of fixture.rows.filter(r=>r.installedInFixture)){
 const model=source.scene.clone(true),[x,z]=rel(row.x,row.z);
 model.name='Archived E3 screen '+row.ordinal;model.position.set(x,0,z);model.rotation.y=row.ry;
 model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 scene.add(model);clones.push({row,model});
}
const floor=basin(), bed=floor.children[0];
scene.add(floor);
bed.material.map=grain;
bed.geometry.attributes.uv && (()=>{const a=bed.geometry.attributes.position,b=bed.geometry.attributes.uv;for(let i=0;i<a.count;i++)b.setXY(i,a.getX(i)/150+.5,a.getZ(i)/150+.5);})();
const scatter=rng(31803),varieties=[plant(0,532),plant(1,206),plant(2,952)],instances=[[],[],[]],seat=[];
for(const [x,z,t,s,a] of [[-4.75,-4.10,1,1.21,1.9],[-3.25,-5.78,2,.88,2.8],[3.89,-4.68,2,1.05,.42],[4.82,-3.15,1,.73,3.05],[-4.8,3.45,2,.93,1.11],[2.68,5.93,1,.82,2.42]]){
 const y=height(x,z);if(y<-.27)throw Error('Alder below low water '+[x,y,z]);seat.push({x,y,z,t});instances[t].push([x,y-.043,z,s,a]);
}
for(let k=0;k<275;k++){
 const a=scatter()*6.283,h=.78+scatter()*.30;
 const z=Math.sin(a)*h*6.82,x=Math.cos(a)*h*5.65+.78*Math.sin(z*.39),y=height(x,z),q=profile(x,z),t=0;
 if((z>4.1&&x>-2.7&&x<1.7&&k%8)|| (x>3.85&&z>1.8&&k%3))continue;
 const scale=.43+scatter()*.75,reach=scale*.56;
 if(Math.abs(x)+reach>halfX-.043||Math.abs(z)+reach>halfZ-.043||y<-.21||q<.82)continue;
 if(seat.some(n=>Math.hypot(n.x-x,n.z-z)<(n.t?.70:.24)))continue;
 const theta=scatter()*6.28;
 instances[t].push([x,y-.043,z,scale,theta]);seat.push({x,y,z,t});
}
const reeds=new T.Group(),caster=new T.Object3D();
for(const [i,set] of instances.entries())for(const proto of varieties[i].children){
 const inst=new T.InstancedMesh(proto.geometry,proto.material,set.length);
 inst.castShadow=inst.receiveShadow=true;
 for(const [j,[x,y,z,s,a]] of set.entries()){
  caster.position.set(x,y,z);caster.scale.setScalar(s);caster.rotation.y=a;caster.updateMatrix();inst.setMatrixAt(j,caster.matrix);
 }
 reeds.add(inst);
}
scene.add(reeds);scene.updateMatrixWorld(true);
const additions=[floor,reeds], ray=new T.Raycaster(),v=(x,y,z)=>new T.Vector3(x,y,z),down=v(0,-1,0);
const hits=(o,d,n,objects=additions)=>{ray.set(o,d);ray.far=n;return ray.intersectObjects(objects,true);};
let screens=0,posts=0,exclusion=0,entries=0,seats=0,seamChecks=0;
for(const {model,row} of clones){
 if(model.position.distanceTo(v(row.x-A.x,0,row.z-A.z))>1e-9||model.rotation.y!==row.ry)throw Error('Archived placement changed');
 for(let i=0;i<=14;i++)for(const y of [.22,.78,1.38,2.02]){
  const a=model.localToWorld(v(-2.8+i*.4,y,-2.7)),b=model.localToWorld(v(-2.8+i*.4,y,2.7));
  if(hits(a,b.clone().sub(a).normalize(),a.distanceTo(b)).length)throw Error('Basin blocks screen opening');
  screens++;
 }
 for(const x of [-4,4])for(const z of [-.8,0,.8]){
  if(hits(model.localToWorld(v(x,3,z)),down,4).length)throw Error('Basin under pinned supports');
  posts++;
 }
}
for(const p of fixture.dayPacks){
 for(let i=0;i<48;i++)for(const y of [.18,.66,1.32,2.4]){
  const a=i*Math.PI/24,[x,z]=rel(p.x,p.z);
  if(hits(v(x,y,z),v(Math.cos(a),0,Math.sin(a)),8).length)throw Error('Art enters original clear circle');
  exclusion++;
 }
 if(Math.hypot(Math.max(Math.abs(p.x-origin[0])-halfX,0),Math.max(Math.abs(p.z-origin[2])-halfZ,0))<8)throw Error('Basin rectangle intersects protected circle');
}
for(let x=122;x<=128.1;x+=.6)for(let z=-224;z<=-188;z+=1){
 const [a,b]=rel(x,z);if(hits(v(a,3,b),down,4).length)throw Error('Art inside original entry band');entries++;
}
for(const {x,y,z} of seat){const m=hits(v(x,2,z),down,3,[bed])[0]?.point.y;if(!Number.isFinite(m)||Math.abs(m-y)>.028)throw Error('Plant seat not fitted');seats++;}
for(let h=0;h<=40;h++){
 const x=halfX*(2*h/40-1),z=halfZ*(2*h/40-1);
 for(const [a,b] of [[x,halfZ],[-halfX,z],[x,-halfZ],[halfX,z]]){
  if(Math.abs(height(a,b))>1e-8)throw Error('Terrain seam above grade');seamChecks++;
 }
}
const bounds=new T.Box3().setFromObject(floor,true).union(new T.Box3().setFromObject(reeds));
if(bounds.min.x<-halfX-.001||bounds.max.x>halfX+.001||bounds.min.z<-halfZ-.001||bounds.max.z>halfZ+.001)throw Error('Plant overhangs wetland footprint');
if(bounds.min.x+A.x<fixture.zone.x0||bounds.max.x+A.x>fixture.zone.x1||bounds.min.z+A.z<fixture.zone.z0||bounds.max.z+A.z>fixture.zone.z1)throw Error('Art outside Band 3');
window.study={scope:'Static wetland art in the archived Band 3 screen review fixture; the review floor patch is not native terrain. No rule, encounter, movement or water simulation changes.',origin,
 footprint:[halfX*2,halfZ*2],archive:fixture.archive,screensRetained:clones.length,screenClearance:screens,postClearance:posts,preservedClearCircleSamples:exclusion,entryChecks:entries,plantSeats:seats,plantCounts:instances.map(s=>s.length),gradeSeam:seamChecks,
 originalRejected:fixture.rows.filter(r=>!r.installedInFixture).map(r=>r.ordinal),worldBounds:[bounds.min.clone().add(A).toArray(),bounds.max.clone().add(A).toArray()]};
window.exportModels=async()=>{
 const out=[],plantSet=new T.Group();plantSet.name='Alderglass · three riparian plants';
 [0,1,2].forEach(i=>{const o=varieties[i].clone();o.position.x=i*3.14;plantSet.add(o)});
 const wetland=basin();
 for(const [filename,obj] of [['wsc-module-112-alderglass-basin.glb',wetland],['wsc-prop-171-alderglass-riparian-set.glb',plantSet]]){
  const data=await new GLTFExporter().parseAsync(obj,{binary:true}),local=new T.Box3().setFromObject(obj,true),re=(await loader.parseAsync(data,'')).scene,b=new T.Box3().setFromObject(re,true);
  if(local.min.distanceTo(b.min)>1e-5||local.max.distanceTo(b.max)>1e-5)throw Error('Asset bounds changed');
  let triangles=0,meshes=0;
  re.traverse(o=>{if(o.isMesh){if(!o.geometry.hasAttribute('color'))throw Error('Baked colors missing');meshes++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;}});
  if(meshes!==(filename.includes('-set')?6:3))throw Error('Model pieces lost on reimport');
  const u=new Uint8Array(data);let raw='';for(let i=0;i<u.length;i+=16384)raw+=String.fromCharCode(...u.subarray(i,i+16384));
  out.push({filename,b64:btoa(raw),bytes:u.length,triangles,meshes,min:b.min.toArray(),max:b.max.toArray()});
 }
 return out;
};
for(const o of additions)o.visible=on;
removed.visible=!on;
const portrait=innerWidth<600;
const poses={
 approach:portrait?[[-8.3,3.95,9.72],[.30,.32,-.45],63]:[[-9.13,4.52,9.85],[.25,.49,-.58],52],
 detail:portrait?[[-2.3,2.58,5.27],[.72,.14,-1.85],56]:[[-2.08,2.71,5.07],[.73,.33,-1.53],55],
 wide:portrait?[[-11.8,12.8,17.80],[2.5,.0,-2.48],63]:[[-13.7,13.1,18.6],[3.0,.0,-3.5],54]
};
const [eye,look,fov]=poses[p.get('view')]??poses.approach;
const camera=new T.PerspectiveCamera(fov,innerWidth/innerHeight,.1,175);
camera.position.set(...eye);camera.lookAt(...look);engine.render(scene,camera);
document.documentElement.dataset.ready='true';
