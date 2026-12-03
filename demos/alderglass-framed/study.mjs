import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {framing} from './framing.mjs';
import {basin,plant,origin,halfX,halfZ,height,profile,yardColor,rng} from './kit.mjs';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const p=new URLSearchParams(location.search), on=p.get('mode')!=='control';
const fixture=await fetch('../../project/layouts/e3-screen-grid-proof.json').then(r=>{if(!r.ok)throw Error('E3 fixture missing');return r.json()});
const loader=new GLTFLoader(), source=await loader.loadAsync('../../project/layouts/e3-suspended-pillar-screen.glb');
const scene=new T.Scene();scene.background=new T.Color(0x9b9f95);scene.fog=new T.FogExp2(on?0xa4aea5:0x959e93,on?.0095:.013);
if(on){
 const sky=new T.Mesh(new T.SphereGeometry(160,32,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{zenith:{value:new T.Color(0x5c7891)},horizon:{value:new T.Color(0xc3c6a7)}},
  vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;uniform vec3 zenith,horizon;void main(){
   vec3 d=normalize(dir);float h=clamp(d.y,0.,1.);
   float shelves=sin(d.y*43.+sin(d.x*5.)*.9)*sin(d.y*11.+d.z*3.);
   vec3 c=mix(horizon,zenith,smoothstep(-.03,.44,h));
   c+=.033*shelves*smoothstep(.01,.07,h)*(1.-smoothstep(.23,.66,h));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));sky.renderOrder=-100;scene.add(sky);
}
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
let gradedGrain=grain;
if(on){
 const image=c.createImageData(256,256);
 const field=(x,y)=>Math.sin(x/256*6.2831853)*Math.cos(y/256*12.56637)*.45
    +Math.cos((x+2*y)/256*25.13274)*.22+Math.sin((x-y)/256*69.11504)*.12;
 const detail=rng(776133);
 for(let i=0;i<image.data.length;i+=4){
  const x=(i/4)%256,y=Math.floor(i/1024);
  const v=214+field(x,y)*27+(detail()-.5)*17;
  image.data[i]=v+.6;image.data[i+1]=v;image.data[i+2]=v-2.4;image.data[i+3]=255;
 }
 const sheet=document.createElement('canvas');sheet.width=sheet.height=256;
 sheet.getContext('2d').putImageData(image,0,0);
 gradedGrain=new T.CanvasTexture(sheet);gradedGrain.colorSpace=T.SRGBColorSpace;
 gradedGrain.wrapS=gradedGrain.wrapT=T.RepeatWrapping;gradedGrain.repeat.set(16,16);gradedGrain.anisotropy=8;
}
const yardMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:gradedGrain});
if(on)yardMat.onBeforeCompile=shader=>{
 shader.uniforms.basinGrain={value:grain};
 shader.fragmentShader='uniform sampler2D basinGrain;\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
  vec2 yardXZ=(vMapUv/16.-.5)*150.;
  float edgeDistance=max(abs(yardXZ.x)-7.4,abs(yardXZ.y)-8.2);
  float blendToGravel=smoothstep(.01,3.20,edgeDistance);
  vec4 oldGrain=texture2D(basinGrain,vMapUv*(77./16.));
  vec4 gravel=texture2D(map,vMapUv);
  diffuseColor*=mix(oldGrain,gravel,blendToGravel);
 `);
};

let removed;const reviewGround=[];
for(const [g,inside] of tiles){
 const positions=g.attributes.position,colors=[];
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i),c=yardColor(x,z);
  if(on&&!inside){
    const edge=Math.max(Math.abs(x)-halfX,Math.abs(z)-halfZ);
    const soil=T.MathUtils.smoothstep(edge,0,4);
    const route=Math.abs(x+8.9+.45*Math.cos(z*.115));
    const patch=.5+.22*Math.sin(x*.27+z*.29)+.18*Math.sin(z*.45-x*.31)+.095*Math.cos(x*.66+z*.59);
    const moss=T.MathUtils.smoothstep(route,.75,3.2)*T.MathUtils.smoothstep(patch,.16,.78)*soil;
    c.lerp(new T.Color(0x525940),.91*moss);
    c.lerp(new T.Color(0x4f483c),.69*soil*(1-T.MathUtils.smoothstep(route,.61,1.85)));
  }
  colors.push(c.r,c.g,c.b);
  g.attributes.uv.setXY(i,x/150+.5,z/150+.5);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const o=new T.Mesh(g,yardMat);o.receiveShadow=true;scene.add(o);
 if(inside)removed=o;else reviewGround.push(o);
}

// Distant landscape is staging beyond the north zone line, and never exported.
const oldBackdrop=new T.Group();scene.add(oldBackdrop);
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
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();oldBackdrop.add(new T.Mesh(geo,ridgeMat));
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
const frame=framing(scene,fixture,origin);
oldBackdrop.visible=!on;frame.ridges.visible=frame.planting.visible=on;
removed.visible=false;
scene.updateMatrixWorld(true);
const portrait=innerWidth<600;
const camera=new T.PerspectiveCamera(portrait?62:51,innerWidth/innerHeight,.1,196);
const route=(t)=>v(-8.86+.24*Math.sin(Math.PI*t),1.66,12.5-20*t);
let swept=0,miss=0,near=Infinity;
const blocked=[...clones.map(n=>n.model),floor,reeds];
for(let j=0;j<=100;j++){
 const t=j/100,at=route(t);
 for(const dx of [-.34,0,.34])for(const dz of [-.34,0,.34]){
  const x=at.x+dx,z=at.z+dz;
  const y=hits(v(x,2,z),down,3,reviewGround)[0]?.point.y;
  if(!Number.isFinite(y)||Math.abs(y)>.001||hits(v(x,2,z),down,3,blocked).length)miss++;
  for(const q of fixture.dayPacks)near=Math.min(near,Math.hypot(x-(q.x-A.x),z-(q.z-A.z))-8);
  if(frame.trees.some(q=>Math.hypot(x-q.x,z-q.z)<q.r))throw Error('Tree envelope crosses walk');
  swept++;
 }
}
if(miss||near<=0)throw Error('Walk samples blocked or reserved: '+[miss,near]);
// Verify new hills occupy only dry backdrop, not any protected aperture, entry strip or circle.
for(const o of frame.ridges.children){
 const pa=o.geometry.attributes.position;
 for(let i=0;i<pa.count;i++)if(pa.getY(i)>.02&&!frame.safe(pa.getX(i),pa.getZ(i),2.25))throw Error('Slope would cross protected staging space '+pa.getX(i)+','+pa.getZ(i));
}
const positions=Array.from({length:29},(_,i)=>route(i/28).toArray());
window.galleryProof=()=>({...window.study,pathM:route(0).distanceTo(route(1)),collision:{tested:swept,miss,nearestReserveMarginM:near},positions,exposure:1.04,
 backdrop:{trees:frame.trees.length,nearTrees:frame.trees.filter(t=>t.style!==2).length,terrainLayers:3},
 note:'Archived browser art study. Both cuts use identical basin meshes, encounter fixture, floor heights and camera. Hills are review staging, not native level changes.'});
window.setRouteTime=(t)=>{
 camera.position.copy(route(t));
 const target=v(-.75+1.32*t,.27,-4.5-5.4*t);
 const dir=target.sub(camera.position).normalize();
 dir.y*=portrait?.81:.76;
 camera.lookAt(camera.position.clone().add(dir));
 engine.render(scene,camera);
};
window.rendererStats=()=>({draws:engine.info.render.calls,triangles:engine.info.render.triangles});
window.measureAtLowRasterScale=()=>{engine.setPixelRatio(.4);engine.setSize(innerWidth,innerHeight,false);};
window.setRouteTime(.48);
document.documentElement.dataset.ready='true';
