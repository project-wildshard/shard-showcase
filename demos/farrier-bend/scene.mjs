import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
import {weather} from '../ferncut-mouth/strata.mjs';
import {distantFirGeometry} from '../rock-lookout/rock.mjs';
const V=(...a)=>new T.Vector3(...a);const view=new URLSearchParams(location.search).get('view')??'ride';
const sc=new T.Scene(), c=new T.PerspectiveCamera(54,1,.065,310), r=new T.WebGLRenderer({antialias:true});document.body.append(r.domElement);
r.setPixelRatio(Math.min(1.5,devicePixelRatio));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.99;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
const pm=new T.PMREMGenerator(r),room=new RoomEnvironment();sc.environment=pm.fromScene(room,.16).texture;sc.environmentIntensity=.46;room.dispose();pm.dispose();
const sky=new Sky();sky.scale.setScalar(247);sc.add(sky);
const u=sky.material.uniforms;u.sunPosition.value.set(-6,1.4,-2.7);u.turbidity.value=4.53;u.rayleigh.value=2.47;u.mieCoefficient.value=.012;
sc.fog=new T.FogExp2('#b8c1a3',.010);sc.add(new T.HemisphereLight('#d3e2e8','#9a7453',1.07));
const sun=new T.DirectionalLight('#ffd59b',3.11);sun.position.set(8,25,-31);sun.target.position.set(32,0,0);sc.add(sun,sun.target);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-39,right:39,bottom:-32,top:37,far:101});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.030;
const plan=await(await fetch('../../project/layouts/w10b-riding-course-study.json')).json();
const [cx,cy]=plan.oval.center_blender_xy_m, H=plan.oval.half_straight_m,R=plan.oval.centerline_radius_m, W=plan.oval.track_width_m;
const L=4*H+2*Math.PI*R,bendX=cx+H;
const g=new GLTFLoader();
const get=async f=>(await g.loadAsync(f)).scene;
const [bank,vane,ring,fence,tree]=await Promise.all([
 get('./wsc-module-069-farrier-bank.glb'),get('./wsc-prop-119-horse-vane.glb'),
 ...['wsc-prop-043-riding-ring','wsc-module-011-riding-fence','wsc-prop-012-deciduous-tree-far'].map(x=>get('../../public/assets/wildshard-art/'+x+'.glb'))
]);
function add(src,x,y,z,angle=0,k=1,shadows=true){
 const o=src.clone(true);o.position.set(x,y,z);o.rotation.y=angle;o.scale.setScalar(k);o.traverse(m=>{if(m.isMesh){m.castShadow=shadows;m.receiveShadow=true}});sc.add(o);o.updateMatrixWorld(true);return o
}
const wrap=s=>((s%L)+L)%L;
function course(s, radius=R){
 s=wrap(s);const h=Math.PI*R;
 if(s<2*H)return [s-2*H,radius,0];
 s-=2*H;
 if(s<h){const a=-Math.PI/2+s/R;return [radius*Math.cos(a),-radius*Math.sin(a),a+Math.PI/2]}
 s-=h;
 if(s<2*H)return [-s,-radius,Math.PI];
 const a=Math.PI/2+(s-2*H)/R;return [-2*H+radius*Math.cos(a),-radius*Math.sin(a),a+Math.PI/2];
}
function ribbon(material,inner,outer,y){
 const xyz=[],index=[],n=256;
 for(let i=0;i<n;i++){
  for(const rad of [inner,outer]){const [x,z]=course(i*L/n,rad);xyz.push(x,y,z)}
  const j=2*i,k=2*((i+1)%n); index.push(j,j+1,k,j+1,k+1,k);
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(index);geo.computeVertexNormals();
 const m=new T.Mesh(geo,material);m.receiveShadow=true;sc.add(m);return m;
}
const grass=mat('#657444',.96),clay=mat('#a87b54',.98),shoulder=mat('#7b7350',.95),wear=mat('#b2825b',.97);
[clay,shoulder,wear].forEach(m=>m.side=T.DoubleSide);
const meadow=box(sc,grass,-52,-.22,-3,308,.44,240); meadow.receiveShadow=true;
const edges=ribbon(shoulder,30.7,45.3,.009),riding=ribbon(clay,R-W/2,R+W/2,.025),line=ribbon(wear,37,39,.028);
const atlas=new T.Group();atlas.add(edges,riding,line);sc.add(atlas);
weather([atlas],meadow);
const stamp=new T.Object3D(),m4=new T.Matrix4();
function bulk(root,poses,shadow=false){
 root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh)return;
 const a=new T.InstancedMesh(o.geometry,o.material,poses.length);
 poses.forEach(([x,y,z,yaw,k],i)=>{stamp.position.set(x,y,z);stamp.rotation.set(0,yaw,0);stamp.scale.setScalar(k);stamp.updateMatrix();a.setMatrixAt(i,m4.multiplyMatrices(stamp.matrix,o.matrixWorld))});
 a.receiveShadow=true;a.castShadow=shadow;a.computeBoundingSphere();sc.add(a);
 });
}
const fp=[];
for(const radius of [31.45,44.55]){
 const n=Math.round((4*H+2*Math.PI*radius)/3.138);
 for(let i=0;i<n;i++){
  const [x,z,yaw]=course(i*L/n,radius);
  if(x>=-31)fp.push([x,.02,z,yaw,1]);
 }
}
const nearFence=p=>p[0]>23&&Math.abs(p[2])<24;bulk(fence,fp.filter(nearFence),true);bulk(fence,fp.filter(p=>!nearFence(p)));
const slots=plan.rings.placements.filter(x=>x.number===3||x.number===4);
for(const v of slots){const [x,y,z]=v.origin_blender_m;add(ring,x-bendX,z,-(y-cy),v.yaw_deg*Math.PI/180,plan.rings.uniform_scale);}
const polar=(d,a)=>[d*Math.cos(a),d*Math.sin(a)];
const onBend=(asset,d,a)=>{const [x,z]=polar(d,a);return add(asset,x,0,z,Math.PI/2-a);};
const install=[onBend(vane,26.97,-.036),onBend(bank,29.12,-.174),onBend(bank,29.12,.065)];
const hills=['#7e8960','#748560','#839574','#8a9a76'].map(x=>mat(x,1));
for(let n=0;n<3;n++){
 const gp=new T.PlaneGeometry(218,76,82,26);gp.rotateX(-Math.PI/2);
 const P=gp.attributes.position;
 for(let i=0;i<P.count;i++){
  const x=P.getX(i),z=P.getZ(i),c=Math.exp(-Math.pow(z/(18+n*3),2));
  const h=(10+n*3.6)+4.1*Math.sin(.052*x+n*.9)+2.2*Math.sin(.108*x+.5*n)+1.0*Math.sin(.215*x+1.5*n);
  P.setY(i,-2+c*h);
 }
 gp.computeVertexNormals();
 mesh(sc,gp,hills[n],-2,-.4,-76-n*20);
}
const flower=new T.Group();
const leaf=mat('#718455',1),stalk=mat('#657340',1),flowerColors=['#b69c71','#cdb080','#9b7b8b'].map(x=>mat(x,.94));
for(let i=0;i<5;i++){
 const x=seed(i+7)*.41-.205,z=seed(i+83)*.38-.19,height=.16+seed(i+14)*.17,dx=(seed(i+9)-.5)*.10;
 rod(flower,stalk,[x,0,z],[x+dx,height,z],.010,.003,4);
 rod(flower,leaf,[x,height*.32,z],[x+.094,height*.60,z+.043],.016,.002,4);
 mesh(flower,new T.IcosahedronGeometry(.039+seed(i*21)*.024,0),flowerColors[i%3],x+dx,height+.012,z);
}
const tuft=batch(flower);

const farTrees=new T.Group();farTrees.add(new T.Mesh(distantFirGeometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})));
const firs=[],oaks=[],flowers=[];
for(let i=0;i<170;i++){
 const x=seed(i*41)*155-65,z=-54-seed(i*51+13)*50;
 firs.push([x,0,z,6.283*seed(i*27),.69+seed(i*41+21)*.99]);
}
for(let i=0;i<24;i++){
 const z=-49+i*3.28,x=51.2+seed(i*37+7)*20;
 oaks.push([x,0,z,6.28*seed(i*17),.72+seed(i*82)*.41]);
}
for(let i=0;i<92;i++){
 const x=18+seed(i*47)*37,z=seed(i*61)*51-25,r=Math.hypot(x,z);
 if(r<24.8||r>46.4)flowers.push([x,.0,z,seed(i*2)*6.28,.7+seed(i*32)*.74]);
}
for(let i=0;i<53;i++){
 const angle=-.48+seed(i*7+12)*.96,d=26.2+seed(i*24)*4.1;
 const [x,z]=polar(d,angle);
 if(Math.hypot(x-install[0].position.x,z-install[0].position.z)>.7)flowers.push([x,0,z,seed(i)*6.28,.58+seed(i*11)*.71]);
}
for(let i=0;i<12;i++)oaks.push([-27+seed(i*16)*34,0,-22+seed(i*21)*53,seed(i)*6.28,.77+seed(i*13)*.65]);
bulk(farTrees,firs);bulk(tree,oaks);bulk(tuft,flowers);
sc.updateMatrixWorld(true);
const ray=new T.Raycaster(),down=V(0,-1,0),origin=V(),box3=new T.Box3();let samples=0,trackFloor=0,trackAddonsClear=0;
for(let i=0;i<89;i++)for(let j=0;j<21;j++){
 const [x,z]=course(120+25+i*(69/88),32.09+j*(11.82/20));
 ray.set(origin.set(x,2,z),down);ray.near=0;ray.far=4;samples++;
 const h=ray.intersectObject(riding,false)[0]?.point.y;
 if(Math.abs(h-.025)<.001)trackFloor++;
 if(ray.intersectObjects(install,true).length===0)trackAddonsClear++;
}
let maxRad=0,verts=0;const v=V();
for(const a of install)a.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);maxRad=Math.max(maxRad,Math.hypot(v.x,v.z));verts++}
});
function draw(){
 const p=innerWidth/innerHeight<.72;
 const poses={
  ride:[p?[39.67,4.12,23.42]:[41.30,4.10,16.8],p?[31.71,1.85,-2.13]:[30.8,1.73,-3.44]],
  curve:[p?[46.7,7.02,-17.0]:[48.0,7.61,-18.18],p?[29.44,1.82,.45]:[30.58,1.75,.28]],
  detail:[p?[32.87,2.7,4.05]:[33.91,3.05,4.0],[26.65,1.50,-1.34]]
 };
 const [a,t]=poses[view]??poses.ride;
 c.position.set(...a);c.lookAt(...t);c.fov=p?61:51;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 r.setSize(innerWidth,innerHeight);r.render(sc,c);
}
addEventListener('resize',draw);draw();
window.farrierProof=()=>({view,origin:[bendX,0,-cy],radius:R,width:W,slots:slots.map(x=>x.origin_blender_m),
 samples,trackFloor,trackAddonsClear,verts,minMargin:+(32-maxRad).toFixed(5),fenceCount:fp.length,draws:r.info.render.calls,triangles:r.info.render.triangles});
document.documentElement.dataset.ready='true';
