import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {batch,box,mat,mesh,seed} from '../bracken-deck/kit.mjs';

const Q=new URLSearchParams(location.search),view=Q.get('view')||'approach',mobile=innerWidth/innerHeight<.72;
const shots={
 approach:[[[-222,2.81,111.2],[-219.8,1.82,135.8]],[[-220.7,2.83,112.1],[-220.12,1.91,136.8]]],
 split:[[[-192.8,26.1,109.3],[-220.8,0.2,139.0]],[[-200.7,26.44,106.9],[-221.8,0.2,138.6]]],
 enamel:[[[-217.2,2.46,109.8],[-213.6,1.42,116.8]],[[-214.49,2.10,110.83],[-213.51,1.47,115.93]]]
};
const night=view==='enamel';
const [from,to]=shots[view][+mobile];
const camera=new T.PerspectiveCamera(mobile?(view==='enamel'?58:65):view==='enamel'?51:view==='split'?62:55,innerWidth/innerHeight,.057,310);
camera.position.set(...from);camera.lookAt(...to);
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=night?1.02:1.11;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
document.body.append(renderer.domElement);
const scene=new T.Scene();
scene.background=new T.Color('#849fa4');scene.fog=new T.FogExp2(night?'#41566a':'#889590',night?.0091:.0058);
const sky=new T.Mesh(new T.SphereGeometry(291,34,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{dusk:{value:night?1:0}},
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir; uniform float dusk;
 float h(vec2 x){return fract(sin(dot(x,vec2(117.7,311.7)))*43758.5453);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float e=max(0.,d.y);vec3 sky=mix(mix(vec3(.77,.63,.48),vec3(.20,.29,.36),dusk),mix(vec3(.10,.25,.32),vec3(.037,.089,.17),dusk),smoothstep(0.,.88,sqrt(e)));
 vec2 uv=d.xz/(e+.21)*2.7;float q=n(uv)*.44+n(2.*uv)*.29+n(uv*4.)*.19+n(uv*7.)*.08;
 sky=mix(sky,mix(vec3(.82,.71,.61),vec3(.29,.34,.40),dusk),smoothstep(.575,.725,q)*smoothstep(.022,.18,e)*.92);
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
sky.renderOrder=-100;sky.position.x=from[0];sky.position.z=from[2];scene.add(sky);
const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(room,.105).texture;scene.environmentIntensity=night?.26:.36;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(night?'#8fb6e9':'#bfcfd4',night?'#3b353e':'#78634a',night?.89:1.18));
const sun=new T.DirectionalLight(night?'#8dafd3':'#ffe0b0',night?1.04:2.55);sun.position.set(-250,26,119);sun.target.position.set(-220,0,140);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-34,right:34,bottom:-37,top:37,near:.3,far:90});sun.shadow.mapSize.set(3072,3072);sun.shadow.normalBias=.023;sun.shadow.bias=-.00013;
scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#a1c6da',.48);rim.position.set(-195,14,138);scene.add(rim);
const donor='../../public/assets/wildshard-art/',l=new GLTFLoader(),f=p=>l.loadAsync(p).then(v=>v.scene);
const read=async p=>{const r=await fetch('../../project/layouts/'+p);if(!r.ok)throw Error(p+' failed');return r.json()};
const V=(...x)=>new T.Vector3(...x);

function grain(b,colors,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const p=c.getContext('2d');p.fillStyle=b;p.fillRect(0,0,512,512);
 for(let i=0;i<10380;i++){
  const x=seed(i*47+32)*512,y=seed(i*29+5)*512,r=seed(i*81+12);
  p.globalAlpha=.08+r*.21;p.fillStyle=colors[i%colors.length];p.fillRect(x,y,.33+r*2.37,.27+r*1.57);
 }
 for(let i=0;i<119;i++){
  const x=seed(i*807+72)*512,y=seed(i*649+1)*512; p.globalAlpha=.044+seed(i*343)*.072;p.fillStyle=colors[i%colors.length];p.beginPath();
  p.ellipse(x,y,8+seed(i*55)*48,5+seed(i*29)*28,i*2.39996,0,6.28);p.fill();
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);
 return new T.MeshStandardMaterial({map:t,roughness:.95});
}
const load=n=>l.loadAsync(n).then(v=>v.scene);
const put=(o,x,y,z,k=1,yaw=0)=>{
 o.position.set(x,y,z);o.scale.setScalar(k);o.rotation.y=yaw;
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});scene.add(o);return o;
};
import {fitChannelFinish} from './finish.mjs';
const finishEnabled=Q.get('finish')!=='old';
function group(root,pattern){
 const found=[];
 root.traverse(o=>{if(o.isMesh&&pattern.test(o.name))found.push(o);});
 return found;
}
function bankContext(fir){
 const edge='#777c63',soil=grain(edge,['#848267','#5c674c','#827354','#657159'],[10,13]);
 const apron=grain('#777362',['#625e50','#938570','#a0977b','#686f59'],[5,5]);
 const base=mesh(scene,new T.PlaneGeometry(410,358).rotateX(-Math.PI/2),soil,-187,-.52,195);base.receiveShadow=true;
 const floor=mesh(scene,new T.PlaneGeometry(8.02,7.86).rotateX(-Math.PI/2),apron,-220,.012,116.07);
 floor.receiveShadow=true;
 const apronEdge=mat('#c4a172',.85);
 for(const x of [-224.12,-215.88]){box(scene,apronEdge,x,.012,116.08,.128,.008,7.64);for(let i=0;i<7;i++)box(scene,apronEdge,x+(x<-220?.34:-.34),.013,112.53+i*1.13,.32,.005,.045);}
 const bankY=(x,z)=>{
  const v=Math.min(1,Math.max(0,(z-235)/17));
  return -.34+v*(1.25+1.18*Math.sin(x*.079+z*.06)+1.6*Math.cos(x*.036-z*.04)**2);
 };
 const land=new T.PlaneGeometry(255,106,64,35).rotateX(-Math.PI/2).translate(-206,0,286.9),p=land.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,bankY(p.getX(i),p.getZ(i)));
 land.computeVertexNormals();const ground=mesh(scene,land,soil);ground.receiveShadow=true;
 const westH=(x,z)=>Math.min(2,Math.max(0,(-235.2-x)*.19))*(.72+.25*Math.sin(z*.086))+.13*Math.sin(z*.41+x*.136)-.024;
 const west=new T.PlaneGeometry(20,86,24,56).rotateX(-Math.PI/2).translate(-244.7,0,153),px=west.attributes.position;
 for(let i=0;i<px.count;i++)px.setY(i,westH(px.getX(i),px.getZ(i)));
 west.computeVertexNormals();mesh(scene,west,soil).receiveShadow=true;
 for(let i=0;i<91;i++){
  const x=i<61?-293+seed(i*213+11)*161:-253+seed(i*73+17)*17.2;
  const z=i<61?240+seed(i*111+47)*35:116+seed(i*57+41)*72;
  const y=i<61?bankY(x,z):westH(x,z);
  const o=put(fir.clone(true),x,y-.06,z,.74+seed(i*37+3)*.83,seed(i*49+11)*6.283);
  o.traverse(n=>{if(n.isMesh)n.castShadow=i>=61&&z<159;});
 }
}
async function main(){
 const [park,launch,inlay,board,layout,fir]=await Promise.all([
  load('./park-source.glb'),load('../aldersill-crossing/w5a-launch-pinned.glb'),
  load(donor+'w5a-channel-release-inlays.glb'),load('./wsc-prop-146-hover-channel-board.glb'),
  read('w5a-launch-channel-inlay.json'),load(donor+'wsc-prop-046-conifer-tree-far.glb')
 ]);
 if(layout.mount.join()!=='-220,0,142.5'||layout.collider!==false)throw Error('Inlay mount mismatch');
 const old=group(park,/launch_wall_(west|east)_45m|launch_channel_flat_center/i);
 if(old.length<3)throw Error('Cannot find park launch meshes '+old.map(o=>o.name).join(' + '));
 const original=launch.clone(true);original.updateMatrixWorld(true);
 put(park,0,0,0);for(const m of old)m.visible=false;
 put(launch,0,0,0);put(inlay,...layout.mount);put(board,-213.53,.016,115.6,1,Math.PI-.10);
 // Only nearby park objects cast shadows in the art view. Their world transforms remain unchanged.
 park.updateMatrixWorld(true);
 park.traverse(o=>{
  if(!o.isMesh)return;
  const v=o.getWorldPosition(V());
  o.castShadow=o.visible&&v.x>-269&&v.x< -152&&v.z>85&&v.z<183;
 });
 bankContext(fir);
 const treated=fitChannelFinish(launch,finishEnabled);
 if(treated.length<3)throw Error('Unexpected material count: '+treated.join(' | '));
 if(night){
  const p=new T.PointLight('#ffc689',12.5,8,1.92);p.position.set(-214.3,3.06,113.58);scene.add(p);
 }
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=V(0,-1,0);
 const support=(root,x,z)=>{
  ray.far=10;ray.set(V(x,8,z),down);
  const hit=ray.intersectObject(root,true)[0];
  if(!hit)throw Error('Missing launch surface '+x+','+z);
  return hit.point.y;
 };
 // Confirm all geometry and transforms match the exact pinned originals, then
 // check repeatable surface heights from additional browser ray probes.
 let sameBuffers=0;
 const refs=group(original,/.*/),after=group(launch,/.*/);
 if(after.length!==refs.length)throw Error('Mesh count changed');
 for(let i=0;i<after.length;i++){
  if(after[i].geometry!==refs[i].geometry||!after[i].matrixWorld.equals(refs[i].matrixWorld))throw Error('Material study changed geometry');
  sameBuffers++;
 }
 let n=0,delta=0;
 for(let i=0;i<=86;i++)for(let j=0;j<=42;j++){
  const x=-232.77+i*.297,z=120.20+j*1.057;
  const a=support(original,x,z),b=support(launch,x,z);
  delta=Math.max(delta,Math.abs(a-b));n++;
 }
 const center=support(launch,-220,142.5),rims=[support(launch,-232.96,141),support(launch,-207.04,146)];
 const bounds=new T.Box3().setFromObject(launch,true), sign=new T.Box3().setFromObject(board,true);
 const rendered=layout.mount;
 let approachChecks=0;
 for(let j=0;j<=32;j++)for(const y of [.33,1.24,2.07]){
  ray.far=18.1;ray.set(V(-223.44+j*.215,y,112.05),V(0,0,1));
  if(ray.intersectObject(board,true).length)throw Error('Board overlaps central channel approach');
  approachChecks++;
 }
 const p={view,finishEnabled,matchedSurfaceSamples:n,maxSurfaceDelta_m:delta,unchangedMeshBuffers:sameBuffers,
  treatedPrimitives:treated.length,centerHeight_m:+center.toFixed(5),crestProbe_m:rims.map(x=>+x.toFixed(4)),inlayOrigin:rendered,
  geometryBounds_m:bounds.getSize(V()).toArray().map(v=>+v.toFixed(4)),approachChecks,
  signClearFromChannelFlat_m:+(sign.min.x+216).toFixed(3)};
 if(delta!==0||bounds.getSize(V()).z<44.999||p.signClearFromChannelFlat_m<.9)throw Error(JSON.stringify(p));
 renderer.render(scene,camera);window.cinderlineProof=()=>p;document.documentElement.dataset.ready='true';
}
main().catch(e=>{document.querySelector('#error').textContent=e.stack;console.error(e);});
