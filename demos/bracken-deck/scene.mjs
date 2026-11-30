import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed,canopy,medallion} from './kit.mjs';
const view=new URLSearchParams(location.search).get('view')??'rise';
const sc=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.06,340),r=new T.WebGLRenderer({antialias:true});
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.18;r.setPixelRatio(Math.min(1.5,devicePixelRatio));
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;document.body.append(r.domElement);
sc.fog=new T.FogExp2('#a1bac3',.019);sc.background=new T.Color('#b0c5ca');
const sky=new Sky();sky.scale.setScalar(310);
const S=sky.material.uniforms;S.sunPosition.value.set(22,21,10);S.rayleigh.value=1.65;S.turbidity.value=3.1;S.mieCoefficient.value=.010;sc.add(sky);
sc.add(new T.HemisphereLight('#d9ebf7','#b39a75',1.58));
const sun=new T.DirectionalLight('#ffddb5',2.4);sun.position.set(-21,23,19);sun.target.position.set(-8,5,0);sc.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-33,right:33,top:28,bottom:-28,far:100});sun.shadow.normalBias=.042;
const arch=(await new GLTFLoader().loadAsync('./canonical-decks.glb')).scene;
arch.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
sc.add(arch);
const B=arch.getObjectByName('CLIMB__deck_B_and_ladder_walking_plane_10m')??arch.children.find(o=>/deck.B.and.ladder/.test(o.name));
if(!B)throw Error('Missing pinned Deck B: '+arch.children.map(o=>o.name).join(','));
const loam=['#696d52','#77785e','#686c51','#838060','#747256'].map(c=>mat(c,.96));
const sandstone=['#8a8571','#6e7268','#838573','#74786d','#94917f'].map(c=>mat(c,.92));
const leaf=['#636e44','#5b704d','#6a7b4c','#8b8852','#819052'].map(c=>mat(c,.94));
const bark=mat('#73604c',.92),stain=mat('#835d46',.82),moss=mat('#63734b',.90);
const details=new T.Group(),ground=new T.Group(),pieces=[];
const attach=(o,x,y,z,angle=0)=>{o.position.set(x,y,z);o.rotation.y=angle;sc.add(o);pieces.push(o);return o};
attach(canopy(),1.37,10,-1.99,.075);
const mark=attach(medallion(),1.32,10.812,-1.25);
mark.rotation.x=.52;mark.rotation.z=-.09;
box(details,stain,1.32,10.49,-1.38,1.05,.074,.72);
for(const x of [.90,1.74])box(details,stain,x,10.236,-1.38,.092,.47,.55);
const lectern=box(details,stain,1.32,10.752,-1.39,1.02,.15,.67);lectern.rotation.x=.52;
box(details,stain,1.32,10.625,-1.39,.81,.35,.44);

box(ground,loam[1],0,-.15625,4.35,3.25,.3675,6.6);
const groundPlate=batch(ground);sc.add(groundPlate);
const hills=new T.PlaneGeometry(124,110,74,69);hills.rotateX(-Math.PI/2);hills.translate(-11,0,3);
function terrain(x,z){
 const soften=T.MathUtils.smoothstep(Math.hypot(x/1.45,z-.8),9.7,38);
 return -.105+soften*(3.47*Math.sin(x*.074+z*.11)+2.9*Math.cos(z*.125)+2.3*Math.sin((x+z)*.071));
}
const cols=[],c=new T.Color(),a=hills.attributes.position;
for(let i=0;i<a.count;i++){
 const x=a.getX(i),z=a.getZ(i);a.setY(i,terrain(x,z));
 c.setHSL(.14+seed(i*11)*.084,.145+seed(i*17)*.13,.271+seed(i*27)*.09);cols.push(c.r,c.g,c.b);
}
hills.setAttribute('color',new T.Float32BufferAttribute(cols,3));hills.computeVertexNormals();
const g=mesh(sc,hills,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));g.receiveShadow=true;
for(let i=0;i<220;i++){
 const x=(seed(i*41+83)-.5)*74,z=(seed(i*61+3)-.5)*61;
 if(Math.abs(x)<5&&z>1.1&&z<9.5)continue;
 if(i<48){
  const o=mesh(details,new T.DodecahedronGeometry(1,0),sandstone[i%5],x,terrain(x,z),z);
  o.scale.set(.68+1.55*seed(i*71),.22+1.19*seed(i*39),.58+1.06*seed(i*19));o.rotation.set(i*.29,i*.69,.22);
 } else {
  const o=mesh(details,new T.IcosahedronGeometry(.64,0),leaf[i%5],x,terrain(x,z)+.065,z);
  o.scale.set(.8+seed(i*29),.34+seed(i*18)*.42,.7+seed(i*12));o.rotation.y=i*1.399;
 }
}
for(let i=0;i<93;i++){
 const x=(seed(i*51+2)-.64)*112,z=-4+(seed(i*27+75)-.5)*90;
 if(Math.abs(x)<7&&Math.abs(z)<12||x<-13&&x>-25&&Math.abs(z)<27)continue;
 const h=3.3+seed(i*31)*5,b=terrain(x,z)-.14;
 rod(details,bark,[x,b,z],[x+.14,b+h*.73,z-.13],.119,.05,7);
 for(let k=0;k<5;k++){
  const p=mesh(details,new T.ConeGeometry(h*(.26-.039*k),h*(.445-.049*k),7),leaf[(i+k)%5],x+.05*k,b+h*(.30+.147*k),z-.04*k);
  p.rotation.set((seed(i*81+k)-.5)*.13,i*1.7+k*.42,(seed(i*9+k)-.5)*.19);
 }
}
for(let i=0;i<33;i++){
 const z=4.37+i*.243,x=(seed(i*21)-.5)*2.49;
 const m=mesh(details,new T.DodecahedronGeometry(.54,0),sandstone[i%5],x,.005,z);
 m.scale.set(.94,.12,.70);m.rotation.y=i*.481;
}
for(const s of [-1,1]){
 for(let j=0;j<8;j++){
  const z=4.25+j*.57,x=s*(1.49+seed(j+3*s)*.51);
  const f=mesh(details,new T.DodecahedronGeometry(.87,0),sandstone[j%5],x,.06,z);f.scale.set(.77,.20,1.10);f.rotation.y=j*.89;
 }
 const x=s*1.88;
 rod(details,stain,[x,.06,5.83],[x,1.05,5.83],.055,.04,9);
 box(details,moss,x,.88,5.83,.32,.22,.09);
}
sc.add(batch(details));
sc.updateMatrixWorld(true);
const ray=new T.Raycaster(),v=(...p)=>new T.Vector3(...p);
let floor=0,floorTotal=0,tread=0,base=0,baseTotal=0,gap=0,gapTotal=0,fixtureClear=0;
for(let i=0;i<19;i++)for(let j=0;j<13;j++){
 const z=1.08+i*(2.1/18),x=(j/12-.5)*1.18;ray.set(v(x,10.38,z),v(0,-1,0));ray.far=.65;
 const h=ray.intersectObject(B,true)[0];floor+=+!!h;floorTotal++;
}
for(const z of [3.20,3.18,3.13,3.04,2.99])for(const x of [-.5,0,.5]){
 ray.set(v(x,10.30,z),v(0,-1,0));ray.far=.36;tread+=+!!ray.intersectObject(B,true).length;
}
for(let i=0;i<13;i++)for(let j=0;j<17;j++){
 ray.set(v((i/12-.5)*1.16,.17,3.8+j*.239),v(0,-1,0));ray.far=.20;
 base+=+!!ray.intersectObject(groundPlate,true).length;baseTotal++;
}
for(const y of [.44,.55,.68,.91,1.02,1.13])for(const x of [-.62,-.31,0,.31,.62]){
 ray.set(v(x,10+y,3.29),v(0,0,-1));ray.far=.19;
 gap+=+!ray.intersectObject(B,true).length;gapTotal++;
 ray.far=2.34;fixtureClear+=+!ray.intersectObjects(pieces,true).length;
}
const poses={
 rise:[[12.4,5.9,17.1],[-4.4,6.6,1.05]],
 arrival:[[2.87,2.07,9.22],[.13,5.4,2.65]],
 shade:[[2.81,11.72,2.27],[.81,11.42,-1.66]]
};
function draw(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.8?69:56;
 cam.position.set(...poses[view][0]);cam.lookAt(...poses[view][1]);cam.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(sc,cam);
}
addEventListener('resize',draw);draw();
window.brackenProof=()=>({view,floor,floorTotal,tread,base,baseTotal,gap,gapTotal,fixtureClear,origin:[-146,0,44],height:10,guardOpening:1.5,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
